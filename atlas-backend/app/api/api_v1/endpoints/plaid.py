from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from app.db.base import get_db
from app.db.crud import user_crud, account_crud, transaction_crud
from app.models import Account, Transaction
from app.services.plaid_service import plaid_service
from app.core.security import verify_token

router = APIRouter()


class LinkTokenRequest(BaseModel):
    user_id: str


class LinkTokenResponse(BaseModel):
    link_token: str
    expiration: str


class ExchangeTokenRequest(BaseModel):
    public_token: str


class ExchangeTokenResponse(BaseModel):
    success: bool
    message: str
    accounts_synced: int


class PlaidAccount(BaseModel):
    plaid_account_id: str
    name: str
    official_name: Optional[str]
    type: str
    subtype: str
    balance: dict
    mask: Optional[str]


class PlaidTransaction(BaseModel):
    plaid_transaction_id: str
    plaid_account_id: str
    amount: float
    date: str
    name: str
    merchant_name: Optional[str]
    category: List[str]
    pending: bool


def get_current_user_id(token: str = Depends(verify_token), db: Session = Depends(get_db)):
    """Get current user from token - for demo, return demo user"""
    # In production, extract user ID from verified token
    demo_user = user_crud.get_by_email(db, "demo@atlas.com")
    if demo_user:
        return demo_user.id
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="User not found"
    )


@router.post("/create-link-token", response_model=LinkTokenResponse)
async def create_link_token(user_id: str = Depends(get_current_user_id)):
    """Create a Plaid Link token for the user"""
    try:
        if not plaid_service.client:
            # For demo purposes, return a mock response if Plaid is not configured
            return LinkTokenResponse(
                link_token="demo-link-token-atlas-finance",
                expiration="2025-01-28T23:59:59Z"
            )
        
        result = plaid_service.create_link_token(user_id)
        return LinkTokenResponse(
            link_token=result['link_token'],
            expiration=result['expiration']
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to create link token: {str(e)}"
        )


@router.post("/exchange-token", response_model=ExchangeTokenResponse)
async def exchange_public_token(
    request: ExchangeTokenRequest,
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Exchange public token for access token and sync accounts"""
    try:
        if not plaid_service.client or request.public_token.startswith("demo"):
            # Demo mode - create some sample accounts
            await sync_demo_accounts(user_id, db)
            return ExchangeTokenResponse(
                success=True,
                message="Demo accounts synced successfully",
                accounts_synced=3
            )
        
        # Exchange public token for access token
        access_token = plaid_service.exchange_public_token(request.public_token)
        
        # Store access token for user (encrypt in production)
        user = user_crud.get_by_id(db, user_id)
        if user:
            user.plaid_access_token = access_token
            db.commit()
        
        # Sync accounts
        accounts_synced = await sync_user_accounts(access_token, user_id, db)
        
        return ExchangeTokenResponse(
            success=True,
            message=f"Successfully connected and synced {accounts_synced} accounts",
            accounts_synced=accounts_synced
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to exchange token: {str(e)}"
        )


@router.get("/accounts", response_model=List[PlaidAccount])
async def get_plaid_accounts(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Get Plaid accounts for the user"""
    try:
        user = user_crud.get_by_id(db, user_id)
        if not user or not user.plaid_access_token:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No Plaid connection found"
            )
        
        if user.plaid_access_token.startswith("demo") or not plaid_service.client:
            # Return demo data
            return [
                PlaidAccount(
                    plaid_account_id="demo_checking_001",
                    name="Checking Account",
                    official_name="Demo Bank Checking",
                    type="depository",
                    subtype="checking",
                    balance={"current": 2500.50, "available": 2500.50, "currency": "USD"},
                    mask="1234"
                ),
                PlaidAccount(
                    plaid_account_id="demo_savings_001",
                    name="Savings Account", 
                    official_name="Demo Bank Savings",
                    type="depository",
                    subtype="savings",
                    balance={"current": 15000.00, "available": 15000.00, "currency": "USD"},
                    mask="5678"
                )
            ]
        
        accounts = plaid_service.get_accounts(user.plaid_access_token)
        return [PlaidAccount(**account) for account in accounts]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get accounts: {str(e)}"
        )


@router.post("/sync-transactions")
async def sync_transactions(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Sync transactions from Plaid"""
    try:
        user = user_crud.get_by_id(db, user_id)
        if not user or not user.plaid_access_token:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No Plaid connection found"
            )
        
        if user.plaid_access_token.startswith("demo") or not plaid_service.client:
            # Demo mode already has transactions
            return {"message": "Demo transactions already available", "synced": 10}
        
        # Get transactions from Plaid
        transactions = plaid_service.get_transactions(user.plaid_access_token)
        
        # Sync to database
        synced_count = 0
        for tx in transactions:
            # Find account by plaid_account_id
            account = db.query(Account).filter(
                Account.user_id == user_id,
                Account.plaid_account_id == tx['plaid_account_id']
            ).first()
            
            if account:
                # Check if transaction already exists
                existing = db.query(Transaction).filter(
                    Transaction.plaid_transaction_id == tx['plaid_transaction_id']
                ).first()
                
                if not existing:
                    transaction_crud.create(
                        db=db,
                        user_id=user_id,
                        account_id=account.id,
                        raw_name=tx['name'],
                        amount=-tx['amount'],  # Convert Plaid's positive debit to negative
                        date=tx['date']
                    )
                    synced_count += 1
        
        return {"message": f"Synced {synced_count} new transactions", "synced": synced_count}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to sync transactions: {str(e)}"
        )


async def sync_demo_accounts(user_id: str, db: Session):
    """Create demo accounts for testing"""
    # Check if demo accounts already exist
    existing_accounts = account_crud.get_by_user(db, user_id)
    if len(existing_accounts) >= 3:
        return
    
    # Create demo accounts
    demo_accounts = [
        {
            "institution_name": "Demo Bank",
            "account_type": "checking",
            "balance": 2500.50
        },
        {
            "institution_name": "Demo Credit Union", 
            "account_type": "savings",
            "balance": 15000.00
        },
        {
            "institution_name": "Demo Credit Card",
            "account_type": "credit", 
            "balance": -1250.75
        }
    ]
    
    for account_data in demo_accounts:
        account_crud.create(
            db=db,
            user_id=user_id,
            **account_data
        )


async def sync_user_accounts(access_token: str, user_id: str, db: Session) -> int:
    """Sync accounts from Plaid to database"""
    try:
        accounts = plaid_service.get_accounts(access_token)
        synced_count = 0
        
        for acc in accounts:
            # Check if account already exists
            existing = db.query(Account).filter(
                Account.user_id == user_id,
                Account.plaid_account_id == acc['plaid_account_id']
            ).first()
            
            if not existing:
                account_crud.create(
                    db=db,
                    user_id=user_id,
                    institution_name=f"Institution {acc['institution_id']}",
                    account_type=acc['subtype'],
                    balance=acc['balance']['current']
                )
                synced_count += 1
        
        return synced_count
    except Exception as e:
        raise Exception(f"Failed to sync accounts: {str(e)}")
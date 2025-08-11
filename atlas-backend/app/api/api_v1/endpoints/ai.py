from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional

from app.db.base import get_db
from app.db.crud import user_crud, transaction_crud
from app.models import Transaction
from app.services.openai_service import openai_service
from app.core.security import verify_token

router = APIRouter()


class TransactionCategorizationRequest(BaseModel):
    raw_name: str
    amount: float
    date: Optional[str] = None


class TransactionCategorizationResponse(BaseModel):
    merchant: str
    category: str
    is_recurring: bool
    logo_url: Optional[str] = None


class BatchCategorizationRequest(BaseModel):
    transaction_ids: List[str]


class BatchCategorizationResponse(BaseModel):
    success: bool
    processed: int
    updated: int
    message: str


def get_current_user_id(token: str = Depends(verify_token), db: Session = Depends(get_db)):
    """Get current user from token - for demo, return demo user"""
    demo_user = user_crud.get_by_email(db, "demo@atlas.com")
    if demo_user:
        return demo_user.id
    raise HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="User not found"
    )


@router.post("/categorize-transaction", response_model=TransactionCategorizationResponse)
async def categorize_single_transaction(
    request: TransactionCategorizationRequest
):
    """Categorize a single transaction using AI"""
    try:
        result = openai_service.categorize_transaction(
            raw_name=request.raw_name,
            amount=request.amount,
            date=request.date
        )
        
        return TransactionCategorizationResponse(**result)
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to categorize transaction: {str(e)}"
        )


@router.post("/categorize-batch", response_model=BatchCategorizationResponse)
async def categorize_batch_transactions(
    request: BatchCategorizationRequest,
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Categorize multiple transactions using AI"""
    try:
        processed = 0
        updated = 0
        
        for transaction_id in request.transaction_ids:
            # Get transaction from database
            transaction = db.query(Transaction).filter(
                Transaction.id == transaction_id,
                Transaction.user_id == user_id
            ).first()
            
            if not transaction:
                continue
                
            processed += 1
            
            # Skip if already categorized
            if transaction.cleaned_name and transaction.category:
                continue
            
            # Categorize using AI
            result = openai_service.categorize_transaction(
                raw_name=transaction.raw_name,
                amount=float(transaction.amount),
                date=str(transaction.date)
            )
            
            # Update transaction
            transaction.cleaned_name = result["merchant"]
            transaction.category = result["category"]
            transaction.is_recurring = result["is_recurring"]
            transaction.logo_url = result.get("logo_url")
            
            updated += 1
        
        db.commit()
        
        return BatchCategorizationResponse(
            success=True,
            processed=processed,
            updated=updated,
            message=f"Successfully categorized {updated} out of {processed} transactions"
        )
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to categorize transactions: {str(e)}"
        )


@router.post("/recategorize-all")
async def recategorize_all_transactions(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Recategorize all user transactions using AI"""
    try:
        # Get all user transactions
        transactions = db.query(Transaction).filter(
            Transaction.user_id == user_id
        ).all()
        
        if not transactions:
            return {
                "success": True,
                "processed": 0,
                "updated": 0,
                "message": "No transactions found"
            }
        
        # Prepare batch data
        transaction_data = []
        for tx in transactions:
            transaction_data.append({
                "id": tx.id,
                "raw_name": tx.raw_name,
                "amount": float(tx.amount),
                "date": str(tx.date)
            })
        
        # Batch categorize
        results = openai_service.batch_categorize_transactions(transaction_data)
        
        # Update database
        updated = 0
        for result in results:
            transaction = db.query(Transaction).filter(
                Transaction.id == result["transaction_id"]
            ).first()
            
            if transaction:
                transaction.cleaned_name = result["merchant"]
                transaction.category = result["category"] 
                transaction.is_recurring = result["is_recurring"]
                transaction.logo_url = result.get("logo_url")
                updated += 1
        
        db.commit()
        
        return {
            "success": True,
            "processed": len(transactions),
            "updated": updated,
            "message": f"Successfully recategorized {updated} out of {len(transactions)} transactions"
        }
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to recategorize transactions: {str(e)}"
        )


@router.get("/categorization-stats")
async def get_categorization_stats(
    user_id: str = Depends(get_current_user_id),
    db: Session = Depends(get_db)
):
    """Get categorization statistics for user"""
    try:
        # Get all user transactions
        transactions = db.query(Transaction).filter(
            Transaction.user_id == user_id
        ).all()
        
        total = len(transactions)
        categorized = len([tx for tx in transactions if tx.category])
        uncategorized = total - categorized
        
        # Count by category
        categories = {}
        for tx in transactions:
            if tx.category:
                categories[tx.category] = categories.get(tx.category, 0) + 1
        
        # Count recurring transactions
        recurring = len([tx for tx in transactions if tx.is_recurring])
        
        return {
            "total_transactions": total,
            "categorized": categorized,
            "uncategorized": uncategorized,
            "categorization_rate": round((categorized / total * 100) if total > 0 else 0, 1),
            "recurring_transactions": recurring,
            "categories": categories,
            "ai_service_available": openai_service.client is not None
        }
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to get categorization stats: {str(e)}"
        )
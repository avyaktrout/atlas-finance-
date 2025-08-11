from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
from decimal import Decimal

from app.db.base import get_db
from app.db.crud import account_crud, user_crud
from app.core.security import verify_token

router = APIRouter()


class Account(BaseModel):
    id: str
    institution_name: str
    account_type: str
    balance: Decimal
    currency: str = "USD"
    created_at: str

    class Config:
        from_attributes = True


def get_current_user_id(token: str = Depends(verify_token), db: Session = Depends(get_db)):
    """Get current user from token"""
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token"
        )
    # For demo, return demo user ID
    return "demo-user-id"  # In production, extract from token


@router.get("/", response_model=List[Account])
async def get_accounts(db: Session = Depends(get_db)):
    """Get all user accounts"""
    # For demo, get the demo user's accounts
    demo_user = user_crud.get_by_email(db, "demo@atlas.com")
    if demo_user:
        accounts = account_crud.get_by_user(db, demo_user.id)
        return accounts
    return []


@router.post("/sync")
async def sync_accounts(user_id: str = Depends(get_current_user_id)):
    """Sync accounts with Plaid"""
    # TODO: Implement Plaid sync
    return {"message": "Account sync initiated", "job_id": "demo-job-id"}
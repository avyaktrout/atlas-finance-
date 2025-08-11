from fastapi import APIRouter, Query
from pydantic import BaseModel
from typing import List, Optional
from decimal import Decimal
from datetime import date

router = APIRouter()


class Transaction(BaseModel):
    id: str
    account_id: str
    raw_name: str
    cleaned_name: Optional[str] = None
    category: Optional[str] = None
    amount: Decimal
    date: date
    logo_url: Optional[str] = None
    created_at: str


@router.get("/", response_model=List[Transaction])
async def get_transactions(
    limit: int = Query(50, ge=1, le=100),
    offset: int = Query(0, ge=0),
    category: Optional[str] = Query(None),
    account_id: Optional[str] = Query(None)
):
    """Get user transactions with optional filtering"""
    # TODO: Implement actual transaction retrieval
    return [
        Transaction(
            id="demo-tx-1",
            account_id="demo-account-1",
            raw_name="TST* SWEETGRN 8421 - NEWYORK",
            cleaned_name="Sweetgreen",
            category="Food & Drink",
            amount=Decimal("-12.56"),
            date=date.today(),
            created_at="2025-01-01T00:00:00Z"
        ),
        Transaction(
            id="demo-tx-2",
            account_id="demo-account-1",
            raw_name="AMAZON.COM*AMZN.COM/BILL",
            cleaned_name="Amazon",
            category="Shopping",
            amount=Decimal("-45.99"),
            date=date.today(),
            created_at="2025-01-01T00:00:00Z"
        )
    ]


@router.get("/categories")
async def get_categories():
    """Get transaction categories with spending totals"""
    # TODO: Implement actual category aggregation
    return [
        {"category": "Food & Drink", "total": 234.56, "count": 15},
        {"category": "Shopping", "total": 1234.50, "count": 8},
        {"category": "Transportation", "total": 145.00, "count": 12},
        {"category": "Entertainment", "total": 89.99, "count": 3}
    ]
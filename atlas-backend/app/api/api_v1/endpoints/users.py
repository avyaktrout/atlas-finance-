from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

router = APIRouter()


class User(BaseModel):
    id: str
    email: str
    name: Optional[str] = None
    created_at: str


@router.get("/me", response_model=User)
async def get_current_user():
    """Get current user profile"""
    # TODO: Implement actual user retrieval
    return User(
        id="demo-user-id",
        email="demo@atlas.com",
        name="Demo User",
        created_at="2025-01-01T00:00:00Z"
    )


@router.put("/me", response_model=User)
async def update_current_user(user_data: dict):
    """Update current user profile"""
    # TODO: Implement actual user update
    return User(
        id="demo-user-id",
        email="demo@atlas.com",
        name=user_data.get("name", "Demo User"),
        created_at="2025-01-01T00:00:00Z"
    )
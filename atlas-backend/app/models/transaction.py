from sqlalchemy import Column, String, DateTime, Text, DECIMAL, ForeignKey, Date, Boolean
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
import uuid

from app.db.base import Base


class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    account_id = Column(String, ForeignKey("accounts.id"), nullable=False)
    plaid_transaction_id = Column(String, nullable=True)  # Plaid's transaction ID
    
    # Transaction details
    raw_name = Column(Text, nullable=False)  # Original merchant name from bank
    cleaned_name = Column(Text, nullable=True)  # AI-cleaned merchant name
    category = Column(String, nullable=True)  # AI-determined category
    amount = Column(DECIMAL(precision=10, scale=2), nullable=False)
    date = Column(Date, nullable=False)
    
    # AI enrichment
    is_recurring = Column(Boolean, default=False)
    logo_url = Column(Text, nullable=True)
    
    # Metadata
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="transactions")
    account = relationship("Account", back_populates="transactions")
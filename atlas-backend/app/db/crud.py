from sqlalchemy.orm import Session
from typing import Optional, List
from app.models import User, Account, Transaction, SyncJob
from app.core.security import get_password_hash, verify_password


class UserCRUD:
    @staticmethod
    def get_by_email(db: Session, email: str) -> Optional[User]:
        return db.query(User).filter(User.email == email).first()
    
    @staticmethod
    def get_by_id(db: Session, user_id: str) -> Optional[User]:
        return db.query(User).filter(User.id == user_id).first()
    
    @staticmethod
    def create(db: Session, email: str, password: str, name: Optional[str] = None) -> User:
        hashed_password = get_password_hash(password)
        user = User(
            email=email,
            name=name,
            hashed_password=hashed_password
        )
        db.add(user)
        db.commit()
        db.refresh(user)
        return user
    
    @staticmethod
    def authenticate(db: Session, email: str, password: str) -> Optional[User]:
        user = UserCRUD.get_by_email(db, email)
        if not user or not verify_password(password, user.hashed_password):
            return None
        return user


class AccountCRUD:
    @staticmethod
    def get_by_user(db: Session, user_id: str) -> List[Account]:
        return db.query(Account).filter(Account.user_id == user_id).all()
    
    @staticmethod
    def create(db: Session, user_id: str, institution_name: str, 
               account_type: str, balance: float = 0.0) -> Account:
        account = Account(
            user_id=user_id,
            institution_name=institution_name,
            account_type=account_type,
            balance=balance
        )
        db.add(account)
        db.commit()
        db.refresh(account)
        return account


class TransactionCRUD:
    @staticmethod
    def get_by_user(db: Session, user_id: str, limit: int = 50, offset: int = 0) -> List[Transaction]:
        return (db.query(Transaction)
                .filter(Transaction.user_id == user_id)
                .order_by(Transaction.date.desc())
                .offset(offset)
                .limit(limit)
                .all())
    
    @staticmethod
    def create(db: Session, user_id: str, account_id: str, raw_name: str,
               amount: float, date) -> Transaction:
        transaction = Transaction(
            user_id=user_id,
            account_id=account_id,
            raw_name=raw_name,
            amount=amount,
            date=date
        )
        db.add(transaction)
        db.commit()
        db.refresh(transaction)
        return transaction


# Create instances
user_crud = UserCRUD()
account_crud = AccountCRUD()
transaction_crud = TransactionCRUD()
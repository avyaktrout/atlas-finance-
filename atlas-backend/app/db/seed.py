from sqlalchemy.orm import Session
from datetime import date, timedelta
import random

from app.db.base import SessionLocal
from app.db.crud import user_crud, account_crud, transaction_crud


def create_demo_data():
    """Create demo user and sample data"""
    db: Session = SessionLocal()
    
    try:
        # Check if demo user already exists
        existing_user = user_crud.get_by_email(db, "demo@atlas.com")
        if existing_user:
            print("Demo user already exists")
            return existing_user
        
        # Create demo user
        demo_user = user_crud.create(
            db=db,
            email="demo@atlas.com",
            password="demo123",
            name="Demo User"
        )
        print(f"Created demo user: {demo_user.email}")
        
        # Create demo accounts
        checking_account = account_crud.create(
            db=db,
            user_id=demo_user.id,
            institution_name="Demo Bank",
            account_type="checking",
            balance=2500.50
        )
        
        savings_account = account_crud.create(
            db=db,
            user_id=demo_user.id,
            institution_name="Demo Credit Union",
            account_type="savings",
            balance=15000.00
        )
        
        credit_account = account_crud.create(
            db=db,
            user_id=demo_user.id,
            institution_name="Demo Credit Card",
            account_type="credit",
            balance=-1250.75
        )
        
        print(f"Created {len([checking_account, savings_account, credit_account])} demo accounts")
        
        # Create demo transactions
        sample_transactions = [
            ("TST* SWEETGRN 8421 - NEWYORK", -12.56, "Food & Drink"),
            ("AMAZON.COM*AMZN.COM/BILL", -45.99, "Shopping"),
            ("UBER *TRIP 123ABC", -18.75, "Transportation"),
            ("STARBUCKS STORE #123", -4.85, "Food & Drink"),
            ("NETFLIX.COM", -15.99, "Entertainment"),
            ("WHOLE FOODS MARKET", -67.43, "Groceries"),
            ("SPOTIFY PREMIUM", -9.99, "Entertainment"),
            ("SHELL SERVICE STATION", -52.10, "Transportation"),
            ("TARGET STORE T-1234", -89.23, "Shopping"),
            ("PAYCHECK DIRECT DEPOSIT", 3500.00, "Income"),
        ]
        
        created_transactions = []
        for i, (name, amount, category) in enumerate(sample_transactions):
            transaction_date = date.today() - timedelta(days=random.randint(0, 30))
            account = random.choice([checking_account, credit_account])
            
            transaction = transaction_crud.create(
                db=db,
                user_id=demo_user.id,
                account_id=account.id,
                raw_name=name,
                amount=amount,
                date=transaction_date
            )
            
            # Update with AI-enriched data
            transaction.cleaned_name = name.split('*')[0].strip() if '*' in name else name.split()[0]
            transaction.category = category
            transaction.is_recurring = "NETFLIX" in name or "SPOTIFY" in name or "PAYCHECK" in name
            
            created_transactions.append(transaction)
        
        db.commit()
        print(f"Created {len(created_transactions)} demo transactions")
        
        return demo_user
        
    finally:
        db.close()


if __name__ == "__main__":
    create_demo_data()
    print("Demo data creation completed!")
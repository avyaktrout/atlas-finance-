"""
Script to categorize demo transactions using OpenAI service
"""
from sqlalchemy.orm import Session

from app.db.base import SessionLocal
from app.db.crud import user_crud
from app.models import Transaction
from app.services.openai_service import openai_service


def categorize_demo_transactions():
    """Categorize all demo transactions"""
    db: Session = SessionLocal()
    
    try:
        # Get demo user
        demo_user = user_crud.get_by_email(db, "demo@atlas.com")
        if not demo_user:
            print("Demo user not found")
            return
        
        # Get all uncategorized transactions
        transactions = db.query(Transaction).filter(
            Transaction.user_id == demo_user.id,
            Transaction.cleaned_name.is_(None)
        ).all()
        
        if not transactions:
            print("No uncategorized transactions found")
            return
        
        print(f"Found {len(transactions)} uncategorized transactions")
        print("Starting categorization...")
        
        updated_count = 0
        for transaction in transactions:
            try:
                print(f"Categorizing: {transaction.raw_name}")
                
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
                
                print(f"  -> {result['merchant']} | {result['category']} | Recurring: {result['is_recurring']}")
                updated_count += 1
                
            except Exception as e:
                print(f"  -> Error: {str(e)}")
        
        # Commit all changes
        db.commit()
        print(f"\nSuccessfully categorized {updated_count} transactions!")
        
        # Show summary
        print("\nCategorization Summary:")
        categories = {}
        for tx in transactions:
            if tx.category:
                categories[tx.category] = categories.get(tx.category, 0) + 1
        
        for category, count in sorted(categories.items()):
            print(f"  {category}: {count} transactions")
        
    except Exception as e:
        db.rollback()
        print(f"Error during categorization: {str(e)}")
    finally:
        db.close()


if __name__ == "__main__":
    categorize_demo_transactions()
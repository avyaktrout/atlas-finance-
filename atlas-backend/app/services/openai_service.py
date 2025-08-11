from typing import Dict, Any, Optional
import json
import logging
from openai import OpenAI

from app.core.config import settings

logger = logging.getLogger(__name__)


class OpenAIService:
    def __init__(self):
        if settings.OPENAI_API_KEY:
            self.client = OpenAI(api_key=settings.OPENAI_API_KEY)
        else:
            self.client = None
            logger.warning("OpenAI API key not configured, using mock responses")

    def categorize_transaction(
        self, 
        raw_name: str, 
        amount: float, 
        date: str = None
    ) -> Dict[str, Any]:
        """
        Categorize and enrich a transaction using OpenAI
        
        Returns:
        {
            "merchant": "Clean merchant name",
            "category": "Category name", 
            "is_recurring": boolean,
            "logo_url": "Optional logo URL"
        }
        """
        
        if not self.client:
            # Mock response when OpenAI is not configured
            return self._mock_categorization(raw_name, amount)
        
        try:
            # Create the prompt based on the PRD specification
            prompt = self._create_categorization_prompt(raw_name, amount, date)
            
            response = self.client.chat.completions.create(
                model="gpt-3.5-turbo",
                messages=[
                    {
                        "role": "system",
                        "content": "You are a financial data enrichment engine. Analyze transaction data and return structured JSON responses."
                    },
                    {
                        "role": "user", 
                        "content": prompt
                    }
                ],
                temperature=0.1,  # Low temperature for consistent results
                max_tokens=150,
                response_format={"type": "json_object"}
            )
            
            # Parse the response
            result = json.loads(response.choices[0].message.content)
            
            # Validate and clean the response
            return self._validate_response(result)
            
        except Exception as e:
            logger.error(f"OpenAI categorization error: {str(e)}")
            # Fallback to mock response on error
            return self._mock_categorization(raw_name, amount)

    def _create_categorization_prompt(self, raw_name: str, amount: float, date: str = None) -> str:
        """Create the categorization prompt based on PRD specification"""
        
        prompt = f"""You are a financial data enrichment engine.

Given the following transaction:
- Raw name: "{raw_name}"
- Amount: {amount}"""
        
        if date:
            prompt += f"\n- Date: {date}"
            
        prompt += """

Clean it and return:
- Cleaned Merchant Name
- Category
- Is Recurring: Yes or No

Respond in JSON format.

Categories to use:
- Food & Drink
- Groceries  
- Shopping
- Transportation
- Entertainment
- Healthcare
- Utilities
- Housing
- Income
- Transfer
- Other

Example Output:
{
    "merchant": "Sweetgreen",
    "category": "Food & Drink", 
    "is_recurring": false
}"""
        
        return prompt

    def _validate_response(self, response: Dict[str, Any]) -> Dict[str, Any]:
        """Validate and clean the OpenAI response"""
        
        # Default values
        result = {
            "merchant": "Unknown",
            "category": "Other",
            "is_recurring": False,
            "logo_url": None
        }
        
        # Extract and validate merchant
        if "merchant" in response and response["merchant"]:
            result["merchant"] = str(response["merchant"]).strip()
        
        # Extract and validate category
        valid_categories = [
            "Food & Drink", "Groceries", "Shopping", "Transportation", 
            "Entertainment", "Healthcare", "Utilities", "Housing", 
            "Income", "Transfer", "Other"
        ]
        
        if "category" in response and response["category"] in valid_categories:
            result["category"] = response["category"]
        
        # Extract and validate is_recurring
        if "is_recurring" in response:
            if isinstance(response["is_recurring"], bool):
                result["is_recurring"] = response["is_recurring"]
            elif isinstance(response["is_recurring"], str):
                result["is_recurring"] = response["is_recurring"].lower() in ["true", "yes", "1"]
        
        return result

    def _mock_categorization(self, raw_name: str, amount: float) -> Dict[str, Any]:
        """Mock categorization for when OpenAI is not available"""
        
        raw_lower = raw_name.lower()
        
        # Simple rule-based categorization for demo
        if any(word in raw_lower for word in ["starbucks", "coffee", "restaurant", "mcdonalds", "sweetgreen", "chipotle"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Food & Drink",
                "is_recurring": False,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["whole foods", "grocery", "market", "safeway", "kroger"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Groceries", 
                "is_recurring": False,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["amazon", "target", "walmart", "shopping"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Shopping",
                "is_recurring": False,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["uber", "lyft", "gas", "shell", "exxon", "chevron"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Transportation",
                "is_recurring": False,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["netflix", "spotify", "hulu", "disney", "entertainment"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Entertainment",
                "is_recurring": "netflix" in raw_lower or "spotify" in raw_lower,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["electric", "gas", "water", "internet", "phone", "utility"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Utilities",
                "is_recurring": True,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["rent", "mortgage", "housing"]):
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Housing",
                "is_recurring": True,
                "logo_url": None
            }
        elif any(word in raw_lower for word in ["salary", "paycheck", "deposit", "income"]) and amount > 0:
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Income",
                "is_recurring": True,
                "logo_url": None
            }
        else:
            return {
                "merchant": self._clean_merchant_name(raw_name),
                "category": "Other",
                "is_recurring": False,
                "logo_url": None
            }

    def _clean_merchant_name(self, raw_name: str) -> str:
        """Clean up merchant name using simple rules"""
        
        # Remove common prefixes and suffixes
        cleaned = raw_name
        
        # Remove transaction codes
        if "*" in cleaned:
            parts = cleaned.split("*")
            if len(parts) > 1:
                cleaned = parts[1].strip()
        
        # Remove location codes
        if " - " in cleaned:
            cleaned = cleaned.split(" - ")[0]
        
        # Remove numbers at the end
        words = cleaned.split()
        if words and words[-1].isdigit():
            words = words[:-1]
            cleaned = " ".join(words)
        
        # Capitalize properly
        cleaned = " ".join(word.capitalize() for word in cleaned.split())
        
        return cleaned.strip() or raw_name

    def batch_categorize_transactions(self, transactions: list) -> list:
        """Categorize multiple transactions in batch"""
        
        results = []
        for transaction in transactions:
            try:
                result = self.categorize_transaction(
                    raw_name=transaction.get("raw_name", ""),
                    amount=transaction.get("amount", 0),
                    date=transaction.get("date")
                )
                results.append({
                    "transaction_id": transaction.get("id"),
                    **result
                })
            except Exception as e:
                logger.error(f"Error categorizing transaction {transaction.get('id')}: {str(e)}")
                results.append({
                    "transaction_id": transaction.get("id"),
                    "merchant": "Unknown",
                    "category": "Other", 
                    "is_recurring": False,
                    "logo_url": None
                })
        
        return results


# Create a singleton instance
openai_service = OpenAIService()
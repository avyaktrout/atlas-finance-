from typing import List, Dict, Any, Optional
from datetime import datetime, timedelta
import logging

from plaid.api import plaid_api
from plaid.model.transactions_get_request import TransactionsGetRequest
from plaid.model.accounts_get_request import AccountsGetRequest
from plaid.model.link_token_create_request import LinkTokenCreateRequest
from plaid.model.link_token_create_request_user import LinkTokenCreateRequestUser
from plaid.model.item_public_token_exchange_request import ItemPublicTokenExchangeRequest
from plaid.model.country_code import CountryCode
from plaid.model.products import Products
from plaid.configuration import Configuration
from plaid.api_client import ApiClient

from app.core.config import settings

logger = logging.getLogger(__name__)


class PlaidService:
    def __init__(self):
        # Plaid configuration
        configuration = Configuration(
            host=self._get_plaid_host(),
            api_key={
                'clientId': settings.PLAID_CLIENT_ID,
                'secret': settings.PLAID_SECRET,
            }
        )
        api_client = ApiClient(configuration)
        self.client = plaid_api.PlaidApi(api_client)

    def _get_plaid_host(self):
        """Get Plaid host based on environment"""
        env = settings.PLAID_ENV.lower()
        if env == 'sandbox':
            return 'https://sandbox.plaid.com'
        elif env == 'development':
            return 'https://development.plaid.com'
        elif env == 'production':
            return 'https://production.plaid.com'
        else:
            return 'https://sandbox.plaid.com'  # Default to sandbox

    def create_link_token(self, user_id: str) -> Dict[str, Any]:
        """Create a link token for Plaid Link"""
        try:
            request = LinkTokenCreateRequest(
                products=[Products('transactions'), Products('accounts')],
                client_name="Atlas Financial Dashboard",
                country_codes=[CountryCode('US')],
                language='en',
                user=LinkTokenCreateRequestUser(client_user_id=user_id),
                redirect_uri=None  # Not needed for web
            )
            
            response = self.client.link_token_create(request)
            return {
                'link_token': response['link_token'],
                'expiration': response['expiration']
            }
        except Exception as e:
            logger.error(f"Error creating link token: {str(e)}")
            raise Exception(f"Failed to create link token: {str(e)}")

    def exchange_public_token(self, public_token: str) -> str:
        """Exchange public token for access token"""
        try:
            request = ItemPublicTokenExchangeRequest(public_token=public_token)
            response = self.client.item_public_token_exchange(request)
            return response['access_token']
        except Exception as e:
            logger.error(f"Error exchanging public token: {str(e)}")
            raise Exception(f"Failed to exchange public token: {str(e)}")

    def get_accounts(self, access_token: str) -> List[Dict[str, Any]]:
        """Get accounts for a user"""
        try:
            request = AccountsGetRequest(access_token=access_token)
            response = self.client.accounts_get(request)
            
            accounts = []
            for account in response['accounts']:
                accounts.append({
                    'plaid_account_id': account['account_id'],
                    'name': account['name'],
                    'official_name': account.get('official_name'),
                    'type': account['type'],
                    'subtype': account['subtype'],
                    'balance': {
                        'current': account['balances']['current'],
                        'available': account['balances'].get('available'),
                        'limit': account['balances'].get('limit'),
                        'currency': account['balances']['iso_currency_code']
                    },
                    'mask': account.get('mask'),
                    'institution_id': response['item']['institution_id']
                })
            
            return accounts
        except Exception as e:
            logger.error(f"Error getting accounts: {str(e)}")
            raise Exception(f"Failed to get accounts: {str(e)}")

    def get_transactions(
        self, 
        access_token: str, 
        start_date: datetime = None, 
        end_date: datetime = None,
        count: int = 500
    ) -> List[Dict[str, Any]]:
        """Get transactions for a user"""
        try:
            # Default to last 30 days if no dates provided
            if not start_date:
                start_date = datetime.now() - timedelta(days=30)
            if not end_date:
                end_date = datetime.now()

            request = TransactionsGetRequest(
                access_token=access_token,
                start_date=start_date.date(),
                end_date=end_date.date(),
                count=count
            )
            
            response = self.client.transactions_get(request)
            
            transactions = []
            for transaction in response['transactions']:
                transactions.append({
                    'plaid_transaction_id': transaction['transaction_id'],
                    'plaid_account_id': transaction['account_id'],
                    'amount': float(transaction['amount']),  # Plaid amounts are positive for debits
                    'date': transaction['date'],
                    'name': transaction['name'],
                    'merchant_name': transaction.get('merchant_name'),
                    'category': transaction.get('category', []),
                    'category_id': transaction.get('category_id'),
                    'account_owner': transaction.get('account_owner'),
                    'authorized_date': transaction.get('authorized_date'),
                    'location': transaction.get('location'),
                    'payment_meta': transaction.get('payment_meta'),
                    'pending': transaction.get('pending', False),
                    'transaction_code': transaction.get('transaction_code'),
                    'transaction_type': transaction.get('transaction_type')
                })
            
            return transactions
        except Exception as e:
            logger.error(f"Error getting transactions: {str(e)}")
            raise Exception(f"Failed to get transactions: {str(e)}")

    def get_item_info(self, access_token: str) -> Dict[str, Any]:
        """Get item information"""
        try:
            from plaid.model.item_get_request import ItemGetRequest
            
            request = ItemGetRequest(access_token=access_token)
            response = self.client.item_get(request)
            
            return {
                'item_id': response['item']['item_id'],
                'institution_id': response['item']['institution_id'],
                'webhook': response['item'].get('webhook'),
                'error': response['item'].get('error'),
                'available_products': response['item']['available_products'],
                'billed_products': response['item']['billed_products'],
                'consent_expiration_time': response['item'].get('consent_expiration_time'),
                'update_type': response['item'].get('update_type')
            }
        except Exception as e:
            logger.error(f"Error getting item info: {str(e)}")
            raise Exception(f"Failed to get item info: {str(e)}")


# Create a singleton instance
plaid_service = PlaidService()
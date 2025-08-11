"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { Search, Filter, Download, Calendar, ChevronDown } from "lucide-react"

// Mock transaction data
const mockTransactions = [
  {
    id: "1",
    merchantName: "Sweetgreen",
    category: "Food & Drink",
    amount: -12.56,
    date: "2025-01-28",
    accountName: "Checking",
    isRecurring: false,
    description: "Lunch - Downtown Location"
  },
  {
    id: "2", 
    merchantName: "Amazon",
    category: "Shopping",
    amount: -45.99,
    date: "2025-01-27",
    accountName: "Credit Card",
    isRecurring: false,
    description: "Online Purchase - Electronics"
  },
  {
    id: "3",
    merchantName: "Salary Deposit",
    category: "Income",
    amount: 3500.00,
    date: "2025-01-25",
    accountName: "Checking",
    isRecurring: true,
    description: "Monthly Salary - Company Inc."
  },
  {
    id: "4",
    merchantName: "Netflix",
    category: "Entertainment",
    amount: -15.99,
    date: "2025-01-24",
    accountName: "Credit Card",
    isRecurring: true,
    description: "Monthly Subscription"
  },
  {
    id: "5",
    merchantName: "Uber",
    category: "Transportation",
    amount: -18.75,
    date: "2025-01-23",
    accountName: "Checking",
    isRecurring: false,
    description: "Ride to Airport"
  },
  {
    id: "6",
    merchantName: "Whole Foods",
    category: "Groceries",
    amount: -67.43,
    date: "2025-01-22",
    accountName: "Checking",
    isRecurring: false,
    description: "Weekly Grocery Shopping"
  },
  {
    id: "7",
    merchantName: "Spotify",
    category: "Entertainment",
    amount: -9.99,
    date: "2025-01-21",
    accountName: "Credit Card",
    isRecurring: true,
    description: "Premium Subscription"
  },
  {
    id: "8",
    merchantName: "Target",
    category: "Shopping",
    amount: -89.32,
    date: "2025-01-20",
    accountName: "Checking",
    isRecurring: false,
    description: "Household Items"
  },
  {
    id: "9",
    merchantName: "Gas Station",
    category: "Transportation",
    amount: -42.18,
    date: "2025-01-19",
    accountName: "Credit Card",
    isRecurring: false,
    description: "Fuel Purchase"
  },
  {
    id: "10",
    merchantName: "Coffee Shop",
    category: "Food & Drink",
    amount: -5.75,
    date: "2025-01-18",
    accountName: "Checking",
    isRecurring: false,
    description: "Morning Coffee"
  }
]

const categories = ["All Categories", "Food & Drink", "Shopping", "Transportation", "Entertainment", "Income", "Groceries"]
const accounts = ["All Accounts", "Checking", "Credit Card", "Savings"]

export default function Transactions() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Categories")
  const [selectedAccount, setSelectedAccount] = useState("All Accounts")
  const [sortBy, setSortBy] = useState("date")
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  if (status === "loading" || !session) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #1A1A1A 0%, #0D1B2A 50%, #1A1A1A 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '3px solid rgba(0, 229, 255, 0.3)',
          borderTop: '3px solid #00E5FF',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    )
  }

  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = transaction.merchantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         transaction.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All Categories" || transaction.category === selectedCategory
    const matchesAccount = selectedAccount === "All Accounts" || transaction.accountName === selectedAccount
    
    return matchesSearch && matchesCategory && matchesAccount
  })

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      "Food & Drink": "#FF6B6B",
      "Shopping": "#4ECDC4", 
      "Transportation": "#45B7D1",
      "Entertainment": "#96CEB4",
      "Income": "#10B981",
      "Groceries": "#F59E0B"
    }
    return colors[category] || "#6B7280"
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1A1A1A 0%, #0D1B2A 50%, #1A1A1A 100%)',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: '15%',
        left: '8%',
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 5s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '25%',
        right: '12%',
        width: '90px',
        height: '90px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.04) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 7s ease-in-out infinite'
      }} />

      <DashboardHeader />
      
      <main style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 50px'
      }}>
        {/* Page Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{
            fontSize: '3rem',
            fontWeight: '900',
            margin: '0 0 15px 0',
            background: 'linear-gradient(135deg, #ffffff, #00E5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em'
          }}>
            💳 Transactions
          </h1>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '18px',
            fontWeight: '500',
            margin: 0
          }}>
            View and manage all your financial transactions
          </p>
        </div>

        {/* Search and Filters */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          padding: '30px',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto auto auto',
            gap: '20px',
            alignItems: 'center'
          }}>
            {/* Search Bar */}
            <div style={{ position: 'relative' }}>
              <Search style={{
                position: 'absolute',
                left: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '20px',
                height: '20px',
                color: 'rgba(255, 255, 255, 0.5)'
              }} />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '15px 15px 15px 50px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '12px',
                  color: 'white',
                  fontSize: '16px',
                  outline: 'none'
                }}
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                padding: '15px 20px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                minWidth: '180px'
              }}
            >
              {categories.map(category => (
                <option key={category} value={category} style={{ background: '#1A1A1A', color: 'white' }}>
                  {category}
                </option>
              ))}
            </select>

            {/* Account Filter */}
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              style={{
                padding: '15px 20px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                minWidth: '150px'
              }}
            >
              {accounts.map(account => (
                <option key={account} value={account} style={{ background: '#1A1A1A', color: 'white' }}>
                  {account}
                </option>
              ))}
            </select>

            {/* Export Button */}
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '15px 25px',
                background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px)'
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 229, 255, 0.3)'
              }}
            >
              <Download style={{ width: '18px', height: '18px' }} />
              Export
            </button>
          </div>
        </div>

        {/* Transactions List */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '25px 30px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
            display: 'grid',
            gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
            gap: '20px',
            fontSize: '14px',
            fontWeight: '600',
            color: 'rgba(255, 255, 255, 0.8)',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            <div>Transaction</div>
            <div>Category</div>
            <div>Account</div>
            <div>Date</div>
            <div style={{ textAlign: 'right' }}>Amount</div>
          </div>

          {/* Transaction Items */}
          <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
            {filteredTransactions.map((transaction, index) => (
              <div
                key={transaction.id}
                style={{
                  padding: '20px 30px',
                  borderBottom: index < filteredTransactions.length - 1 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
                  gap: '20px',
                  alignItems: 'center',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent'
                }}
              >
                {/* Transaction Details */}
                <div>
                  <div style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: 'white',
                    marginBottom: '5px'
                  }}>
                    {transaction.merchantName}
                    {transaction.isRecurring && (
                      <span style={{
                        marginLeft: '10px',
                        padding: '2px 8px',
                        background: 'rgba(0, 229, 255, 0.2)',
                        color: '#00E5FF',
                        fontSize: '12px',
                        borderRadius: '12px',
                        fontWeight: '500'
                      }}>
                        Recurring
                      </span>
                    )}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.6)',
                    fontWeight: '500'
                  }}>
                    {transaction.description}
                  </div>
                </div>

                {/* Category */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}>
                  <div style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: getCategoryColor(transaction.category)
                  }} />
                  <span style={{
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontWeight: '500'
                  }}>
                    {transaction.category}
                  </span>
                </div>

                {/* Account */}
                <div style={{
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontWeight: '500'
                }}>
                  {transaction.accountName}
                </div>

                {/* Date */}
                <div style={{
                  fontSize: '14px',
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontWeight: '500'
                }}>
                  {new Date(transaction.date).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                  })}
                </div>

                {/* Amount */}
                <div style={{
                  textAlign: 'right',
                  fontSize: '16px',
                  fontWeight: '700',
                  color: transaction.amount > 0 ? '#10B981' : '#EF4444'
                }}>
                  {transaction.amount > 0 ? '+' : ''}${Math.abs(transaction.amount).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {filteredTransactions.length === 0 && (
            <div style={{
              padding: '60px 30px',
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '16px'
            }}>
              No transactions found matching your filters
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '20px',
          marginTop: '30px'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            padding: '25px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#00E5FF',
              marginBottom: '8px'
            }}>
              {filteredTransactions.length}
            </div>
            <div style={{
              fontSize: '14px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: '500'
            }}>
              Total Transactions
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            padding: '25px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#10B981',
              marginBottom: '8px'
            }}>
              ${filteredTransactions.filter(t => t.amount > 0).reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
            </div>
            <div style={{
              fontSize: '14px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: '500'
            }}>
              Total Income
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(20px)',
            padding: '25px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#EF4444',
              marginBottom: '8px'
            }}>
              ${Math.abs(filteredTransactions.filter(t => t.amount < 0).reduce((sum, t) => sum + t.amount, 0)).toFixed(2)}
            </div>
            <div style={{
              fontSize: '14px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: '500'
            }}>
              Total Expenses
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
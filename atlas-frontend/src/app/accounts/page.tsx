"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Globe, ArrowLeft } from "lucide-react"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { AccountsOverview } from "@/components/dashboard/accounts-overview"
import { PlaidLink } from "@/components/plaid/plaid-link"

// Mock data - same as dashboard
const mockAccounts = [
  {
    id: "1",
    name: "Checking",
    institution: "Demo Bank",
    type: 'checking' as const,
    balance: 2500.50,
    lastFour: "1234",
    change: 2.1
  },
  {
    id: "2", 
    name: "Savings",
    institution: "Demo Credit Union",
    type: 'savings' as const,
    balance: 15000.00,
    lastFour: "5678",
    change: 1.8
  },
  {
    id: "3",
    name: "Credit Card",
    institution: "Demo Credit Card",
    type: 'credit' as const,
    balance: -1250.75,
    lastFour: "9012",
    change: -0.5
  }
]

export default function AccountsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [accounts, setAccounts] = useState(mockAccounts)
  const [showPlaidLink, setShowPlaidLink] = useState(false)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  if (status === "loading") {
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

  if (!session) {
    return null
  }

  const handlePlaidSuccess = (accountsConnected: number) => {
    console.log(`Successfully connected ${accountsConnected} accounts`)
    setShowPlaidLink(false)
    // In production, refresh accounts data here
  }

  const handlePlaidError = (error: string) => {
    console.error('Plaid connection error:', error)
  }

  const handleAccountSync = () => {
    console.log("Syncing accounts...")
    // In production, this would call the API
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
        top: '25%',
        left: '12%',
        width: '110px',
        height: '110px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 5s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '18%',
        width: '85px',
        height: '85px',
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
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
          marginBottom: '50px'
        }}>
          <button 
            onClick={() => router.push('/dashboard')}
            style={{
              padding: '12px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '12px',
              color: 'rgba(255, 255, 255, 0.7)',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#00E5FF'
              e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
            }}
          >
            <ArrowLeft style={{ width: '20px', height: '20px' }} />
          </button>
          <div>
            <h1 style={{
              fontSize: '3rem',
              fontWeight: '900',
              margin: '0 0 15px 0',
              background: 'linear-gradient(135deg, #ffffff, #00E5FF)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em'
            }}>
              🏦 Account Management
            </h1>
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '18px',
              fontWeight: '500',
              margin: 0
            }}>
              Connect and manage your financial accounts
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Existing Accounts */}
          <div>
            <AccountsOverview 
              accounts={accounts}
              onSync={handleAccountSync}
            />
          </div>

          {/* Plaid Integration */}
          <div>
            {showPlaidLink ? (
              <PlaidLink
                onSuccess={handlePlaidSuccess}
                onError={handlePlaidError}
              />
            ) : (
              <div className="glassmorphism p-6">
                <h3 className="text-xl font-semibold mb-4">Add New Account</h3>
                <p className="text-white/70 mb-6">
                  Connect additional bank accounts, credit cards, or investment accounts to get a complete view of your finances.
                </p>
                
                <div className="space-y-3 mb-6">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-medium mb-1">Bank Accounts</h4>
                    <p className="text-sm text-white/70">Checking, savings, and money market accounts</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-medium mb-1">Credit Cards</h4>
                    <p className="text-sm text-white/70">Track spending and manage credit utilization</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-medium mb-1">Investment Accounts</h4>
                    <p className="text-sm text-white/70">401(k), IRA, brokerage, and retirement accounts</p>
                  </div>
                </div>

                <button
                  onClick={() => setShowPlaidLink(true)}
                  className="w-full btn-primary py-3 text-lg font-medium"
                >
                  Connect New Account
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Account Statistics */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="glassmorphism p-6 text-center">
            <div className="text-3xl font-bold text-[#00E5FF] mb-2">{accounts.length}</div>
            <div className="text-white/70">Connected Accounts</div>
          </div>
          <div className="glassmorphism p-6 text-center">
            <div className="text-3xl font-bold text-green-400 mb-2">
              ${accounts.filter(acc => acc.type !== 'credit').reduce((sum, acc) => sum + acc.balance, 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-white/70">Total Assets</div>
          </div>
          <div className="glassmorphism p-6 text-center">
            <div className="text-3xl font-bold text-red-400 mb-2">
              ${Math.abs(accounts.filter(acc => acc.type === 'credit').reduce((sum, acc) => sum + acc.balance, 0)).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-white/70">Total Debt</div>
          </div>
          <div className="glassmorphism p-6 text-center">
            <div className="text-3xl font-bold text-[#00E5FF] mb-2">
              ${(accounts.filter(acc => acc.type !== 'credit').reduce((sum, acc) => sum + acc.balance, 0) + accounts.filter(acc => acc.type === 'credit').reduce((sum, acc) => sum + acc.balance, 0)).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </div>
            <div className="text-white/70">Net Worth</div>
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
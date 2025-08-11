"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Globe } from "lucide-react"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { NetWorthCard } from "@/components/dashboard/net-worth-card"
import { QuickStats } from "@/components/dashboard/quick-stats"
import { AccountsOverview } from "@/components/dashboard/accounts-overview"
import { RecentTransactions } from "@/components/dashboard/recent-transactions"
import { SpendingCategories } from "@/components/dashboard/spending-categories"
import dynamic from 'next/dynamic'

// Dynamically import 3D component to avoid SSR issues
const Dashboard3DPreview = dynamic(
  () => import('@/components/3d/dashboard-preview').then(mod => ({ default: mod.Dashboard3DPreview })),
  { 
    ssr: false,
    loading: () => (
      <div className="glassmorphism p-6">
        <div className="h-48 bg-black/20 rounded-lg flex items-center justify-center">
          <div className="text-center text-white/50">
            <div className="w-6 h-6 border-2 border-[#00E5FF]/30 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-sm">Loading 3D Preview...</p>
          </div>
        </div>
      </div>
    )
  }
)

// Mock data - in production, this would come from API calls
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

const mockTransactions = [
  {
    id: "1",
    merchantName: "Sweetgreen",
    category: "Food & Drink",
    amount: -12.56,
    date: "2025-01-28",
    accountName: "Checking",
    isRecurring: false
  },
  {
    id: "2", 
    merchantName: "Amazon",
    category: "Shopping",
    amount: -45.99,
    date: "2025-01-27",
    accountName: "Credit Card",
    isRecurring: false
  },
  {
    id: "3",
    merchantName: "Salary Deposit",
    category: "Income",
    amount: 3500.00,
    date: "2025-01-25",
    accountName: "Checking",
    isRecurring: true
  },
  {
    id: "4",
    merchantName: "Netflix",
    category: "Entertainment",
    amount: -15.99,
    date: "2025-01-24",
    accountName: "Credit Card",
    isRecurring: true
  },
  {
    id: "5",
    merchantName: "Uber",
    category: "Transportation",
    amount: -18.75,
    date: "2025-01-23",
    accountName: "Checking",
    isRecurring: false
  },
  {
    id: "6",
    merchantName: "Whole Foods",
    category: "Groceries",
    amount: -67.43,
    date: "2025-01-22",
    accountName: "Checking",
    isRecurring: false
  }
]

const mockCategories = [
  {
    category: "Food & Drink",
    amount: 234.56,
    percentage: 35.2,
    transactions: 15,
    trend: -2.3,
    color: "#FF6B6B"
  },
  {
    category: "Shopping", 
    amount: 189.43,
    percentage: 28.4,
    transactions: 8,
    trend: 5.7,
    color: "#4ECDC4"
  },
  {
    category: "Transportation",
    amount: 145.20,
    percentage: 21.8,
    transactions: 12,
    trend: -1.2,
    color: "#45B7D1"
  },
  {
    category: "Entertainment",
    amount: 97.89,
    percentage: 14.7,
    transactions: 6,
    trend: 3.4,
    color: "#96CEB4"
  }
]

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d'>('30d')

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="relative">
          <Globe className="w-12 h-12 text-[#00E5FF] animate-pulse" />
          <div className="absolute inset-0 w-12 h-12 border border-[#00E5FF]/30 rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const netWorth = 16249.75
  const monthlyChange = 1249.75
  const changePercentage = 8.3

  const totalBalance = 17500.25
  const creditUsed = 1250.75
  const monthlyIncome = 3500.00
  const monthlyExpenses = 1350.00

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
        top: '20%',
        left: '10%',
        width: '100px',
        height: '100px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 4s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '30%',
        right: '15%',
        width: '80px',
        height: '80px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.03) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 6s ease-in-out infinite'
      }} />

      <DashboardHeader />
      
      <main style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 50px'
      }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: '50px' }}>
          <h2 style={{
            fontSize: '3rem',
            fontWeight: '900',
            margin: '0 0 15px 0',
            background: 'linear-gradient(135deg, #ffffff, #00E5FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            letterSpacing: '-0.02em'
          }}>
            Welcome back, {session.user?.email?.split('@')[0] || 'User'}
          </h2>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '20px',
            fontWeight: '500',
            margin: 0
          }}>
            Here's your financial overview for {timeframe === '7d' ? 'the past week' : timeframe === '30d' ? 'this month' : 'the past 3 months'}
          </p>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
          {/* Net Worth Card - Takes 2/3 of the space */}
          <div className="xl:col-span-3">
            <NetWorthCard 
              netWorth={netWorth}
              monthlyChange={monthlyChange}
              changePercentage={changePercentage}
            />
          </div>
          
          {/* Quick Stats - Takes 1/3 of the space */}
          <div className="xl:col-span-1">
            <QuickStats 
              totalBalance={totalBalance}
              creditUsed={creditUsed}
              monthlyIncome={monthlyIncome}
              monthlyExpenses={monthlyExpenses}
            />
          </div>
        </div>

        {/* Secondary Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Accounts Overview */}
          <AccountsOverview 
            accounts={mockAccounts}
            onSync={handleAccountSync}
          />
          
          {/* Recent Transactions */}
          <RecentTransactions 
            transactions={mockTransactions}
            onViewAll={() => router.push('/transactions')}
          />

          {/* 3D Visualization Preview */}
          <Dashboard3DPreview />
        </div>

        {/* Spending Categories - Full Width */}
        <div className="mb-8">
          <SpendingCategories 
            categories={mockCategories}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
          />
        </div>
      </main>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
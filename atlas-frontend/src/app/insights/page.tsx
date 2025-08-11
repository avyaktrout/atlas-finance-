"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Globe, ArrowLeft, Brain, TrendingUp, Target } from "lucide-react"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TransactionCategorization } from "@/components/ai/transaction-categorization"
import { SpendingCategories } from "@/components/dashboard/spending-categories"

// Mock categories data for consistency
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

export default function InsightsPage() {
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

  const handleCategorizationComplete = () => {
    console.log("Categorization completed, refreshing data...")
    // In production, this would refresh the spending categories and other insights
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
        top: '18%',
        left: '8%',
        width: '130px',
        height: '130px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '30%',
        right: '15%',
        width: '95px',
        height: '95px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.04) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 8s ease-in-out infinite'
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
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: '15px'
            }}>
              🧠 AI Insights
            </h1>
            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              fontSize: '18px',
              fontWeight: '500',
              margin: 0
            }}>
              Powered insights and automated transaction categorization
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* AI Transaction Categorization */}
          <TransactionCategorization onCategorizationComplete={handleCategorizationComplete} />

          {/* AI Insights Summary */}
          <div className="glassmorphism p-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-8 h-8 text-[#00E5FF]" />
              <div>
                <h3 className="text-xl font-semibold">Smart Insights</h3>
                <p className="text-white/70 text-sm">AI-powered financial analysis</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-green-400/10 border border-green-400/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-green-400 font-medium">Good Spending Habit</span>
                </div>
                <p className="text-white/80 text-sm">
                  Your grocery spending is 15% below average for your income level. Great job on budgeting!
                </p>
              </div>

              <div className="p-4 bg-orange-400/10 border border-orange-400/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span className="text-orange-400 font-medium">Watch Out</span>
                </div>
                <p className="text-white/80 text-sm">
                  Dining out expenses increased by 23% this month. Consider cooking more meals at home.
                </p>
              </div>

              <div className="p-4 bg-[#00E5FF]/10 border border-[#00E5FF]/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-[#00E5FF] rounded-full"></div>
                  <span className="text-[#00E5FF] font-medium">Recurring Detected</span>
                </div>
                <p className="text-white/80 text-sm">
                  AI identified 3 new recurring transactions: Netflix, Spotify, and Internet bill.
                </p>
              </div>

              <div className="p-4 bg-purple-400/10 border border-purple-400/20 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-purple-400 font-medium">Savings Opportunity</span>
                </div>
                <p className="text-white/80 text-sm">
                  Based on your spending patterns, you could save $127/month by optimizing subscriptions.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Spending Analysis */}
        <div className="mb-8">
          <SpendingCategories 
            categories={mockCategories}
            timeframe={timeframe}
            onTimeframeChange={setTimeframe}
          />
        </div>

        {/* AI Features Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glassmorphism p-6 text-center">
            <Brain className="w-12 h-12 text-[#00E5FF] mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Smart Categorization</h3>
            <p className="text-white/70 text-sm">
              Automatically categorizes transactions using advanced AI algorithms
            </p>
          </div>

          <div className="glassmorphism p-6 text-center">
            <Target className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Spending Insights</h3>
            <p className="text-white/70 text-sm">
              Identifies patterns and provides personalized financial recommendations
            </p>
          </div>

          <div className="glassmorphism p-6 text-center">
            <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Predictive Analysis</h3>
            <p className="text-white/70 text-sm">
              Forecasts future spending trends based on historical data
            </p>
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
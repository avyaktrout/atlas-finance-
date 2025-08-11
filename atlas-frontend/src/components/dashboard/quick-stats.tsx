"use client"

import { CreditCard, PiggyBank, TrendingUp, DollarSign } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  icon: React.ReactNode
  trend?: string
  trendDirection?: 'up' | 'down' | 'neutral'
}

function StatCard({ title, value, icon, trend, trendDirection = 'neutral' }: StatCardProps) {
  const getTrendColor = () => {
    switch (trendDirection) {
      case 'up': return 'text-green-400'
      case 'down': return 'text-red-400'
      default: return 'text-white/70'
    }
  }

  return (
    <div className="glassmorphism p-6 hover:bg-white/10 transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        {icon}
        <span className="text-sm text-white/70 font-medium">{title}</span>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      {trend && (
        <div className={`text-sm ${getTrendColor()}`}>
          {trend}
        </div>
      )}
    </div>
  )
}

interface QuickStatsProps {
  totalBalance: number
  creditUsed: number
  monthlyIncome: number
  monthlyExpenses: number
}

export function QuickStats({ totalBalance, creditUsed, monthlyIncome, monthlyExpenses }: QuickStatsProps) {
  const monthlyNet = monthlyIncome - monthlyExpenses

  return (
    <div className="space-y-4">
      <StatCard
        title="Total Balance"
        value={`$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
        icon={<CreditCard className="w-6 h-6 text-[#00E5FF]" />}
        trend="+2.1% this month"
        trendDirection="up"
      />
      
      <StatCard
        title="Credit Used"
        value={`$${creditUsed.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
        icon={<div className="w-6 h-6 bg-red-400 rounded" />}
        trend="12.5% utilization"
        trendDirection="neutral"
      />
      
      <StatCard
        title="Monthly Income"
        value={`$${monthlyIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
        icon={<TrendingUp className="w-6 h-6 text-green-400" />}
        trend="+5.2% vs last month"
        trendDirection="up"
      />
      
      <StatCard
        title="Monthly Net"
        value={`$${monthlyNet.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
        icon={<DollarSign className="w-6 h-6 text-[#00E5FF]" />}
        trend={monthlyNet >= 0 ? "Saving money" : "Spending more"}
        trendDirection={monthlyNet >= 0 ? "up" : "down"}
      />
    </div>
  )
}
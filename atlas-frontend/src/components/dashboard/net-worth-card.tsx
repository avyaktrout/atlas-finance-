"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { NetWorthChart } from "@/components/charts/net-worth-chart"

interface NetWorthCardProps {
  netWorth: number
  monthlyChange: number
  changePercentage: number
}

export function NetWorthCard({ netWorth, monthlyChange, changePercentage }: NetWorthCardProps) {
  const isPositive = monthlyChange >= 0

  return (
    <div className="lg:col-span-2 glassmorphism p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-semibold">Net Worth</h3>
        {isPositive ? (
          <TrendingUp className="w-8 h-8 text-green-400" />
        ) : (
          <TrendingDown className="w-8 h-8 text-red-400" />
        )}
      </div>
      
      <div className="text-center py-12">
        <div className="text-6xl font-bold glow-accent mb-4">
          ${netWorth.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        <div className={`text-lg font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
          {isPositive ? '+' : ''}${monthlyChange.toLocaleString('en-US', { minimumFractionDigits: 2 })} this month
        </div>
        <div className={`text-sm ${isPositive ? 'text-green-400/70' : 'text-red-400/70'}`}>
          {isPositive ? '+' : ''}{changePercentage.toFixed(1)}% from last month
        </div>
      </div>
      
      {/* Net Worth Chart */}
      <div className="bg-white/5 rounded-lg p-4">
        <h4 className="text-lg font-semibold mb-3 text-white/90">12-Month Net Worth Trend</h4>
        <NetWorthChart />
      </div>
    </div>
  )
}
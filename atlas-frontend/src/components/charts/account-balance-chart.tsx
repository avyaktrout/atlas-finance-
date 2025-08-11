"use client"

import { BarChart } from "@tremor/react"

interface Account {
  id: string
  name: string
  institution: string
  type: 'checking' | 'savings' | 'credit' | 'investment'
  balance: number
  lastFour: string
  change?: number
}

interface AccountBalanceChartProps {
  accounts: Account[]
  className?: string
}

export function AccountBalanceChart({ accounts, className = "" }: AccountBalanceChartProps) {
  if (!accounts || accounts.length === 0) {
    return (
      <div className={`h-64 flex items-center justify-center ${className}`}>
        <p className="text-white/50">No account data available</p>
      </div>
    )
  }

  // Transform account data for the chart
  const chartData = accounts.map(account => {
    const displayName = `${account.institution} ${account.type.charAt(0).toUpperCase() + account.type.slice(1)}`
    
    return {
      account: displayName,
      Balance: account.balance,
      Type: account.type
    }
  })

  // Color mapping for different account types
  const getColorForAccountType = (accounts: Account[]) => {
    const colorMap: Record<string, string> = {
      'checking': 'blue-500',
      'savings': 'green-500', 
      'credit': 'red-500',
      'investment': 'purple-500'
    }
    
    // Return colors based on account types present
    return accounts.map(account => colorMap[account.type] || 'gray-500')
  }

  const colors = getColorForAccountType(accounts)

  const valueFormatter = (value: number) => {
    const absValue = Math.abs(value)
    return value < 0 ? `-$${absValue.toLocaleString()}` : `$${absValue.toLocaleString()}`
  }

  return (
    <div className={`h-64 ${className}`}>
      <BarChart
        data={chartData}
        index="account"
        categories={["Balance"]}
        colors={["cyan-500"]}
        valueFormatter={valueFormatter}
        showLegend={false}
        showTooltip={true}
        yAxisWidth={80}
        showAnimation={true}
        layout="vertical"
      />
      
      {/* Account type legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        {[...new Set(accounts.map(acc => acc.type))].map(type => {
          const colorMap: Record<string, string> = {
            'checking': '#3B82F6',
            'savings': '#10B981', 
            'credit': '#EF4444',
            'investment': '#8B5CF6'
          }
          
          return (
            <div key={type} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colorMap[type] }}
              />
              <span className="text-white/80 capitalize">{type}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
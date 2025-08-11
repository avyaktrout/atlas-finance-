"use client"

import { LineChart } from "@tremor/react"

interface TransactionTrendChartProps {
  timeframe: '7d' | '30d' | '90d'
  className?: string
}

// Generate sample transaction trend data
const generateTrendData = (timeframe: '7d' | '30d' | '90d') => {
  const data: Array<{
    date: string
    "Daily Spending": number
    "Daily Income": number
    "Net Flow": number
    "Cumulative": number
  }> = []
  const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90
  const today = new Date()
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)
    
    // Generate realistic transaction patterns
    const dayOfWeek = date.getDay()
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
    
    // Base spending with weekend/weekday patterns
    let dailySpending = isWeekend ? 
      Math.random() * 150 + 50 :  // Weekend: $50-200
      Math.random() * 100 + 30    // Weekday: $30-130
    
    // Add some income on certain days (simulate paychecks)
    let dailyIncome = 0
    if (i % 14 === 0) { // Bi-weekly paycheck
      dailyIncome = 1750 + Math.random() * 200 // $1750-1950
    }
    
    const netFlow = dailyIncome - dailySpending
    
    data.push({
      date: timeframe === '7d' 
        ? date.toLocaleDateString('en-US', { weekday: 'short' })
        : timeframe === '30d'
        ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
        : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      "Daily Spending": Math.round(-dailySpending), // Negative for expenses
      "Daily Income": Math.round(dailyIncome),
      "Net Flow": Math.round(netFlow),
      "Cumulative": data.length > 0 
        ? (data[data.length - 1]["Cumulative"] || 0) + netFlow 
        : netFlow
    })
  }
  
  return data
}

export function TransactionTrendChart({ timeframe, className = "" }: TransactionTrendChartProps) {
  const chartData = generateTrendData(timeframe)
  
  return (
    <div className={`h-64 ${className}`}>
      <LineChart
        data={chartData}
        index="date"
        categories={["Daily Spending", "Daily Income", "Net Flow"]}
        colors={["red-500", "green-500", "cyan-500"]}
        valueFormatter={(value) => {
          const absValue = Math.abs(value)
          return value < 0 ? `-$${absValue.toLocaleString()}` : `$${absValue.toLocaleString()}`
        }}
        showLegend={true}
        showTooltip={true}
        yAxisWidth={80}
        showAnimation={true}
        connectNulls={true}
        curveType="monotone"
      />
    </div>
  )
}
"use client"

import { AreaChart, Card, Title } from "@tremor/react"

interface NetWorthChartProps {
  data?: Array<{
    date: string
    "Net Worth": number
    Assets: number
    Liabilities: number
  }>
  className?: string
}

// Generate sample net worth data
const generateNetWorthData = () => {
  const data = []
  const baseNetWorth = 14000
  const today = new Date()
  
  for (let i = 11; i >= 0; i--) {
    const date = new Date(today)
    date.setMonth(date.getMonth() - i)
    
    // Simulate realistic net worth growth with some volatility
    const monthlyGrowth = Math.random() * 1000 - 200 // Random between -200 and 800
    const netWorth = baseNetWorth + (11 - i) * 150 + monthlyGrowth
    const assets = netWorth + 1250 // Add some debt to show total picture
    const liabilities = 1250
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
      "Net Worth": Math.round(netWorth),
      "Assets": Math.round(assets),
      "Liabilities": -Math.round(liabilities)
    })
  }
  
  return data
}

export function NetWorthChart({ data, className = "" }: NetWorthChartProps) {
  const chartData = data || generateNetWorthData()
  
  return (
    <div className={`h-64 ${className}`}>
      <AreaChart
        data={chartData}
        index="date"
        categories={["Net Worth", "Assets", "Liabilities"]}
        colors={["cyan-500", "green-500", "red-500"]}
        valueFormatter={(value) => `$${value.toLocaleString()}`}
        showLegend={true}
        showTooltip={true}
        showGradient={true}
        className="h-64"
        yAxisWidth={80}
        connectNulls={true}
        showAnimation={true}
      />
    </div>
  )
}
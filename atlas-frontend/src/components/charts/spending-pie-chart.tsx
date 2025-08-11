"use client"

import { DonutChart, Legend } from "@tremor/react"

interface SpendingPieChartProps {
  data?: Array<{
    category: string
    amount: number
    percentage: number
    color: string
  }>
  className?: string
}

export function SpendingPieChart({ data, className = "" }: SpendingPieChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className={`h-64 flex items-center justify-center ${className}`}>
        <p className="text-white/50">No spending data available</p>
      </div>
    )
  }

  // Transform data for Tremor DonutChart
  const chartData = data.map(item => ({
    name: item.category,
    value: item.amount,
    share: item.percentage
  }))

  const colors = data.map(item => {
    // Convert hex colors to Tremor color names
    const colorMap: Record<string, string> = {
      "#FF6B6B": "red-500",
      "#4ECDC4": "teal-500", 
      "#45B7D1": "blue-500",
      "#96CEB4": "green-500",
      "#FFEAA7": "yellow-500",
      "#DDA0DD": "purple-500",
      "#98D8C8": "emerald-500",
      "#F7DC6F": "amber-500"
    }
    return colorMap[item.color] || "gray-500"
  })

  const valueFormatter = (value: number) => `$${value.toLocaleString()}`

  return (
    <div className={`${className}`}>
      <DonutChart
        data={chartData}
        category="value"
        index="name"
        valueFormatter={valueFormatter}
        colors={colors}
        className="h-64"
        showLabel={true}
        showAnimation={true}
        showTooltip={true}
      />
      
      {/* Custom Legend */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        {data.map((item, index) => (
          <div key={item.category} className="flex items-center gap-2 text-sm">
            <div 
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-white/80 truncate">{item.category}</span>
            <span className="text-white/60 ml-auto">{item.percentage.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
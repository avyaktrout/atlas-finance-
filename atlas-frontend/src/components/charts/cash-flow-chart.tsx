"use client"

import { BarChart } from "@tremor/react"

interface CashFlowChartProps {
  data?: Array<{
    month: string
    Income: number
    Expenses: number
    "Net Cash Flow": number
  }>
  className?: string
}

// Generate sample cash flow data
const generateCashFlowData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const data = []
  
  for (let i = 0; i < 12; i++) {
    const baseIncome = 3500
    const baseExpenses = 2200
    
    // Add some realistic variation
    const income = baseIncome + (Math.random() * 800 - 200) // ±$200-600 variation
    const expenses = baseExpenses + (Math.random() * 600 - 100) // ±$100-500 variation
    const netCashFlow = income - expenses
    
    data.push({
      month: months[i],
      Income: Math.round(income),
      Expenses: Math.round(-expenses), // Negative for expenses
      "Net Cash Flow": Math.round(netCashFlow)
    })
  }
  
  return data
}

export function CashFlowChart({ data, className = "" }: CashFlowChartProps) {
  const chartData = data || generateCashFlowData()
  
  return (
    <div className={`h-64 ${className}`}>
      <BarChart
        data={chartData}
        index="month"
        categories={["Income", "Expenses", "Net Cash Flow"]}
        colors={["green-500", "red-500", "cyan-500"]}
        valueFormatter={(value) => `$${Math.abs(value).toLocaleString()}`}
        showLegend={true}
        showTooltip={true}
        yAxisWidth={80}
        showAnimation={true}
        relative={false}
        stack={false}
      />
    </div>
  )
}
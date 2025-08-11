"use client"

import { PieChart, BarChart3, TrendingDown, ShoppingBag, Car, Coffee, Home, Gamepad2 } from "lucide-react"
import { useState } from "react"
import { SpendingPieChart } from "@/components/charts/spending-pie-chart"

interface CategoryData {
  category: string
  amount: number
  percentage: number
  transactions: number
  trend: number // percentage change from last month
  color: string
}

interface SpendingCategoriesProps {
  categories: CategoryData[]
  timeframe: '7d' | '30d' | '90d'
  onTimeframeChange: (timeframe: '7d' | '30d' | '90d') => void
}

function getCategoryIcon(category: string) {
  const iconClass = "w-5 h-5"
  switch (category.toLowerCase()) {
    case 'food & drink':
    case 'restaurants':
      return <Coffee className={iconClass} />
    case 'shopping':
    case 'retail':
      return <ShoppingBag className={iconClass} />
    case 'transportation':
    case 'gas':
      return <Car className={iconClass} />
    case 'entertainment':
    case 'streaming':
      return <Gamepad2 className={iconClass} />
    case 'housing':
    case 'utilities':
      return <Home className={iconClass} />
    default:
      return <BarChart3 className={iconClass} />
  }
}

function CategoryItem({ category }: { category: CategoryData }) {
  const isPositiveTrend = category.trend >= 0

  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group">
      <div className="flex items-center gap-4 flex-1">
        {/* Category Icon */}
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${category.color}20` }}
        >
          <div style={{ color: category.color }}>
            {getCategoryIcon(category.category)}
          </div>
        </div>
        
        {/* Category Info */}
        <div className="flex-1">
          <div className="font-medium text-white group-hover:text-[#00E5FF] transition-colors">
            {category.category}
          </div>
          <div className="text-sm text-white/70">
            {category.transactions} transaction{category.transactions !== 1 ? 's' : ''}
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="flex-1 mx-4">
          <div className="w-full bg-white/10 rounded-full h-2">
            <div 
              className="h-2 rounded-full transition-all duration-500"
              style={{ 
                width: `${category.percentage}%`,
                backgroundColor: category.color 
              }}
            />
          </div>
          <div className="text-xs text-white/50 mt-1">
            {category.percentage.toFixed(1)}%
          </div>
        </div>
      </div>
      
      {/* Amount and Trend */}
      <div className="text-right">
        <div className="font-bold text-lg">
          ${category.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        <div className={`text-xs flex items-center gap-1 ${
          isPositiveTrend ? 'text-red-400' : 'text-green-400'
        }`}>
          <TrendingDown className={`w-3 h-3 ${isPositiveTrend ? 'rotate-180' : ''}`} />
          {Math.abs(category.trend).toFixed(1)}%
        </div>
      </div>
    </div>
  )
}

export function SpendingCategories({ categories, timeframe, onTimeframeChange }: SpendingCategoriesProps) {
  const [viewMode, setViewMode] = useState<'list' | 'chart'>('list')
  
  const totalSpent = categories.reduce((sum, cat) => sum + cat.amount, 0)
  const topCategory = categories[0]

  return (
    <div className="glassmorphism p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Spending by Category</h3>
        <div className="flex gap-2">
          {/* Timeframe Selector */}
          <div className="flex bg-white/10 rounded-lg p-1">
            {(['7d', '30d', '90d'] as const).map((period) => (
              <button
                key={period}
                onClick={() => onTimeframeChange(period)}
                className={`px-3 py-1 text-sm rounded transition-colors ${
                  timeframe === period 
                    ? 'bg-[#00E5FF] text-white' 
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
              </button>
            ))}
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'list' ? 'bg-[#00E5FF] text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('chart')}
              className={`p-2 rounded transition-colors ${
                viewMode === 'chart' ? 'bg-[#00E5FF] text-white' : 'text-white/70 hover:text-white'
              }`}
            >
              <PieChart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">Total Spent</div>
          <div className="text-xl font-bold">
            ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">Top Category</div>
          <div className="text-xl font-bold" style={{ color: topCategory?.color }}>
            {topCategory?.category || 'N/A'}
          </div>
        </div>
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">Categories</div>
          <div className="text-xl font-bold text-[#00E5FF]">
            {categories.length}
          </div>
        </div>
      </div>

      {/* Content */}
      {viewMode === 'list' ? (
        <div className="space-y-3">
          {categories.map((category, index) => (
            <CategoryItem key={index} category={category} />
          ))}
        </div>
      ) : (
        <SpendingPieChart data={categories} />
      )}

      {categories.length === 0 && (
        <div className="text-center py-8 text-white/50">
          <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No spending data available</p>
          <p className="text-sm">Connect your accounts to see spending categories</p>
        </div>
      )}
    </div>
  )
}
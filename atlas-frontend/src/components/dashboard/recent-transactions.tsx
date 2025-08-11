"use client"

import { ArrowUpRight, ArrowDownRight, Filter, Search } from "lucide-react"
import { useState } from "react"

interface Transaction {
  id: string
  merchantName: string
  category: string
  amount: number
  date: string
  accountName: string
  isRecurring?: boolean
  logoUrl?: string
}

interface RecentTransactionsProps {
  transactions: Transaction[]
  onViewAll?: () => void
}

function TransactionItem({ transaction }: { transaction: Transaction }) {
  const isIncome = transaction.amount > 0
  
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 group">
      <div className="flex items-center gap-4">
        {/* Transaction Icon/Logo */}
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          isIncome ? 'bg-green-400/20' : 'bg-red-400/20'
        }`}>
          {transaction.logoUrl ? (
            <img 
              src={transaction.logoUrl} 
              alt={transaction.merchantName}
              className="w-6 h-6 rounded"
            />
          ) : (
            isIncome ? (
              <ArrowUpRight className="w-5 h-5 text-green-400" />
            ) : (
              <ArrowDownRight className="w-5 h-5 text-red-400" />
            )
          )}
        </div>
        
        {/* Transaction Details */}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-medium text-white group-hover:text-[#00E5FF] transition-colors">
              {transaction.merchantName}
            </span>
            {transaction.isRecurring && (
              <span className="text-xs px-2 py-1 bg-[#00E5FF]/20 text-[#00E5FF] rounded-full">
                Recurring
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <span>{transaction.category}</span>
            <span>•</span>
            <span>{transaction.accountName}</span>
          </div>
        </div>
      </div>
      
      {/* Amount and Date */}
      <div className="text-right">
        <div className={`font-bold text-lg ${isIncome ? 'text-green-400' : 'text-red-400'}`}>
          {isIncome ? '+' : '-'}${Math.abs(transaction.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </div>
        <div className="text-xs text-white/50">
          {new Date(transaction.date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric' 
          })}
        </div>
      </div>
    </div>
  )
}

export function RecentTransactions({ transactions, onViewAll }: RecentTransactionsProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  
  const categories = [...new Set(transactions.map(t => t.category))]
  
  const filteredTransactions = transactions.filter(transaction => {
    const matchesSearch = transaction.merchantName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = !selectedCategory || transaction.category === selectedCategory
    return matchesSearch && matchesCategory
  }).slice(0, 10) // Show only recent 10

  const totalSpent = transactions
    .filter(t => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)
    
  const totalEarned = transactions
    .filter(t => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="glassmorphism p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Recent Transactions</h3>
        <button 
          onClick={onViewAll}
          className="text-[#00E5FF] hover:text-[#00E5FF]/80 text-sm font-medium transition-colors"
        >
          View All
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">This Month Spent</div>
          <div className="text-xl font-bold text-red-400">
            ${totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">This Month Earned</div>
          <div className="text-xl font-bold text-green-400">
            ${totalEarned.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20 transition-colors"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20 transition-colors"
        >
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category} className="bg-[#1A1A1A]">
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* Transactions List */}
      <div className="space-y-3">
        {filteredTransactions.map((transaction) => (
          <TransactionItem key={transaction.id} transaction={transaction} />
        ))}
      </div>

      {filteredTransactions.length === 0 && (
        <div className="text-center py-8 text-white/50">
          <ArrowUpRight className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No transactions found</p>
          <p className="text-sm">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
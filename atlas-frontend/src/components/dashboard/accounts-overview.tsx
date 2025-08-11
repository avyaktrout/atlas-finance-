"use client"

import { Building2, CreditCard, PiggyBank, Plus, RefreshCw, TrendingUp } from "lucide-react"
import { useState } from "react"

interface Account {
  id: string
  name: string
  institution: string
  type: 'checking' | 'savings' | 'credit' | 'investment'
  balance: number
  lastFour: string
  change?: number
}

interface AccountsOverviewProps {
  accounts: Account[]
  onSync?: () => void
}

function getAccountIcon(type: Account['type']) {
  switch (type) {
    case 'checking':
      return <CreditCard className="w-5 h-5 text-[#00E5FF]" />
    case 'savings':
      return <PiggyBank className="w-5 h-5 text-green-400" />
    case 'credit':
      return <CreditCard className="w-5 h-5 text-red-400" />
    case 'investment':
      return <TrendingUp className="w-5 h-5 text-purple-400" />
    default:
      return <Building2 className="w-5 h-5 text-white/70" />
  }
}

function AccountCard({ account }: { account: Account }) {
  const isCredit = account.type === 'credit'
  const balanceColor = isCredit 
    ? account.balance < 0 ? 'text-red-400' : 'text-white'
    : 'text-white'

  return (
    <div className="glassmorphism p-4 hover:bg-white/10 transition-all duration-300 group">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-3">
          {getAccountIcon(account.type)}
          <div>
            <div className="font-medium text-white group-hover:text-[#00E5FF] transition-colors">
              {account.institution} - {account.name}
            </div>
            <div className="text-sm text-white/50">****{account.lastFour}</div>
          </div>
        </div>
        <div className="text-right">
          <div className={`font-bold text-lg ${balanceColor}`}>
            {isCredit && account.balance < 0 ? '-' : ''}$
            {Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
          {account.change && (
            <div className={`text-xs ${account.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {account.change >= 0 ? '+' : ''}{account.change.toFixed(1)}%
            </div>
          )}
        </div>
      </div>
      
      {/* Account type badge */}
      <div className="flex justify-between items-center">
        <span className="text-xs px-2 py-1 bg-white/10 rounded-full capitalize text-white/70">
          {account.type}
        </span>
        {isCredit && (
          <span className="text-xs text-white/50">
            Available: ${(10000 + account.balance).toLocaleString('en-US')}
          </span>
        )}
      </div>
    </div>
  )
}

export function AccountsOverview({ accounts, onSync }: AccountsOverviewProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleSync = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate API call
    onSync?.()
    setIsLoading(false)
  }

  const totalBalance = accounts
    .filter(acc => acc.type !== 'credit')
    .reduce((sum, acc) => sum + acc.balance, 0)

  const totalCredit = accounts
    .filter(acc => acc.type === 'credit')
    .reduce((sum, acc) => sum + Math.abs(acc.balance), 0)

  return (
    <div className="glassmorphism p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold">Connected Accounts</h3>
        <div className="flex gap-2">
          <button 
            onClick={handleSync}
            disabled={isLoading}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button className="p-2 bg-[#00E5FF]/20 hover:bg-[#00E5FF]/30 rounded-lg transition-colors text-[#00E5FF]">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">Total Assets</div>
          <div className="text-2xl font-bold text-green-400">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
        <div className="bg-white/5 p-4 rounded-lg">
          <div className="text-sm text-white/70 mb-1">Total Debt</div>
          <div className="text-2xl font-bold text-red-400">
            ${totalCredit.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Accounts List */}
      <div className="space-y-3">
        {accounts.map((account) => (
          <AccountCard key={account.id} account={account} />
        ))}
      </div>

      {accounts.length === 0 && (
        <div className="text-center py-8 text-white/50">
          <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No accounts connected yet</p>
          <p className="text-sm">Connect your first account to get started</p>
        </div>
      )}
    </div>
  )
}
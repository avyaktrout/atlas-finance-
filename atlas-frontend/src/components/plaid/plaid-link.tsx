"use client"

import { useState } from "react"
import { Building2, Plus, CheckCircle, AlertCircle } from "lucide-react"

interface PlaidLinkProps {
  onSuccess?: (accounts: number) => void
  onError?: (error: string) => void
}

export function PlaidLink({ onSuccess, onError }: PlaidLinkProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'connecting' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleConnect = async () => {
    setIsLoading(true)
    setStatus('connecting')
    setMessage('Initializing connection...')

    try {
      // Step 1: Create link token
      const tokenResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/plaid/create-link-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!tokenResponse.ok) {
        throw new Error('Failed to create link token')
      }

      const { link_token } = await tokenResponse.json()
      setMessage('Link token created...')

      // Step 2: Simulate Plaid Link flow (in real implementation, this would open Plaid Link)
      await new Promise(resolve => setTimeout(resolve, 2000))
      setMessage('Connecting to demo bank...')

      // Step 3: Exchange demo public token
      const exchangeResponse = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/plaid/exchange-token`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          public_token: 'demo-public-token-atlas'
        }),
      })

      if (!exchangeResponse.ok) {
        throw new Error('Failed to exchange token')
      }

      const result = await exchangeResponse.json()
      setStatus('success')
      setMessage(result.message)
      onSuccess?.(result.accounts_synced)

    } catch (error) {
      setStatus('error')
      const errorMessage = error instanceof Error ? error.message : 'Connection failed'
      setMessage(errorMessage)
      onError?.(errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setStatus('idle')
    setMessage('')
  }

  if (status === 'success') {
    return (
      <div className="glassmorphism p-6 text-center">
        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-green-400 mb-2">Connected Successfully!</h3>
        <p className="text-white/70 mb-4">{message}</p>
        <button
          onClick={handleReset}
          className="btn-primary"
        >
          Connect Another Account
        </button>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="glassmorphism p-6 text-center">
        <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-red-400 mb-2">Connection Failed</h3>
        <p className="text-white/70 mb-4">{message}</p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleConnect}
            className="btn-primary"
          >
            Try Again
          </button>
          <button
            onClick={handleReset}
            className="border border-white/30 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/10 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="glassmorphism p-6">
      <div className="text-center mb-6">
        <Building2 className="w-16 h-16 text-[#00E5FF] mx-auto mb-4" />
        <h3 className="text-2xl font-semibold mb-2">Connect Your Bank Account</h3>
        <p className="text-white/70">
          Securely connect your bank accounts to get started with Atlas
        </p>
      </div>

      {status === 'connecting' && (
        <div className="text-center mb-6">
          <div className="relative mb-4">
            <div className="w-12 h-12 bg-[#00E5FF] rounded-full mx-auto animate-pulse"></div>
            <div className="absolute inset-0 w-12 h-12 mx-auto border-2 border-[#00E5FF]/30 rounded-full animate-spin"></div>
          </div>
          <p className="text-white/70">{message}</p>
        </div>
      )}

      <div className="space-y-4 mb-6">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-white/70">Bank-level 256-bit SSL encryption</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-white/70">Read-only access to your accounts</span>
        </div>
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <span className="text-white/70">Used by millions of people</span>
        </div>
      </div>

      <button
        onClick={handleConnect}
        disabled={isLoading}
        className="w-full btn-primary py-4 text-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            Connecting...
          </>
        ) : (
          <>
            <Plus className="w-5 h-5" />
            Connect Bank Account
          </>
        )}
      </button>

      <p className="text-xs text-white/50 text-center mt-4">
        This is a demo using simulated bank data. In production, this would connect to real banks via Plaid.
      </p>
    </div>
  )
}
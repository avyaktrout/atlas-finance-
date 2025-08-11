"use client"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowLeft, Globe, BarChart3, Eye } from "lucide-react"
import dynamic from 'next/dynamic'

// Dynamically import 3D components to avoid SSR issues
const FinancialGlobe = dynamic(
  () => import('@/components/3d/financial-globe').then(mod => ({ default: mod.FinancialGlobe })),
  { 
    ssr: false
  }
)

const FloatingStats = dynamic(
  () => import('@/components/3d/floating-stats').then(mod => ({ default: mod.FloatingStats })),
  { 
    ssr: false
  }
)

const Interactive3DChart = dynamic(
  () => import('@/components/3d/interactive-chart').then(mod => ({ default: mod.Interactive3DChart })),
  { 
    ssr: false
  }
)

const SimpleTest = dynamic(
  () => import('@/components/3d/simple-test').then(mod => ({ default: mod.SimpleTest })),
  { 
    ssr: false
  }
)

interface VisualizationSettings {
  showGlobe: boolean
  showFloatingStats: boolean
  show3DChart: boolean
  animationSpeed: number
}

export default function VisualizationsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  
  const [settings, setSettings] = useState<VisualizationSettings>({
    showGlobe: true,
    showFloatingStats: true,
    show3DChart: true,
    animationSpeed: 1
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin")
    }
  }, [status, router])

  if (status === "loading") {
    return (
      <div style={{ 
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #1A1A1A 0%, #0D1B2A 50%, #1A1A1A 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          width: '60px',
          height: '60px',
          border: '3px solid rgba(0, 229, 255, 0.3)',
          borderTop: '3px solid #00E5FF',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }} />
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1A1A1A 0%, #0D1B2A 50%, #1A1A1A 100%)',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 7s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '25%',
        right: '8%',
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 9s ease-in-out infinite'
      }} />

      {/* Header */}
      <div style={{
        borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '20px 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button
              onClick={() => router.push('/dashboard')}
              style={{
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '12px',
                color: 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00E5FF'
                e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
              }}
            >
              <ArrowLeft style={{ width: '20px', height: '20px' }} />
            </button>
            <div>
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '900',
                margin: '0 0 8px 0',
                background: 'linear-gradient(135deg, #ffffff, #00E5FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em'
              }}>
                🌐 3D Visualizations
              </h1>
              <p style={{
                color: 'rgba(255, 255, 255, 0.7)',
                fontSize: '16px',
                margin: 0,
                fontWeight: '500'
              }}>
                Interactive financial data in 3D space
              </p>
            </div>
          </div>
          
          {/* Settings Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button
              onClick={() => setSettings(prev => ({ ...prev, showGlobe: !prev.showGlobe }))}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: settings.showGlobe ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: settings.showGlobe ? '#00E5FF' : 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              title="Toggle Globe"
            >
              <Globe style={{ width: '18px', height: '18px' }} />
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, showFloatingStats: !prev.showFloatingStats }))}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: settings.showFloatingStats ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: settings.showFloatingStats ? '#00E5FF' : 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              title="Toggle Floating Stats"
            >
              <BarChart3 style={{ width: '18px', height: '18px' }} />
            </button>
            <button
              onClick={() => setSettings(prev => ({ ...prev, show3DChart: !prev.show3DChart }))}
              style={{
                padding: '12px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                background: settings.show3DChart ? 'rgba(0, 229, 255, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                color: settings.show3DChart ? '#00E5FF' : 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
              title="Toggle 3D Chart"
            >
              <Eye style={{ width: '18px', height: '18px' }} />
            </button>
          </div>
        </div>
      </div>

      <main style={{
        position: 'relative',
        zIndex: 2,
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 50px'
      }}>
        {/* Introduction Section */}
        <div className="mb-8 glassmorphism p-6">
          <h2 className="text-xl font-semibold mb-3">🚀 Immersive Financial Data Experience</h2>
          <p className="text-white/70 mb-4">
            Dive into the future of financial analytics with our cutting-edge 3D visualizations. Experience your data like never before
            with interactive globes, floating metrics, and dynamic charts that respond to your every interaction.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-cyan-500/10 to-transparent p-4 rounded-lg border border-cyan-500/20">
              <h4 className="text-cyan-400 font-semibold mb-2">🌍 Global Transaction Map</h4>
              <p className="text-white/70 text-sm">Interactive 3D globe with real-time transaction mapping and geographic insights</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500/10 to-transparent p-4 rounded-lg border border-purple-500/20">
              <h4 className="text-purple-400 font-semibold mb-2">💫 Floating Metrics</h4>
              <p className="text-white/70 text-sm">Key financial statistics suspended in 3D space with smooth animations</p>
            </div>
            <div className="bg-gradient-to-br from-green-500/10 to-transparent p-4 rounded-lg border border-green-500/20">
              <h4 className="text-green-400 font-semibold mb-2">📊 3D Bar Charts</h4>
              <p className="text-white/70 text-sm">Multi-dimensional data visualization with interactive hover effects</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#00E5FF] rounded-full animate-pulse"></div>
              <span className="text-white/80">Income transactions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
              <span className="text-white/80">Expense transactions</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/80">Savings & investments</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
              <span className="text-white/80">Interactive elements</span>
            </div>
          </div>
        </div>

        {/* Visualizations Grid */}
        <div className="space-y-8">
          {/* Financial Globe */}
          {settings.showGlobe && (
            <div className="glassmorphism p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Global Transaction Map</h3>
                <p className="text-white/70 text-sm">
                  Interactive 3D globe showing transaction locations and categories. 
                  Larger points represent higher transaction amounts.
                </p>
              </div>
              {mounted ? (
                <FinancialGlobe transactions={[]} />
              ) : (
                <div className="h-96 bg-black/20 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white/50">
                    <div className="w-8 h-8 border-2 border-[#00E5FF]/30 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm">Loading 3D Globe...</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Floating Stats */}
          {settings.showFloatingStats && (
            <div className="glassmorphism p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Floating Financial Metrics</h3>
                <p className="text-white/70 text-sm">
                  Key financial statistics floating in 3D space with real-time animations.
                  Each metric is color-coded for quick identification.
                </p>
              </div>
              {mounted ? (
                <FloatingStats stats={[]} />
              ) : (
                <div className="h-80 bg-gradient-to-br from-black/20 to-transparent rounded-lg flex items-center justify-center">
                  <div className="text-center text-white/50">
                    <div className="w-8 h-8 border-2 border-[#00E5FF]/30 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm">Loading 3D Stats...</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 3D Interactive Chart */}
          {settings.show3DChart && (
            <div className="glassmorphism p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-2">Interactive 3D Financial Chart</h3>
                <p className="text-white/70 text-sm">
                  Multi-dimensional bar chart showing income, expenses, and savings over time.
                  Fully interactive with hover effects and detailed controls.
                </p>
              </div>
              {mounted ? (
                <Interactive3DChart />
              ) : (
                <div className="h-96 bg-black/20 rounded-lg flex items-center justify-center">
                  <div className="text-center text-white/50">
                    <div className="w-8 h-8 border-2 border-[#00E5FF]/30 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-2"></div>
                    <p className="text-sm">Loading 3D Chart...</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Simple 3D Test */}
          <div className="glassmorphism p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">🧪 3D Test (Simple Rotating Box)</h3>
              <p className="text-white/70 text-sm">
                Basic test to verify Three.js and WebGL functionality.
              </p>
            </div>
            {mounted ? (
              <SimpleTest />
            ) : (
              <div className="h-96 bg-black/20 rounded-lg flex items-center justify-center">
                <div className="text-center text-white/50">
                  <div className="w-8 h-8 border-2 border-[#00E5FF]/30 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-2"></div>
                  <p className="text-sm">Loading Test...</p>
                </div>
              </div>
            )}
          </div>

          {/* Performance Note */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center mt-0.5">
                <span className="text-black text-xs font-bold">!</span>
              </div>
              <div>
                <h4 className="font-semibold text-amber-400 mb-1">Performance Note</h4>
                <p className="text-white/70 text-sm">
                  These 3D visualizations require WebGL support and may impact performance on older devices.
                  For the best experience, use a modern browser with hardware acceleration enabled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
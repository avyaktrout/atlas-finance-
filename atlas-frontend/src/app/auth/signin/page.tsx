"use client"

import { useState, useRef } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"

export default function SignIn() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const emailRef = useRef<HTMLDivElement>(null)
  const passwordRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    if (mode === 'signup') {
      // For demo purposes, just switch to signin mode
      setError("Account creation is coming soon! Please use the demo account for now.")
      setMode('signin')
      setIsLoading(false)
      return
    }

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid credentials. Please try again.")
      } else {
        router.push("/dashboard")
      }
    } catch (error) {
      setError("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const useDemoCredentials = () => {
    setEmail("demo@atlas.com")
    setPassword("demo123")
    
    // Update the visual fields
    if (emailRef.current) {
      emailRef.current.textContent = "demo@atlas.com"
    }
    if (passwordRef.current) {
      passwordRef.current.textContent = "demo123"
    }
  }

  const switchMode = () => {
    setMode(mode === 'signin' ? 'signup' : 'signin')
    setError("")
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #1A1A1A 0%, #0D1B2A 50%, #1A1A1A 100%)',
      color: 'white',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: '20%',
        left: '10%',
        width: '100px',
        height: '100px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.1) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 4s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '20%',
        right: '15%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 6s ease-in-out infinite'
      }} />

      <div style={{
        maxWidth: '420px',
        width: '100%',
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        padding: '50px',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background glow */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          left: '-50%',
          width: '200%',
          height: '200%',
          background: 'conic-gradient(from 0deg, transparent, rgba(0, 229, 255, 0.1), transparent)',
          animation: 'rotate 20s linear infinite',
          pointerEvents: 'none'
        }} />
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{
              display: 'inline-block',
              position: 'relative',
              marginBottom: '20px'
            }}>
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto',
                boxShadow: '0 0 30px rgba(0, 229, 255, 0.3)'
              }}>
                <span style={{ fontSize: '24px', fontWeight: 'bold' }}>🌍</span>
              </div>
            </div>
            <h1 style={{ 
              fontSize: '3rem', 
              margin: '0 0 15px 0',
              background: 'linear-gradient(135deg, #00E5FF, #ffffff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: '900'
            }}>
              Atlas
            </h1>
            <p style={{ 
              margin: '0', 
              opacity: 0.9,
              fontSize: '18px',
              fontWeight: '500'
            }}>
              {mode === 'signin' ? 'Welcome back to your financial dashboard' : 'Create your Atlas account'}
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '25px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '10px',
                fontWeight: '600',
                fontSize: '16px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                Email Address
              </label>
              <div 
                ref={emailRef}
                contentEditable
                suppressContentEditableWarning={true}
                onInput={(e) => setEmail(e.currentTarget.textContent || "")}
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '16px',
                  fontSize: '16px',
                  color: 'white',
                  outline: 'none',
                  minHeight: '24px',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#00E5FF'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 229, 255, 0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{ 
                display: 'block', 
                marginBottom: '10px',
                fontWeight: '600',
                fontSize: '16px',
                color: 'rgba(255, 255, 255, 0.9)'
              }}>
                Password
              </label>
              <div 
                ref={passwordRef}
                contentEditable
                suppressContentEditableWarning={true}
                onInput={(e) => setPassword(e.currentTarget.textContent || "")}
                style={{
                  width: '100%',
                  padding: '18px 20px',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '16px',
                  fontSize: '16px',
                  color: 'white',
                  outline: 'none',
                  minHeight: '24px',
                  WebkitTextSecurity: 'disc',
                  transition: 'all 0.3s ease',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = '#00E5FF'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(0, 229, 255, 0.1)'
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              />
            </div>

            {error && (
              <div style={{
                padding: '16px 20px',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                marginBottom: '25px',
                color: '#FCA5A5',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '18px',
                background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                color: 'white',
                border: 'none',
                borderRadius: '16px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                opacity: isLoading ? 0.7 : 1,
                marginBottom: '25px',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)'
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = 'translateY(-2px)'
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.4)'
                }
              }}
              onMouseLeave={(e) => {
                if (!isLoading) {
                  e.currentTarget.style.transform = 'translateY(0px)'
                  e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 229, 255, 0.3)'
                }
              }}
            >
              {isLoading ? (
                <span>
                  <span style={{ 
                    display: 'inline-block', 
                    width: '20px', 
                    height: '20px', 
                    border: '2px solid rgba(255, 255, 255, 0.3)',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginRight: '10px'
                  }} />
                  Signing in...
                </span>
              ) : (
                `${mode === 'signin' ? 'Sign In' : 'Create Account'} ✨`
              )}
            </button>
          </form>

          {/* Mode Switch */}
          <div style={{ 
            textAlign: 'center',
            marginBottom: '25px'
          }}>
            <button
              type="button"
              onClick={switchMode}
              style={{
                background: 'none',
                border: 'none',
                color: '#00E5FF',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                textDecoration: 'underline',
                padding: '5px'
              }}
            >
              {mode === 'signin' ? "Don't have an account? Create one" : "Already have an account? Sign in"}
            </button>
          </div>

          {/* Demo Section */}
          {mode === 'signin' && (
            <div style={{ 
              textAlign: 'center',
              padding: '25px 0',
              borderTop: '1px solid rgba(255, 255, 255, 0.15)'
            }}>
              <h3 style={{ 
                margin: '0 0 15px 0',
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: '18px',
                fontWeight: '600'
              }}>
                🚀 Try Demo Account
              </h3>
              <p style={{ 
                margin: '0 0 20px 0',
                fontSize: '14px',
                opacity: 0.7,
                lineHeight: '1.5'
              }}>
                Explore Atlas with sample financial data
              </p>
              
              <button
                type="button"
                onClick={useDemoCredentials}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: 'transparent',
                  color: '#00E5FF',
                  border: '2px solid rgba(0, 229, 255, 0.5)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  marginBottom: '15px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
                  e.currentTarget.style.borderColor = '#00E5FF'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.5)'
                }}
              >
                🎯 Load Demo Credentials
              </button>
              
              <div style={{ 
                fontSize: '13px', 
                opacity: 0.6,
                backgroundColor: 'rgba(0, 229, 255, 0.05)',
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid rgba(0, 229, 255, 0.1)'
              }}>
                <div style={{ marginBottom: '4px' }}>📧 <strong>demo@atlas.com</strong></div>
                <div>🔐 <strong>demo123</strong></div>
              </div>
            </div>
          )}

          {/* Footer */}
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <a 
              href="/" 
              style={{ 
                color: 'rgba(0, 229, 255, 0.8)', 
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: '500'
              }}
            >
              ← Back to Home
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
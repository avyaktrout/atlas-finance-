"use client"

import { Globe, Settings, LogOut, Bell, User, Menu } from "lucide-react"
import { signOut, useSession } from "next-auth/react"
import { useState, useRef, useEffect } from "react"

interface DashboardHeaderProps {
  onMenuToggle?: () => void
}

export function DashboardHeader({ onMenuToggle }: DashboardHeaderProps) {
  const { data: session } = useSession()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const userMenuRef = useRef<HTMLDivElement>(null)

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false)
        setShowNotifications(false)
        setShowSettings(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSignOut = () => {
    signOut({ callbackUrl: "/" })
  }

  const handleMenuToggle = () => {
    setShowMobileMenu(!showMobileMenu)
    onMenuToggle?.()
  }

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications)
    setShowUserMenu(false)
    setShowSettings(false)
  }

  const handleSettingsClick = () => {
    setShowSettings(!showSettings)
    setShowUserMenu(false)
    setShowNotifications(false)
  }

  return (
    <header style={{
      width: '100%',
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '20px 50px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {/* Logo and Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button 
            onClick={handleMenuToggle}
            style={{
              display: 'block',
              padding: '10px',
              background: 'none',
              border: 'none',
              color: 'rgba(255, 255, 255, 0.7)',
              cursor: 'pointer',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#00E5FF'
              e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            <Menu style={{ width: '20px', height: '20px' }} />
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(0, 229, 255, 0.3)',
              animation: 'pulse 3s ease-in-out infinite'
            }}>
              <span style={{ fontSize: '20px' }}>🌍</span>
            </div>
            <div>
              <h1 style={{
                fontSize: '28px',
                fontWeight: '900',
                margin: 0,
                background: 'linear-gradient(135deg, #00E5FF, #ffffff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em'
              }}>
                Atlas
              </h1>
              <p style={{
                fontSize: '12px',
                color: 'rgba(255, 255, 255, 0.5)',
                margin: 0,
                fontWeight: '500'
              }}>
                Financial Dashboard
              </p>
            </div>
          </div>
        </div>
        
        {/* Navigation */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px'
        }}>
          {['Dashboard', 'Accounts', 'Transactions', 'Insights', '3D Views'].map((item, index) => (
            <a 
              key={item}
              href={`/${item.toLowerCase().replace(' ', '').replace('3d', 'visualizations')}`}
              style={{
                color: typeof window !== 'undefined' && window.location.pathname === `/${item.toLowerCase().replace(' ', '').replace('3d views', 'visualizations')}` 
                  ? '#00E5FF' 
                  : 'rgba(255, 255, 255, 0.7)',
                textDecoration: 'none',
                fontSize: '16px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                padding: '8px 16px',
                borderRadius: '8px'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00E5FF'
                e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                const isActive = typeof window !== 'undefined' && window.location.pathname === `/${item.toLowerCase().replace(' ', '').replace('3d views', 'visualizations')}`
                e.currentTarget.style.color = isActive ? '#00E5FF' : 'rgba(255, 255, 255, 0.7)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* User Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }} ref={userMenuRef}>
          {/* Notifications */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={handleNotificationClick}
              style={{
                padding: '10px',
                background: 'none',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                borderRadius: '8px',
                transition: 'all 0.3s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00E5FF'
                e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <Bell style={{ width: '20px', height: '20px' }} />
              <span style={{
                position: 'absolute',
                top: '5px',
                right: '5px',
                width: '8px',
                height: '8px',
                background: '#ef4444',
                borderRadius: '50%',
                animation: 'pulse 2s ease-in-out infinite'
              }} />
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '100%',
                marginTop: '10px',
                width: '320px',
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                zIndex: 50,
                padding: '20px'
              }}>
                <h3 style={{
                  margin: '0 0 15px 0',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'white'
                }}>
                  🔔 Notifications
                </h3>
                <div style={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  fontSize: '14px',
                  textAlign: 'center',
                  padding: '20px'
                }}>
                  No new notifications
                </div>
              </div>
            )}
          </div>

          {/* Settings */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={handleSettingsClick}
              style={{
                padding: '10px',
                background: 'none',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                borderRadius: '8px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#00E5FF'
                e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <Settings style={{ width: '20px', height: '20px' }} />
            </button>

            {/* Settings Dropdown */}
            {showSettings && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '100%',
                marginTop: '10px',
                width: '280px',
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                zIndex: 50,
                padding: '20px'
              }}>
                <h3 style={{
                  margin: '0 0 15px 0',
                  fontSize: '18px',
                  fontWeight: '700',
                  color: 'white'
                }}>
                  ⚙️ Settings
                </h3>
                {['Theme Preferences', 'Currency Settings', 'Data Sync', 'Privacy Controls'].map((setting) => (
                  <button
                    key={setting}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 15px',
                      background: 'none',
                      border: 'none',
                      color: 'rgba(255, 255, 255, 0.7)',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'white'
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    {setting}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* User Menu */}
          <div style={{ position: 'relative' }}>
            <button 
              onClick={() => {
                setShowUserMenu(!showUserMenu)
                setShowNotifications(false)
                setShowSettings(false)
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '8px 12px',
                background: 'none',
                border: 'none',
                color: 'rgba(255, 255, 255, 0.7)',
                cursor: 'pointer',
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <div style={{
                width: '35px',
                height: '35px',
                background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)'
              }}>
                <User style={{ width: '18px', height: '18px', color: 'white' }} />
              </div>
              <span style={{
                fontWeight: '600',
                fontSize: '16px'
              }}>
                {session?.user?.email?.split('@')[0] || 'User'}
              </span>
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: '100%',
                marginTop: '10px',
                width: '300px',
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '16px',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
                zIndex: 50,
                overflow: 'hidden'
              }}>
                <div style={{
                  padding: '20px',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.15)'
                }}>
                  <div style={{
                    fontWeight: '600',
                    color: 'white',
                    fontSize: '16px',
                    marginBottom: '5px'
                  }}>
                    {session?.user?.email}
                  </div>
                  <div style={{
                    fontSize: '14px',
                    color: 'rgba(255, 255, 255, 0.7)'
                  }}>
                    Free Plan
                  </div>
                </div>
                <div style={{ padding: '10px' }}>
                  {['Profile Settings', 'Account Settings', 'Help & Support'].map((item) => (
                    <button
                      key={item}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '12px 15px',
                        background: 'none',
                        border: 'none',
                        color: 'rgba(255, 255, 255, 0.7)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontSize: '15px',
                        fontWeight: '500'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = 'white'
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgba(255, 255, 255, 0.7)'
                        e.currentTarget.style.backgroundColor = 'transparent'
                      }}
                    >
                      {item}
                    </button>
                  ))}
                  <hr style={{
                    margin: '10px 0',
                    border: 'none',
                    borderTop: '1px solid rgba(255, 255, 255, 0.15)'
                  }} />
                  <button 
                    onClick={handleSignOut}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '12px 15px',
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      fontSize: '15px',
                      fontWeight: '600',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#fca5a5'
                      e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = '#ef4444'
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }}
                  >
                    <LogOut style={{ width: '16px', height: '16px' }} />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
      `}</style>
    </header>
  )
}
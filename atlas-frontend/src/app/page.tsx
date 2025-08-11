"use client"

import { useState } from "react"

export default function Home() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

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
        top: '10%',
        left: '5%',
        width: '200px',
        height: '200px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        top: '60%',
        right: '10%',
        width: '150px',
        height: '150px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '20%',
        width: '120px',
        height: '120px',
        background: 'radial-gradient(circle, rgba(0, 229, 255, 0.05) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'pulse 5s ease-in-out infinite'
      }} />

      {/* Header */}
      <header style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '40px 50px',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            width: '50px',
            height: '50px',
            background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(0, 229, 255, 0.3)',
            animation: 'pulse 3s ease-in-out infinite'
          }}>
            <span style={{ fontSize: '24px' }}>🌍</span>
          </div>
          <h1 style={{
            fontSize: '2.5rem',
            margin: 0,
            background: 'linear-gradient(135deg, #00E5FF, #ffffff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '900',
            letterSpacing: '-0.02em'
          }}>
            Atlas
          </h1>
        </div>
        <nav style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <a 
            href="#features" 
            style={{ 
              color: 'rgba(255, 255, 255, 0.8)', 
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '500',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#00E5FF'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}
          >
            Features
          </a>
          <a 
            href="#" 
            style={{ 
              color: 'rgba(255, 255, 255, 0.8)', 
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: '500',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#00E5FF'}
            onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.8)'}
          >
            About
          </a>
          <a 
            href="/auth/signin" 
            style={{ 
              background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
              color: 'white',
              textDecoration: 'none',
              padding: '12px 30px',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(0, 229, 255, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0px)'
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 229, 255, 0.3)'
            }}
          >
            Sign In ✨
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <main style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 50px',
        textAlign: 'center',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Animated Globe */}
        <div style={{
          position: 'relative',
          marginBottom: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <div style={{
            width: '180px',
            height: '180px',
            background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 80px rgba(0, 229, 255, 0.4)',
            animation: 'pulse 4s ease-in-out infinite',
            position: 'relative'
          }}>
            <span style={{ fontSize: '80px' }}>🌍</span>
            <div style={{
              position: 'absolute',
              top: '-20px',
              left: '-20px',
              right: '-20px',
              bottom: '-20px',
              border: '2px solid rgba(0, 229, 255, 0.3)',
              borderRadius: '50%',
              animation: 'rotate 20s linear infinite'
            }} />
            <div style={{
              position: 'absolute',
              top: '-40px',
              left: '-40px',
              right: '-40px',
              bottom: '-40px',
              border: '1px solid rgba(0, 229, 255, 0.2)',
              borderRadius: '50%',
              animation: 'rotate 30s linear infinite reverse'
            }} />
          </div>
        </div>
        
        {/* Main Heading */}
        <div style={{ marginBottom: '100px' }}>
          <h1 style={{
            fontSize: 'clamp(4rem, 12vw, 12rem)',
            margin: '0 0 40px 0',
            background: 'linear-gradient(135deg, #ffffff, #00E5FF, #ffffff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontWeight: '900',
            letterSpacing: '-0.05em',
            lineHeight: '0.9'
          }}>
            Atlas
          </h1>
          
          <div style={{ marginBottom: '60px' }}>
            <p style={{
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              color: '#00E5FF',
              fontWeight: '700',
              margin: '0 0 30px 0',
              letterSpacing: '-0.02em'
            }}>
              See Everything. Plan Smarter.
            </p>
            <p style={{
              fontSize: 'clamp(1.1rem, 2.5vw, 1.8rem)',
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: '900px',
              margin: '0 auto',
              lineHeight: '1.6',
              fontWeight: '400'
            }}>
              AI-powered personal finance dashboard that securely connects to your bank accounts, 
              intelligently categorizes transactions, and delivers predictive financial insights.
            </p>
          </div>

          {/* CTA Buttons */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '25px',
            alignItems: 'center',
            marginBottom: '80px'
          }}>
            <a 
              href="/auth/signin" 
              style={{
                background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                color: 'white',
                textDecoration: 'none',
                padding: '20px 50px',
                borderRadius: '16px',
                fontSize: '22px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
                boxShadow: '0 8px 30px rgba(0, 229, 255, 0.3)',
                transition: 'all 0.3s ease',
                minWidth: '280px',
                justifyContent: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)'
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0, 229, 255, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0px) scale(1)'
                e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 229, 255, 0.3)'
              }}
            >
              <span style={{ fontSize: '24px' }}>✨</span>
              Get Started Free
              <span style={{ fontSize: '20px' }}>→</span>
            </a>
            <a 
              href="/auth/signin" 
              style={{
                border: '2px solid rgba(0, 229, 255, 0.5)',
                color: '#00E5FF',
                background: 'transparent',
                textDecoration: 'none',
                padding: '18px 50px',
                borderRadius: '16px',
                fontSize: '20px',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                minWidth: '280px',
                textAlign: 'center'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 229, 255, 0.1)'
                e.currentTarget.style.borderColor = '#00E5FF'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent'
                e.currentTarget.style.borderColor = 'rgba(0, 229, 255, 0.5)'
                e.currentTarget.style.transform = 'translateY(0px)'
              }}
            >
              View Demo 🎯
            </a>
          </div>
        </div>

        {/* Feature Cards */}
        <div id="features" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          width: '100%',
          marginBottom: '100px'
        }}>
          {[
            { icon: '🛡️', title: 'Bank-Level Security', desc: 'Connect all your accounts safely with enterprise-grade encryption and security protocols' },
            { icon: '🧠', title: 'AI-Powered Insights', desc: 'Smart categorization, spending predictions, and personalized financial recommendations' },
            { icon: '📊', title: '3D Visualizations', desc: 'Interactive 3D charts, global transaction mapping, and immersive data exploration' }
          ].map((feature, index) => (
            <div
              key={index}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(20px)',
                padding: '50px 40px',
                borderRadius: '24px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                textAlign: 'center',
                transition: 'all 0.3s ease',
                position: 'relative',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: hoveredCard === index ? '0 20px 40px rgba(0, 229, 255, 0.2)' : '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {hoveredCard === index && (
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'conic-gradient(from 0deg, transparent, rgba(0, 229, 255, 0.1), transparent)',
                  animation: 'rotate 10s linear infinite',
                  pointerEvents: 'none'
                }} />
              )}
              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{
                  width: '80px',
                  height: '80px',
                  background: 'linear-gradient(135deg, #00E5FF, #0099CC)',
                  borderRadius: '20px',
                  margin: '0 auto 30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '36px',
                  boxShadow: '0 10px 30px rgba(0, 229, 255, 0.3)'
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '28px',
                  fontWeight: '700',
                  margin: '0 0 20px 0',
                  color: 'white'
                }}>
                  {feature.title}
                </h3>
                <p style={{
                  color: 'rgba(255, 255, 255, 0.8)',
                  fontSize: '18px',
                  lineHeight: '1.6',
                  margin: 0,
                  fontWeight: '400'
                }}>
                  {feature.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        position: 'relative',
        zIndex: 2,
        textAlign: 'center',
        padding: '60px 50px',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <p style={{
          color: 'rgba(255, 255, 255, 0.6)',
          fontSize: '18px',
          fontWeight: '500',
          margin: 0
        }}>
          &copy; 2025 Atlas Finance. Built with AI-powered insights and ❤️
        </p>
      </footer>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

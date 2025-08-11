"use client"

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Box } from '@react-three/drei'
import { useRouter } from 'next/navigation'
import { Eye, ArrowRight } from 'lucide-react'
import * as THREE from 'three'

// Enhanced 3D financial visualization
function Preview3D() {
  const groupRef = useRef<THREE.Group>(null)
  const sphereRef = useRef<THREE.Mesh>(null)
  const orbitRef = useRef<THREE.Group>(null)
  const particlesRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.elapsedTime

    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.3
    }
    
    if (sphereRef.current) {
      sphereRef.current.position.y = Math.sin(time * 1.5) * 0.1
      sphereRef.current.rotation.y = time * 0.8
    }
    
    if (orbitRef.current) {
      orbitRef.current.rotation.y = time * 0.7
      orbitRef.current.rotation.x = Math.sin(time * 0.5) * 0.2
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.z = time * 0.4
      particlesRef.current.children.forEach((child, i) => {
        child.position.y = Math.sin(time * 2 + i) * 0.3
        child.rotation.x = time * (1 + i * 0.1)
      })
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Earth-like sphere */}
      <Sphere ref={sphereRef} args={[0.6, 64, 64]} position={[0, 0, 0]}>
        <meshPhongMaterial 
          color="#00E5FF" 
          transparent 
          opacity={0.8}
          wireframe={false}
          emissive="#001a1a"
        />
      </Sphere>

      {/* Wireframe overlay */}
      <Sphere args={[0.61, 32, 32]} position={[0, 0, 0]}>
        <meshBasicMaterial 
          color="#00E5FF" 
          wireframe 
          transparent 
          opacity={0.3} 
        />
      </Sphere>
      
      {/* Orbiting financial data points */}
      <group ref={orbitRef}>
        {/* Income data point */}
        <Box args={[0.15, 0.15, 0.15]} position={[1.2, 0, 0]}>
          <meshPhongMaterial color="#10B981" transparent opacity={0.9} />
        </Box>
        
        {/* Expense data point */}
        <Box args={[0.12, 0.12, 0.12]} position={[-1.1, 0.3, 0]}>
          <meshPhongMaterial color="#EF4444" transparent opacity={0.9} />
        </Box>
        
        {/* Investment data point */}
        <Box args={[0.1, 0.1, 0.1]} position={[0.8, -0.8, 0.5]}>
          <meshPhongMaterial color="#8B5CF6" transparent opacity={0.9} />
        </Box>
        
        {/* Savings data point */}
        <Box args={[0.13, 0.13, 0.13]} position={[-0.7, -0.5, -0.8]}>
          <meshPhongMaterial color="#F59E0B" transparent opacity={0.9} />
        </Box>
      </group>

      {/* Floating particles */}
      <group ref={particlesRef}>
        {Array.from({ length: 8 }, (_, i) => (
          <Sphere key={i} args={[0.03, 8, 8]} position={[
            Math.cos(i * Math.PI / 4) * 1.8,
            Math.sin(i * Math.PI / 3) * 0.5,
            Math.sin(i * Math.PI / 4) * 1.8
          ]}>
            <meshBasicMaterial 
              color="#00E5FF" 
              transparent 
              opacity={0.6}
            />
          </Sphere>
        ))}
      </group>

      {/* Enhanced lighting */}
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#ffffff" />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#00E5FF" />
      <pointLight position={[0, 10, 0]} intensity={0.2} color="#10B981" />
    </group>
  )
}

interface DashboardPreviewProps {
  className?: string
}

export function Dashboard3DPreview({ className = "" }: DashboardPreviewProps) {
  const router = useRouter()

  const handleViewFullPage = () => {
    router.push('/visualizations')
  }

  return (
    <div style={{
      background: 'rgba(255, 255, 255, 0.08)',
      backdropFilter: 'blur(20px)',
      padding: '30px',
      borderRadius: '24px',
      border: '1px solid rgba(255, 255, 255, 0.15)',
      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
      position: 'relative',
      overflow: 'hidden',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Arial, sans-serif'
    }}>
      {/* Animated background glow */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        left: '-50%',
        width: '200%',
        height: '200%',
        background: 'conic-gradient(from 0deg, transparent, rgba(0, 229, 255, 0.05), transparent)',
        animation: 'rotate 20s linear infinite',
        pointerEvents: 'none'
      }} />
      
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '25px'
        }}>
          <div>
            <h3 style={{
              fontSize: '22px',
              fontWeight: '700',
              margin: '0 0 8px 0',
              color: 'white'
            }}>
              🌍 3D Financial Visualization
            </h3>
            <p style={{
              color: 'rgba(255, 255, 255, 0.7)',
              fontSize: '14px',
              margin: 0,
              fontWeight: '500'
            }}>
              Interactive 3D data exploration
            </p>
          </div>
          <button
            onClick={handleViewFullPage}
            style={{
              padding: '12px',
              background: 'rgba(0, 229, 255, 0.2)',
              border: '1px solid rgba(0, 229, 255, 0.3)',
              borderRadius: '12px',
              color: '#00E5FF',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0, 229, 255, 0.3)'
              e.currentTarget.style.transform = 'scale(1.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(0, 229, 255, 0.2)'
              e.currentTarget.style.transform = 'scale(1)'
            }}
          >
            <Eye style={{ width: '18px', height: '18px' }} />
          </button>
        </div>

        {/* 3D Preview */}
        <div style={{
          height: '240px',
          background: 'rgba(0, 0, 0, 0.3)',
          borderRadius: '16px',
          marginBottom: '25px',
          overflow: 'hidden',
          border: '1px solid rgba(0, 229, 255, 0.2)'
        }}>
          <Canvas
            camera={{ position: [0, 0, 4], fov: 60 }}
            style={{ background: 'transparent' }}
          >
            <Preview3D />
          </Canvas>
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '15px',
          marginBottom: '25px'
        }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            padding: '15px',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#10B981',
              marginBottom: '5px'
            }}>
              $3,500
            </div>
            <div style={{
              fontSize: '12px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: '500'
            }}>
              Monthly Income
            </div>
          </div>
          <div style={{
            background: 'rgba(239, 68, 68, 0.1)',
            padding: '15px',
            borderRadius: '12px',
            border: '1px solid rgba(239, 68, 68, 0.2)'
          }}>
            <div style={{
              fontSize: '20px',
              fontWeight: '700',
              color: '#EF4444',
              marginBottom: '5px'
            }}>
              $1,350
            </div>
            <div style={{
              fontSize: '12px',
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: '500'
            }}>
              Monthly Expenses
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleViewFullPage}
          style={{
            width: '100%',
            background: 'linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(0, 153, 204, 0.2))',
            border: '1px solid rgba(0, 229, 255, 0.3)',
            borderRadius: '16px',
            padding: '16px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginBottom: '20px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 229, 255, 0.3), rgba(0, 153, 204, 0.3))'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 229, 255, 0.2), rgba(0, 153, 204, 0.2))'
            e.currentTarget.style.transform = 'translateY(0px)'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            color: '#00E5FF',
            fontSize: '16px',
            fontWeight: '600'
          }}>
            <span>Explore 3D Visualizations</span>
            <ArrowRight style={{ width: '18px', height: '18px' }} />
          </div>
        </button>

        {/* Enhanced Features List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { color: '#00E5FF', text: 'Interactive 3D globe with transaction mapping' },
            { color: '#10B981', text: 'Floating financial metrics in 3D space' },
            { color: '#8B5CF6', text: 'Real-time animations and particle effects' },
            { color: '#F59E0B', text: 'Multi-dimensional data visualization' }
          ].map((feature, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '14px',
              color: 'rgba(255, 255, 255, 0.8)',
              fontWeight: '500'
            }}>
              <div style={{
                width: '8px',
                height: '8px',
                background: feature.color,
                borderRadius: '50%',
                boxShadow: `0 0 10px ${feature.color}40`
              }} />
              <span>{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
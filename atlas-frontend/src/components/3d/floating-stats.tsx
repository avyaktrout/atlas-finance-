"use client"

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Text, Box, OrbitControls, Sphere, Ring } from '@react-three/drei'
import * as THREE from 'three'

interface StatData {
  label: string
  value: number
  color: string
  position: [number, number, number]
}

interface FloatingStatsProps {
  stats: StatData[]
  className?: string
}

// Animated floating stat box component
function FloatingStatBox({ stat, index }: { stat: StatData; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const textRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    const time = state.clock.elapsedTime
    const floatOffset = Math.sin(time + index * 0.8) * 0.3
    const rotationOffset = Math.sin(time * 0.3 + index) * 0.15
    
    if (meshRef.current) {
      meshRef.current.position.y = stat.position[1] + floatOffset
      meshRef.current.rotation.y = rotationOffset
      meshRef.current.rotation.z = Math.sin(time * 0.2 + index) * 0.05
      
      // Scale effect on hover
      const targetScale = hovered ? 1.1 : 1
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1)
    }
    
    if (textRef.current) {
      textRef.current.position.y = stat.position[1] + floatOffset
    }
    
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.5
      ringRef.current.position.y = stat.position[1] + floatOffset
    }
  })

  const displayValue = stat.label === "Savings Rate" 
    ? `${stat.value.toFixed(1)}%`
    : `$${stat.value.toLocaleString()}`

  return (
    <group>
      {/* Main Stat Sphere */}
      <Sphere 
        ref={meshRef}
        position={stat.position}
        args={[0.8, 16, 16]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <meshPhongMaterial 
          color={stat.color}
          transparent
          opacity={0.8}
          shininess={50}
        />
      </Sphere>

      {/* Ring Effect - Simplified */}
      <Ring
        ref={ringRef}
        position={[stat.position[0], stat.position[1], stat.position[2] - 0.1]}
        args={[0.9, 1.0, 16]}
      >
        <meshBasicMaterial
          color={stat.color}
          transparent
          opacity={0.3}
          side={2}
        />
      </Ring>
      
      {/* Stat Label */}
      <Text
        ref={textRef}
        position={[stat.position[0], stat.position[1] + 0.3, stat.position[2] + 0.1]}
        fontSize={0.1}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {stat.label}
      </Text>

      {/* Stat Value */}
      <Text
        position={[stat.position[0], stat.position[1] - 0.1, stat.position[2] + 0.1]}
        fontSize={0.15}
        color={stat.color}
        anchorX="center"
        anchorY="middle"
        font="bold"
        maxWidth={2}
      >
        {displayValue}
      </Text>
    </group>
  )
}

// Particle system for background effect
function ParticleSystem() {
  const pointsRef = useRef<THREE.Points>(null)

  const particleCount = 100
  const positions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return positions
  }, [])

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#00E5FF"
        transparent
        opacity={0.6}
      />
    </points>
  )
}

// Generate sample financial stats
const generateSampleStats = (): StatData[] => [
  {
    label: "Net Worth",
    value: 16249.75,
    color: "#00E5FF",
    position: [-2, 1, 0]
  },
  {
    label: "Monthly Income", 
    value: 3500.00,
    color: "#10B981",
    position: [2, 0.5, 0]
  },
  {
    label: "Monthly Expenses",
    value: 1350.00,
    color: "#EF4444", 
    position: [0, -0.5, 0]
  },
  {
    label: "Savings Rate",
    value: 61.4, // percentage
    color: "#8B5CF6",
    position: [-2, -1, 0]
  }
]

export function FloatingStats({ stats, className = "" }: FloatingStatsProps) {
  const sampleStats = useMemo(() => 
    stats.length > 0 ? stats : generateSampleStats(),
    [stats]
  )

  return (
    <div className={`relative ${className}`}>
      {/* 3D Canvas */}
      <div className="h-80 bg-gradient-to-br from-black/20 to-transparent rounded-lg overflow-hidden">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          style={{ background: 'transparent' }}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
        >
          {/* Background particles */}
          <ParticleSystem />
          
          {/* Floating stat spheres */}
          {sampleStats.map((stat, index) => (
            <FloatingStatBox key={index} stat={stat} index={index} />
          ))}
          
          {/* Interactive Controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            enableRotate={true}
            zoomSpeed={0.5}
            rotateSpeed={0.3}
            minDistance={5}
            maxDistance={15}
            autoRotate={false}
          />
          
          {/* Enhanced Lighting */}
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#ffffff" />
          <pointLight position={[-10, -10, -10]} intensity={0.6} color="#00E5FF" />
          <pointLight position={[0, 10, 0]} intensity={0.4} color="#8B5CF6" />
          <directionalLight position={[5, 5, 5]} intensity={0.3} />
        </Canvas>
      </div>

      {/* Enhanced Control Overlay */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
        <div className="text-white/90 text-xs">
          <div className="font-semibold mb-1">💫 3D Financial Stats</div>
          <div className="space-y-1">
            <div>🖱️ Click & drag to rotate</div>
            <div>🔍 Scroll to zoom</div>
            <div>✨ Hover over spheres</div>
          </div>
        </div>
      </div>

      {/* Stats Legend */}
      <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg p-3">
        <div className="text-white/90 text-xs">
          <div className="font-semibold mb-2">Financial Metrics</div>
          <div className="space-y-1">
            {sampleStats.map((stat, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: stat.color }}
                />
                <span className="text-white/80">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
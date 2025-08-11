"use client"

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Text, Points, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'

interface Transaction {
  id: string
  amount: number
  lat: number
  lng: number
  category: string
  color: string
}

interface GlobeProps {
  transactions: Transaction[]
  className?: string
}

// Rotating globe component
function Globe({ transactions }: { transactions: Transaction[] }) {
  const globeRef = useRef<THREE.Mesh>(null)
  const pointsRef = useRef<THREE.Points>(null)

  // Create transaction points on the globe
  const transactionPoints = useMemo(() => {
    if (!transactions || transactions.length === 0) {
      return { positions: new Float32Array(0), colors: new Float32Array(0), sizes: new Float32Array(0) }
    }

    const positions = new Float32Array(transactions.length * 3)
    const colors = new Float32Array(transactions.length * 3)
    const sizes = new Float32Array(transactions.length)

    transactions.forEach((transaction, i) => {
      // Convert lat/lng to sphere coordinates
      const phi = (90 - transaction.lat) * (Math.PI / 180)
      const theta = (transaction.lng + 180) * (Math.PI / 180)
      const radius = 2.02 // Slightly above globe surface

      const x = -(radius * Math.sin(phi) * Math.cos(theta))
      const y = radius * Math.cos(phi)
      const z = radius * Math.sin(phi) * Math.sin(theta)

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      // Set color based on transaction type
      const color = new THREE.Color(transaction.color)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b

      // Set size based on transaction amount
      sizes[i] = Math.max(2, Math.min(8, Math.abs(transaction.amount) / 100))
    })

    return { positions, colors, sizes }
  }, [transactions])

  // Animation loop
  useFrame((state, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.1
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.1
    }
  })

  return (
    <group>
      {/* Background Stars */}
      <Stars radius={50} depth={50} count={1000} factor={2} saturation={0} fade />
      
      {/* Main Globe - Wireframe */}
      <Sphere ref={globeRef} args={[2, 32, 32]}>
        <meshBasicMaterial
          color="#00E5FF"
          wireframe
          transparent
          opacity={0.4}
        />
      </Sphere>

      {/* Inner Solid Globe */}
      <Sphere args={[1.95, 32, 32]}>
        <meshPhongMaterial
          color="#0D1B2A"
          transparent
          opacity={0.6}
          shininess={50}
        />
      </Sphere>

      {/* Transaction Points */}
      {transactionPoints.positions.length > 0 && (
        <Points ref={pointsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[transactionPoints.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[transactionPoints.colors, 3]}
            />
            <bufferAttribute
              attach="attributes-size"
              args={[transactionPoints.sizes, 1]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={6}
            sizeAttenuation={true}
            vertexColors
            transparent
            opacity={0.9}
          />
        </Points>
      )}

      {/* Orbit Controls for interactivity */}
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        zoomSpeed={0.6}
        rotateSpeed={0.4}
        minDistance={4}
        maxDistance={12}
        autoRotate={true}
        autoRotateSpeed={0.5}
      />

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00E5FF" />
      <directionalLight position={[0, 0, 5]} intensity={0.5} />
    </group>
  )
}

// Sample transaction data for demo
const generateSampleTransactions = (): Transaction[] => {
  const cities = [
    { name: "New York", lat: 40.7128, lng: -74.0060 },
    { name: "London", lat: 51.5074, lng: -0.1278 },
    { name: "Tokyo", lat: 35.6762, lng: 139.6503 },
    { name: "Sydney", lat: -33.8688, lng: 151.2093 },
    { name: "Paris", lat: 48.8566, lng: 2.3522 },
    { name: "San Francisco", lat: 37.7749, lng: -122.4194 },
    { name: "Dubai", lat: 25.2048, lng: 55.2708 },
    { name: "Singapore", lat: 1.3521, lng: 103.8198 }
  ]

  const categories = [
    { name: "Food & Drink", color: "#FF6B6B" },
    { name: "Shopping", color: "#4ECDC4" },
    { name: "Transportation", color: "#45B7D1" },
    { name: "Entertainment", color: "#96CEB4" },
    { name: "Income", color: "#00E5FF" }
  ]

  return cities.flatMap((city, cityIndex) => 
    Array.from({ length: Math.floor(Math.random() * 3) + 1 }, (_, i) => {
      const category = categories[Math.floor(Math.random() * categories.length)]
      const isIncome = category.name === "Income"
      const amount = isIncome 
        ? Math.random() * 2000 + 500 
        : -(Math.random() * 500 + 10)

      return {
        id: `${cityIndex}-${i}`,
        amount,
        lat: city.lat + (Math.random() - 0.5) * 2, // Add some randomness
        lng: city.lng + (Math.random() - 0.5) * 2,
        category: category.name,
        color: category.color
      }
    })
  )
}

export function FinancialGlobe({ transactions, className = "" }: GlobeProps) {
  const sampleTransactions = useMemo(() => 
    transactions.length > 0 ? transactions : generateSampleTransactions(),
    [transactions]
  )

  const totalTransactions = sampleTransactions.length
  const totalValue = sampleTransactions.reduce((sum, t) => sum + Math.abs(t.amount), 0)

  return (
    <div className={`relative ${className}`}>
      {/* 3D Canvas */}
      <div className="h-96 bg-black/20 rounded-lg overflow-hidden relative">
        <Canvas
          camera={{ position: [0, 0, 8], fov: 60 }}
          style={{ background: 'transparent' }}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
          onCreated={(state) => {
            state.gl.setClearColor(0x000000, 0)
          }}
          fallback={
            <div className="h-96 bg-black/20 rounded-lg flex items-center justify-center">
              <div className="text-center text-white/50">
                <p className="text-sm">WebGL not supported in this browser</p>
                <p className="text-xs mt-2">Please use a modern browser with WebGL support</p>
              </div>
            </div>
          }
        >
          <Globe transactions={sampleTransactions} />
        </Canvas>

        {/* Info Overlay */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 text-white z-10">
          <h4 className="text-lg font-semibold mb-2 text-[#00E5FF]">Global Activity</h4>
          <div className="space-y-1 text-sm">
            <div>Transactions: <span className="font-bold">{totalTransactions}</span></div>
            <div>Total Value: <span className="font-bold">${totalValue.toLocaleString()}</span></div>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 z-10">
          <h5 className="text-sm font-semibold mb-2 text-white/90">Categories</h5>
          <div className="space-y-1">
            {["Food & Drink", "Shopping", "Transportation", "Entertainment", "Income"].map((category) => {
              const colors = {
                "Food & Drink": "#FF6B6B",
                "Shopping": "#4ECDC4", 
                "Transportation": "#45B7D1",
                "Entertainment": "#96CEB4",
                "Income": "#00E5FF"
              }
              return (
                <div key={category} className="flex items-center gap-2 text-xs">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors[category as keyof typeof colors] }}
                  />
                  <span className="text-white/80">{category}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Interactive Controls */}
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3 z-10">
          <div className="text-white/90 text-xs">
            <div className="font-semibold mb-1">Controls</div>
            <div>🖱️ Click & drag to rotate</div>
            <div>🔍 Scroll to zoom</div>
          </div>
        </div>
      </div>
    </div>
  )
}
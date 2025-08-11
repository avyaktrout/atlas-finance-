"use client"

import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Box, Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

interface ChartData {
  month: string
  income: number
  expenses: number
  savings: number
}

interface Interactive3DChartProps {
  data?: ChartData[]
  className?: string
}

// 3D Bar component
function Bar3D({ 
  position, 
  height, 
  color, 
  label, 
  value, 
  index 
}: { 
  position: [number, number, number]
  height: number
  color: string
  label: string
  value: number
  index: number
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime
      const targetScale = hovered ? 1.1 : 1
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, 1, targetScale), 
        0.1
      )
      
      // Gentle breathing animation
      const breathe = 1 + Math.sin(time + index * 0.5) * 0.02
      meshRef.current.scale.y = breathe
    }
  })

  return (
    <group>
      {/* Main Bar */}
      <Box
        ref={meshRef}
        position={[position[0], height / 2, position[2]]}
        args={[0.8, height, 0.8]}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <meshPhongMaterial
          color={color}
          transparent
          opacity={0.8}
          shininess={50}
        />
      </Box>

      {/* Label */}
      <Text
        position={[position[0], -0.5, position[2] + 0.6]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
        rotation={[-Math.PI / 2, 0, 0]}
      >
        {label}
      </Text>

      {/* Value label */}
      <Text
        position={[position[0], height + 0.5, position[2]]}
        fontSize={0.25}
        color={color}
        anchorX="center"
        anchorY="middle"
      >
        ${value.toLocaleString()}
      </Text>
    </group>
  )
}

// Grid floor component - simplified
function GridFloor() {
  return (
    <group>
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial
          color="#00E5FF"
          transparent
          opacity={0.05}
          wireframe
        />
      </mesh>
    </group>
  )
}

// Sample data generator
const generateSampleData = (): ChartData[] => [
  { month: 'Jan', income: 3200, expenses: 1200, savings: 2000 },
  { month: 'Feb', income: 3400, expenses: 1350, savings: 2050 },
  { month: 'Mar', income: 3100, expenses: 1180, savings: 1920 },
  { month: 'Apr', income: 3600, expenses: 1420, savings: 2180 },
  { month: 'May', income: 3500, expenses: 1300, savings: 2200 },
  { month: 'Jun', income: 3800, expenses: 1450, savings: 2350 }
]

export function Interactive3DChart({ data, className = "" }: Interactive3DChartProps) {
  const sampleData = useMemo(() => 
    data && data.length > 0 ? data : generateSampleData(),
    [data]
  )

  const maxValue = useMemo(() => 
    Math.max(...sampleData.flatMap(d => [d.income, d.expenses, d.savings])),
    [sampleData]
  )

  return (
    <div className={`relative ${className}`}>
      {/* 3D Canvas */}
      <div className="h-96 bg-black/20 rounded-lg overflow-hidden">
        <Canvas
          camera={{ position: [8, 6, 8], fov: 60 }}
          style={{ background: 'transparent' }}
          gl={{ 
            antialias: true,
            alpha: true,
            powerPreference: "high-performance"
          }}
        >
          {/* Grid floor */}
          <GridFloor />

          {/* Chart bars */}
          {sampleData.map((item, index) => {
            const xPos = (index - sampleData.length / 2) * 2
            const incomeHeight = (item.income / maxValue) * 4
            const expenseHeight = (item.expenses / maxValue) * 4
            const savingsHeight = (item.savings / maxValue) * 4

            return (
              <group key={item.month}>
                {/* Income bar */}
                <Bar3D
                  position={[xPos - 0.6, 0, 0]}
                  height={incomeHeight}
                  color="#10B981"
                  label="Income"
                  value={item.income}
                  index={index * 3}
                />
                
                {/* Expenses bar */}
                <Bar3D
                  position={[xPos, 0, 0]}
                  height={expenseHeight}
                  color="#EF4444"
                  label="Expenses"
                  value={item.expenses}
                  index={index * 3 + 1}
                />
                
                {/* Savings bar */}
                <Bar3D
                  position={[xPos + 0.6, 0, 0]}
                  height={savingsHeight}
                  color="#8B5CF6"
                  label="Savings"
                  value={item.savings}
                  index={index * 3 + 2}
                />

                {/* Month label */}
                <Text
                  position={[xPos, -1, 1.5]}
                  fontSize={0.4}
                  color="#00E5FF"
                  anchorX="center"
                  anchorY="middle"
                  font="bold"
                >
                  {item.month}
                </Text>
              </group>
            )
          })}

          {/* Interactive controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            zoomSpeed={0.6}
            rotateSpeed={0.5}
            minDistance={6}
            maxDistance={20}
            maxPolarAngle={Math.PI / 2.2}
            autoRotate={false}
          />

          {/* Enhanced lighting */}
          <ambientLight intensity={0.4} />
          <pointLight position={[10, 10, 10]} intensity={1} color="#ffffff" />
          <pointLight position={[-10, 10, -10]} intensity={0.6} color="#00E5FF" />
          <directionalLight position={[5, 10, 5]} intensity={0.8} />
          <hemisphereLight args={["#ffffff", "#080820", 0.3]} />
        </Canvas>
      </div>

      {/* Control Panel */}
      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 z-10">
        <h4 className="text-sm font-semibold mb-2 text-[#00E5FF]">📊 3D Financial Chart</h4>
        <div className="space-y-1 text-xs text-white/80">
          <div>🖱️ Click & drag to rotate</div>
          <div>🔍 Scroll to zoom</div>
          <div>✨ Hover over bars for details</div>
          <div>📱 Pan with right-click + drag</div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-4 z-10">
        <h5 className="text-sm font-semibold mb-2 text-white/90">Legend</h5>
        <div className="space-y-2">
          {[
            { color: "#10B981", label: "Income" },
            { color: "#EF4444", label: "Expenses" },
            { color: "#8B5CF6", label: "Savings" }
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-xs">
              <div 
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-white/80">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Summary */}
      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-lg p-3 z-10">
        <div className="text-white/90 text-xs">
          <div className="font-semibold mb-2">Monthly Averages</div>
          <div className="space-y-1">
            <div className="flex justify-between gap-3">
              <span>Income:</span>
              <span className="text-green-400 font-bold">
                ${Math.round(sampleData.reduce((sum, d) => sum + d.income, 0) / sampleData.length).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span>Expenses:</span>
              <span className="text-red-400 font-bold">
                ${Math.round(sampleData.reduce((sum, d) => sum + d.expenses, 0) / sampleData.length).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between gap-3">
              <span>Savings:</span>
              <span className="text-purple-400 font-bold">
                ${Math.round(sampleData.reduce((sum, d) => sum + d.savings, 0) / sampleData.length).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
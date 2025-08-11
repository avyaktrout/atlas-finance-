"use client"

import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Box } from '@react-three/drei'
import * as THREE from 'three'

function RotatingBox() {
  const boxRef = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (boxRef.current) {
      boxRef.current.rotation.x += delta * 0.5
      boxRef.current.rotation.y += delta * 0.3
    }
  })

  return (
    <Box ref={boxRef} args={[2, 2, 2]}>
      <meshPhongMaterial color="#00E5FF" />
    </Box>
  )
}

export function SimpleTest() {
  return (
    <div className="h-96 bg-black/20 rounded-lg overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ background: 'transparent' }}
        fallback={
          <div className="h-96 bg-black/20 rounded-lg flex items-center justify-center">
            <div className="text-center text-white/50">
              <p className="text-sm">WebGL not supported</p>
            </div>
          </div>
        }
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <RotatingBox />
      </Canvas>
    </div>
  )
}
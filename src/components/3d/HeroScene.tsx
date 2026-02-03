'use client'

import React, { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const FloatingAtom = () => {
  const ref = useRef<THREE.Group>(null)
  const time = useRef(0)

  useFrame(() => {
    if (ref.current) {
      time.current += 0.005
      ref.current.rotation.x = Math.sin(time.current) * 0.3
      ref.current.rotation.y += 0.005
      ref.current.rotation.z = Math.cos(time.current) * 0.3
    }
  })

  return (
    <group ref={ref}>
      {/* Nucleus */}
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial emissive="#ff006e" emissiveIntensity={0.8} />
      </mesh>

      {/* Electron orbits */}
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <mesh
            rotation={[Math.PI / 3 + i, 0, 0]}
            position={[0, 0, 0]}
          >
            <torusGeometry args={[2 + i * 0.5, 0.08, 16, 100]} />
            <meshStandardMaterial emissive="#00d4ff" emissiveIntensity={0.6} />
          </mesh>

          {/* Electrons */}
          <mesh position={[
            (2 + i * 0.5) * Math.cos(time.current + i),
            (2 + i * 0.5) * Math.sin(time.current + i),
            0
          ]}>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial emissive="#00d4ff" emissiveIntensity={1} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  )
}

const ParticleField = () => {
  const ref = useRef<THREE.Points>(null)

  useEffect(() => {
    if (!ref.current) return

    const particleCount = 1000
    const positions = new Float32Array(particleCount * 3)

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }

    ref.current.geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  }, [])

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x += 0.0001
      ref.current.rotation.y += 0.0002
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry />
      <pointsMaterial size={0.1} color="#00d4ff" sizeAttenuation />
    </points>
  )
}

export const HeroScene = () => {
  return (
    <Canvas className="w-full h-full">
      <PerspectiveCamera position={[0, 0, 8]} makeDefault />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00d4ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff006e" />
      
      <FloatingAtom />
      <ParticleField />
    </Canvas>
  )
}

'use client'

import React from 'react'
import { Canvas } from '@react-three/fiber'
import { PerspectiveCamera, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

const ElectricFieldVisualization = () => {
  return (
    <mesh>
      <boxGeometry args={[10, 10, 10]} />
      <meshStandardMaterial transparent opacity={0.1} color="#00d4ff" wireframe />
    </mesh>
  )
}

export const PhysicsLab = () => {
  return (
    <Canvas className="w-full h-screen">
      <PerspectiveCamera position={[0, 0, 15]} makeDefault />
      <OrbitControls />
      
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      <ElectricFieldVisualization />
    </Canvas>
  )
}

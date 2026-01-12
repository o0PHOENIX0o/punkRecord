"use client"

import { useRef, useMemo, useState, useEffect } from "react"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { Html, Sphere, PerspectiveCamera } from "@react-three/drei"
import * as THREE from "three"
import { Topic } from "@/lib/knowledgebase"

interface PunkRecordsGlobeProps {
  topics: Topic[]
  onSelectTopic: (topic: Topic) => void
}

// Static cloud component
function Cloud({ position, scale = 1, rotation = 0, opacity = 0.5 }: { position: [number, number, number]; scale?: number; rotation?: number; opacity?: number }) {
  const texture = useLoader(THREE.TextureLoader, "/clouds.png")
  return (
    <mesh position={position} rotation={[0, 0, rotation]}>
      <planeGeometry args={[8 * scale, 4 * scale]} />
      <meshStandardMaterial 
        map={texture} 
        transparent 
        opacity={opacity} 
        depthWrite={false} 
        blending={THREE.NormalBlending}
      />
    </mesh>
  )
}

// Clouds container - rendered directly in the scene, unaffected by globe rotation
function Clouds() {
  return (
    <group position={[0, -0.5, 0]}> {/* Adjust base height for all clouds */}
      {/* Front Cloud - closer to the globe base */}
      <Cloud position={[0, -2.4, 4]} scale={1.2} opacity={0.6} />
      {/* Back Clouds */}
      <Cloud position={[-4, -2.8, -3]} scale={1.5} rotation={0.1} opacity={0.4} />
      <Cloud position={[4, -2.6, -2]} scale={1.3} rotation={-0.1} opacity={0.4} />
      {/* Side Clouds */}
      <Cloud position={[-5, -3.1, 2]} scale={1.1} opacity={0.5} />
      <Cloud position={[5, -3.0, 3]} scale={1.2} opacity={0.5} />
      {/* Central Base Cloud directly under the globe */}
      <Cloud position={[0, -3.2, 0]} scale={2} opacity={0.3} />
    </group>
  )
}

function GlobeGroup({ topics, onSelectTopic, rotationX, rotationY }: PunkRecordsGlobeProps & { rotationX: number; rotationY: number }) {
  const texture = useLoader(THREE.TextureLoader, "/punk-records-dome.png")
  const groupRef = useRef<THREE.Group>(null)

  // Spherical distribution of topic labels
  const labels = useMemo(() => {
    const l = topics.length
    return topics.map((topic, i) => {
      const phi = Math.acos(-1 + (2 * i) / l)
      const theta = Math.sqrt(l * Math.PI) * phi
      const radius = 3.8
      return {
        ...topic,
        pos: new THREE.Vector3(
          radius * Math.cos(theta) * Math.sin(phi),
          radius * Math.sin(theta) * Math.sin(phi),
          radius * Math.cos(phi)
        )
      }
    })
  }, [topics])

  useFrame((state) => {
    if (groupRef.current) {
      // Apply the interactive rotation plus a slow auto-orbit
      groupRef.current.rotation.y = rotationY + state.clock.elapsedTime * 0.1
      groupRef.current.rotation.x = rotationX + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      
      // Floating motion
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Dome */}
      <Sphere args={[2.5, 64, 64]}>
        <meshStandardMaterial
          map={texture}
          emissive={new THREE.Color("#0ea5e9")}
          emissiveIntensity={0.2}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>

      {/* Atmosphere / Glow */}
      <Sphere args={[2.6, 64, 64]}>
        <meshStandardMaterial
          color="#0ea5e9"
          transparent
          opacity={0.15}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Orbiting Topic Labels */}
      {labels.map((topic) => (
        <Html
          key={topic.id}
          position={topic.pos}
          center
          distanceFactor={10}
          zIndexRange={[100, 0]}
          className="pointer-events-auto"
        >
          <button
            onClick={() => onSelectTopic(topic)}
            className="px-3 py-1.5 rounded-lg border border-primary/30 bg-card/60 backdrop-blur-md text-[#0ea5e9] text-[10px] sm:text-xs font-black tracking-widest uppercase hover:scale-110 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 shadow-[0_0_15px_rgba(14,165,233,0.3)] whitespace-nowrap cursor-pointer"
          >
            {topic.title}
          </button>
        </Html>
      ))}
    </group>
  )
}

export function PunkRecordsGlobe(props: PunkRecordsGlobeProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const isDragging = useRef(false)
  const previousMousePosition = useRef({ x: 0, y: 0 })

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true
    previousMousePosition.current = { x: e.clientX, y: e.clientY }
  }

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return

    const deltaX = e.clientX - previousMousePosition.current.x
    const deltaY = e.clientY - previousMousePosition.current.y

    setRotation((prev) => ({
      x: prev.x + deltaY * 0.01,
      y: prev.y + deltaX * 0.01
    }))

    previousMousePosition.current = { x: e.clientX, y: e.clientY }
  }

  useEffect(() => {
    const handlePointerUp = () => {
      isDragging.current = false
    }
    window.addEventListener("pointerup", handlePointerUp)
    return () => window.removeEventListener("pointerup", handlePointerUp)
  }, [])

  return (
    <div 
      className="relative w-full h-[600px] cursor-grab active:cursor-grabbing touch-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={45} />

        {/* Lights */}
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#0ea5e9" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#f472b6" />

        {/* Static Clouds - Camera is fixed, and these are NOT in the rotating group */}
        <Clouds />

        {/* Globe group - Only this part rotates */}
        <GlobeGroup {...props} rotationX={rotation.x} rotationY={rotation.y} />
      </Canvas>

      {/* Overlay Text */}
      <div className="absolute inset-x-0 bottom-20 flex flex-col items-center pointer-events-none p-10">
        <div className="text-center">
          <h2 className="text-4xl font-black tracking-[0.3em] text-foreground mb-2 uppercase drop-shadow-[0_0_20px_rgba(var(--primary),0.5)]">
            Punk Records
          </h2>
          <div className="h-1 w-24 bg-primary mx-auto rounded-full ring-4 ring-primary/20" />
        </div>
      </div>
    </div>
  )
}

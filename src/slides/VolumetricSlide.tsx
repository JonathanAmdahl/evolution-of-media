import { useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

function PointCloudMorph() {
  const pointsRef = useRef<THREE.Points>(null)
  const morphProgress = useRef(0)

  const { flatPositions, cloudPositions, colors } = useMemo(() => {
    const count = 8000
    const flat = new Float32Array(count * 3)
    const cloud = new Float32Array(count * 3)
    const cols = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      // Flat (2D photo layout)
      flat[i3] = (Math.random() - 0.5) * 3
      flat[i3 + 1] = (Math.random() - 0.5) * 2
      flat[i3 + 2] = 0

      // 3D point cloud (humanoid shape — head, torso, arms, legs)
      const part = Math.random()
      let px: number, py: number, pz: number
      if (part < 0.15) {
        // Head (sphere at top)
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const r = 0.25 + Math.random() * 0.05
        px = r * Math.sin(phi) * Math.cos(theta)
        py = 1.1 + r * Math.cos(phi)
        pz = r * Math.sin(phi) * Math.sin(theta)
      } else if (part < 0.45) {
        // Torso (cylinder)
        const angle = Math.random() * Math.PI * 2
        const r = 0.25 + Math.random() * 0.15
        px = r * Math.cos(angle)
        py = 0.2 + Math.random() * 0.8
        pz = r * Math.sin(angle) * 0.6
      } else if (part < 0.65) {
        // Arms
        const side = Math.random() > 0.5 ? 1 : -1
        const t = Math.random()
        px = side * (0.35 + t * 0.5) + (Math.random() - 0.5) * 0.1
        py = 0.7 - t * 0.4 + (Math.random() - 0.5) * 0.1
        pz = (Math.random() - 0.5) * 0.15
      } else {
        // Legs
        const side = Math.random() > 0.5 ? 0.15 : -0.15
        const t = Math.random()
        px = side + (Math.random() - 0.5) * 0.12
        py = -t * 0.9 + 0.15 + (Math.random() - 0.5) * 0.08
        pz = (Math.random() - 0.5) * 0.15
      }
      cloud[i3] = px
      cloud[i3 + 1] = py
      cloud[i3 + 2] = pz

      // Colors: skin-tone to cyan spectrum
      const t = Math.random()
      cols[i3] = 0.0 + t * 0.2
      cols[i3 + 1] = 0.6 + t * 0.3
      cols[i3 + 2] = 0.8 + t * 0.2
    }

    return { flatPositions: flat, cloudPositions: cloud, colors: cols }
  }, [])

  useEffect(() => {
    // Morph from flat to 3D — starts quickly
    const tween = gsap.to(morphProgress, {
      current: 1,
      duration: 3,
      delay: 0.5,
      ease: 'power2.inOut',
    })
    return () => { tween.kill() }
  }, [])

  useFrame((state) => {
    if (!pointsRef.current) return
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array
    const t = morphProgress.current

    for (let i = 0; i < positions.length; i++) {
      positions[i] = flatPositions[i] * (1 - t) + cloudPositions[i] * t
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.2
  })

  useEffect(() => {
    return () => {
      if (pointsRef.current) {
        pointsRef.current.geometry.dispose()
        ;(pointsRef.current.material as THREE.PointsMaterial).dispose()
      }
    }
  }, [])

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[new Float32Array(flatPositions), 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.015} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  )
}

export default function VolumetricSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
  }, [])

  return (
    <div ref={containerRef} className="relative" style={{ background: '#000810', width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 3], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <PointCloudMorph />
      </Canvas>

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             backgroundImage: 'repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,212,255,0.02) 3px, rgba(0,212,255,0.02) 4px)',
           }} />

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-cyan-200/50 tracking-wider mb-3"
            style={{ fontFamily: 'Georgia, serif' }}>
          Volumetric Capture
        </h2>
        <p className="text-cyan-300/30 tracking-[0.5em] text-sm uppercase">2023+</p>
        <p className="text-cyan-200/20 mt-3 text-xs tracking-widest">From flat pixels to living dimensions</p>
      </div>
    </div>
  )
}

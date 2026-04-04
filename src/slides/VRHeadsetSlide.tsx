import { useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { SlideProps } from '@/types/slide'

function PanoramaSphere() {
  const meshRef = useRef<THREE.Mesh>(null)
  const { mouse } = useThree()

  // Generate procedural environment texture
  const texture = useRef<THREE.CanvasTexture | null>(null)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 512
    const ctx = canvas.getContext('2d')!

    // Gradient sky
    const skyGrad = ctx.createLinearGradient(0, 0, 0, 256)
    skyGrad.addColorStop(0, '#0a001a')
    skyGrad.addColorStop(0.3, '#1a0a3a')
    skyGrad.addColorStop(0.6, '#2a1a5a')
    skyGrad.addColorStop(1, '#4a2a8a')
    ctx.fillStyle = skyGrad
    ctx.fillRect(0, 0, 1024, 256)

    // Stars
    for (let i = 0; i < 200; i++) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 + Math.random() * 0.7})`
      ctx.fillRect(Math.random() * 1024, Math.random() * 200, 1 + Math.random(), 1 + Math.random())
    }

    // Ground
    const groundGrad = ctx.createLinearGradient(0, 256, 0, 512)
    groundGrad.addColorStop(0, '#1a3a1a')
    groundGrad.addColorStop(1, '#0a1a0a')
    ctx.fillStyle = groundGrad
    ctx.fillRect(0, 256, 1024, 256)

    // Mountains silhouette
    ctx.fillStyle = '#0d1d0d'
    ctx.beginPath()
    ctx.moveTo(0, 280)
    for (let x = 0; x <= 1024; x += 20) {
      ctx.lineTo(x, 260 + Math.sin(x * 0.01) * 30 + Math.sin(x * 0.03) * 15)
    }
    ctx.lineTo(1024, 300)
    ctx.lineTo(0, 300)
    ctx.fill()

    texture.current = new THREE.CanvasTexture(canvas)
    texture.current.mapping = THREE.EquirectangularReflectionMapping
    if (meshRef.current) {
      (meshRef.current.material as THREE.MeshBasicMaterial).map = texture.current
      ;(meshRef.current.material as THREE.MeshBasicMaterial).needsUpdate = true
    }

    return () => {
      if (texture.current) {
        texture.current.dispose()
        texture.current = null
      }
      if (meshRef.current) {
        meshRef.current.geometry.dispose()
        ;(meshRef.current.material as THREE.MeshBasicMaterial).dispose()
      }
    }
  }, [])

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y = -mouse.x * 0.8
      meshRef.current.rotation.x = mouse.y * 0.3
    }
  })

  return (
    <mesh ref={meshRef} scale={[-1, 1, 1]}>
      <sphereGeometry args={[5, 64, 32]} />
      <meshBasicMaterial side={THREE.BackSide} />
    </mesh>
  )
}

export default function VRHeadsetSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
  }, [])

  return (
    <div ref={containerRef} className="relative" style={{ background: '#0a0014', width: '100vw', height: '100vh' }}>
      {/* VR viewport with fisheye border */}
      <div className="absolute inset-8 rounded-[40%] overflow-hidden border border-purple-500/20"
           style={{ boxShadow: '0 0 60px rgba(139,92,246,0.1), inset 0 0 60px rgba(0,0,0,0.5)' }}>
        <Canvas camera={{ fov: 90, position: [0, 0, 0.01] }}>
          <PanoramaSphere />
        </Canvas>
      </div>

      {/* Binocular vignette overlay */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             background: 'radial-gradient(ellipse at 35% 50%, transparent 20%, rgba(0,0,0,0.9) 55%), radial-gradient(ellipse at 65% 50%, transparent 20%, rgba(0,0,0,0.9) 55%)',
           }} />

      {/* Headset frame edges */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             boxShadow: 'inset 0 0 100px 40px rgba(0,0,0,0.95)',
           }} />

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-purple-200/50 tracking-wider mb-3"
            style={{ fontFamily: 'Georgia, serif' }}>
          Virtual Reality
        </h2>
        <p className="text-purple-300/30 tracking-[0.5em] text-sm uppercase">2016+</p>
        <p className="text-purple-200/20 mt-3 text-xs tracking-widest">Move your mouse to look around</p>
      </div>
    </div>
  )
}

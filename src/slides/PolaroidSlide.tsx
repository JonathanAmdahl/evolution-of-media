import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

interface PolaroidPhoto {
  id: number
  x: number
  y: number
  rotation: number
  hue: number
  sat: number
  light: number
  developed: boolean
}

// Pre-scattered photos that appear on load
const INITIAL_PHOTOS: PolaroidPhoto[] = [
  { id: -6, x: 80, y: 120, rotation: -12, hue: 180, sat: 45, light: 50, developed: true },
  { id: -5, x: 350, y: 80, rotation: 8, hue: 25, sat: 55, light: 45, developed: true },
  { id: -4, x: 600, y: 200, rotation: -5, hue: 120, sat: 40, light: 40, developed: true },
  { id: -3, x: 200, y: 350, rotation: 15, hue: 280, sat: 35, light: 48, developed: true },
  { id: -2, x: 900, y: 100, rotation: -8, hue: 45, sat: 50, light: 52, developed: true },
  { id: -1, x: 700, y: 380, rotation: 3, hue: 340, sat: 42, light: 44, developed: true },
]

export default function PolaroidSlide(_props: SlideProps) {
  const [photos, setPhotos] = useState<PolaroidPhoto[]>(INITIAL_PHOTOS)
  const flashRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Stagger-animate the initial photos on mount
  }, [])

  const takePhoto = (e: React.MouseEvent) => {
    e.stopPropagation()

    // Flash
    if (flashRef.current) {
      gsap.fromTo(flashRef.current,
        { opacity: 0.95 },
        { opacity: 0, duration: 0.35, ease: 'power2.out' }
      )
    }

    const newPhoto: PolaroidPhoto = {
      id: counterRef.current++,
      x: e.clientX - 75,
      y: e.clientY - 90,
      rotation: (Math.random() - 0.5) * 24,
      hue: Math.random() * 360,
      sat: 30 + Math.random() * 30,
      light: 35 + Math.random() * 25,
      developed: false,
    }
    setPhotos(prev => [...prev.slice(-10), newPhoto])
  }

  return (
    <div ref={containerRef}
      className="relative w-screen h-screen overflow-hidden cursor-crosshair"
      style={{ background: '#f5f0e8' }}
      onClick={takePhoto}
    >
      {/* Subtle paper texture */}
      <div className="absolute inset-0 pointer-events-none opacity-30"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='8' height='8' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='1' height='1' x='3' y='5' fill='%23ccc' opacity='0.3'/%3E%3Crect width='1' height='1' x='7' y='1' fill='%23bbb' opacity='0.2'/%3E%3C/svg%3E")`,
           }} />

      {/* Scattered photos */}
      <AnimatePresence>
        {photos.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={photo.developed
              ? { opacity: 0, scale: 0.9, y: 10 }
              : { y: -30, opacity: 0, scale: 0.7 }
            }
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{
              duration: photo.developed ? 0.6 : 0.5,
              delay: photo.developed ? i * 0.15 : 0,
              ease: 'backOut',
            }}
            drag
            dragMomentum={false}
            className="absolute cursor-grab active:cursor-grabbing"
            style={{
              left: photo.x,
              top: photo.y,
              rotate: photo.rotation,
              zIndex: photo.id + 100,
            }}
          >
            {/* Polaroid card */}
            <div className="bg-white p-2 pb-10 shadow-lg"
                 style={{
                   width: 150,
                   boxShadow: '0 4px 20px rgba(0,0,0,0.15), 0 1px 4px rgba(0,0,0,0.1)',
                 }}>
              {/* Photo area */}
              <motion.div
                className="w-full aspect-square"
                initial={photo.developed
                  ? { filter: 'brightness(1) contrast(1)' }
                  : { filter: 'brightness(3) contrast(0) saturate(0)' }
                }
                animate={{ filter: 'brightness(1) contrast(1) saturate(1)' }}
                transition={{ duration: photo.developed ? 0 : 3.5, ease: 'easeOut', delay: photo.developed ? 0 : 0.8 }}
                style={{
                  background: `linear-gradient(${photo.hue}deg,
                    hsl(${photo.hue}, ${photo.sat}%, ${photo.light}%) 0%,
                    hsl(${photo.hue + 30}, ${photo.sat + 10}%, ${photo.light + 8}%) 40%,
                    hsl(${photo.hue + 60}, ${photo.sat - 5}%, ${photo.light - 5}%) 100%)`,
                }}
              />
              {/* Handwritten-style label area */}
              <div className="absolute bottom-2.5 left-0 right-0 text-center">
                <span className="text-gray-400/40 text-[9px] italic font-serif">instant</span>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Camera flash overlay */}
      <div ref={flashRef} className="absolute inset-0 bg-white pointer-events-none z-50" style={{ opacity: 0 }} />

      {/* Viewfinder crosshair hint */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 opacity-10">
        <div className="w-20 h-20 border border-green-800/30 rounded-full flex items-center justify-center">
          <div className="w-0.5 h-6 bg-green-800/30" />
          <div className="w-6 h-0.5 bg-green-800/30 absolute" />
        </div>
      </div>

      {/* Title */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none">
        <h2 className="text-5xl md:text-7xl font-light text-green-900/50 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Polaroid
        </h2>
        <p className="text-green-800/30 tracking-[0.5em] text-sm uppercase">1948</p>
        <p className="text-green-900/20 mt-4 text-xs tracking-widest">Click anywhere to capture</p>
      </div>
    </div>
  )
}

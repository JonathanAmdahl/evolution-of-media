import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { SlideProps } from '@/types/slide'

// Procedural "photo" scenes — each has a mini landscape/subject
const PHOTOS = Array.from({ length: 24 }, (_, i) => {
  const type = i % 6
  const hue1 = (i * 37 + 10) % 360
  const hue2 = (hue1 + 40) % 360
  // Simulate different photo subjects with distinct gradient compositions
  const scenes: Record<number, { bg: string; overlay?: string }> = {
    0: { // Sunset landscape
      bg: `linear-gradient(180deg, hsl(${hue1}, 60%, 55%) 0%, hsl(${hue1 + 20}, 70%, 45%) 40%, hsl(${hue1 + 40}, 30%, 20%) 70%, hsl(${hue1 + 50}, 25%, 12%) 100%)`,
      overlay: `radial-gradient(circle at 70% 35%, hsla(${hue1 + 10}, 80%, 70%, 0.5) 0%, transparent 30%)`,
    },
    1: { // Portrait (dark bg, bright center)
      bg: `radial-gradient(ellipse at 50% 40%, hsl(${hue1}, 25%, 50%) 0%, hsl(${hue1}, 15%, 20%) 60%, hsl(${hue1}, 10%, 8%) 100%)`,
    },
    2: { // Nature macro
      bg: `linear-gradient(${45 + i * 10}deg, hsl(${120 + i * 5}, 50%, 30%) 0%, hsl(${130 + i * 8}, 60%, 40%) 50%, hsl(${110 + i * 3}, 40%, 25%) 100%)`,
      overlay: `radial-gradient(circle at ${30 + i * 5}% ${40 + i * 3}%, hsla(${120 + i * 5}, 50%, 60%, 0.4) 0%, transparent 25%)`,
    },
    3: { // City/architecture
      bg: `linear-gradient(180deg, hsl(${200 + i * 3}, 30%, 50%) 0%, hsl(${210 + i * 3}, 20%, 35%) 50%, hsl(${220 + i * 2}, 15%, 18%) 100%)`,
    },
    4: { // Ocean/water
      bg: `linear-gradient(170deg, hsl(${195 + i * 2}, 55%, 55%) 0%, hsl(${200 + i * 3}, 65%, 45%) 40%, hsl(${210 + i * 2}, 50%, 30%) 100%)`,
      overlay: `linear-gradient(180deg, transparent 60%, hsla(${195 + i * 2}, 30%, 80%, 0.2) 80%, hsla(${195 + i * 2}, 20%, 90%, 0.3) 100%)`,
    },
    5: { // Abstract/color
      bg: `linear-gradient(${hue1}deg, hsl(${hue1}, 50%, 45%) 0%, hsl(${hue2}, 60%, 55%) 50%, hsl(${(hue2 + 40) % 360}, 45%, 35%) 100%)`,
    },
  }
  const scene = scenes[type]!
  return {
    id: i,
    ...scene,
    span: i % 7 === 0 || i % 11 === 0 ? 2 : 1,
    tall: i % 9 === 0 ? 2 : 1,
    mp: ['0.3', '1.2', '3.2', '5', '8', '12', '16', '24', '48'][Math.min(i % 9, 8)],
  }
})

export default function DigitalPhotographySlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#0d1117' }}>

      {/* Photo grid — masonry-like */}
      <div className="absolute inset-6 md:inset-10 grid gap-1.5 overflow-hidden"
           style={{
             gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
             gridAutoRows: '100px',
           }}>
        {PHOTOS.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.4,
              delay: i * 0.06,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="rounded-sm overflow-hidden cursor-pointer relative group"
            style={{
              gridColumn: photo.span === 2 ? 'span 2' : 'span 1',
              gridRow: photo.tall === 2 ? 'span 2' : 'span 1',
            }}
          >
            {/* Photo content */}
            <div className="absolute inset-0 transition-transform duration-300 group-hover:scale-105"
                 style={{ background: photo.bg }}>
              {/* Scene overlay (sun, reflections, etc.) */}
              {photo.overlay && (
                <div className="absolute inset-0" style={{ background: photo.overlay }} />
              )}

              {/* Subtle film grain */}
              <div className="absolute inset-0 opacity-10"
                   style={{ mixBlendMode: 'overlay', background: 'url("data:image/svg+xml,%3Csvg width=\'4\' height=\'4\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect width=\'1\' height=\'1\' fill=\'%23fff\' opacity=\'0.15\'/%3E%3C/svg%3E")' }} />
            </div>

            {/* MP label */}
            <div className="absolute bottom-1 left-1.5 text-white/25 text-[9px] font-mono z-10">
              {photo.mp}MP
            </div>
          </motion.div>
        ))}
      </div>

      {/* Infinite counter animation */}
      <div className="absolute top-6 right-8 text-blue-300/15 font-mono text-sm">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          captures: ∞
        </motion.span>
      </div>

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-blue-200/60 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Digital Photography
        </h2>
        <p className="text-blue-300/30 tracking-[0.5em] text-sm uppercase">1975+</p>
        <p className="text-blue-200/20 mt-3 text-xs tracking-widest">Infinite captures, instant results</p>
      </div>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

const RESOLUTIONS = [
  { label: '480p', scale: 0.3, pixelSize: 8 },
  { label: '720p', scale: 0.5, pixelSize: 4 },
  { label: '1080p', scale: 0.7, pixelSize: 2 },
  { label: '4K', scale: 0.9, pixelSize: 1 },
  { label: '8K', scale: 1.0, pixelSize: 0 },
]

export default function FlatScreenSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const [resIndex, setResIndex] = useState(0)

  useEffect(() => {
    const tl = gsap.timeline()

    RESOLUTIONS.forEach((_, i) => {
      tl.call(() => setResIndex(i), [], i === 0 ? '+=0.5' : '+=1.5')
      tl.to(imageRef.current, {
        scale: 1 + i * 0.35,
        duration: 1.5,
        ease: 'power2.inOut',
      }, '<')
    })

    return () => { tl.kill() }
  }, [])

  const currentRes = RESOLUTIONS[resIndex]

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#050505' }}>

      {/* TV/Monitor bezel */}
      <div className="relative rounded-lg overflow-hidden"
           style={{
             width: '72vmin', height: '47vmin',
             boxShadow: '0 0 60px rgba(0,0,0,0.8), 0 0 1px rgba(255,255,255,0.05)',
             border: '2px solid #1a1a1a',
           }}>
        <div ref={imageRef} className="w-full h-full" style={{ transformOrigin: 'center' }}>
          {/* Vivid macro nature scene — butterfly wing close-up */}
          <div className="w-full h-full relative"
               style={{
                 background: 'radial-gradient(ellipse at 45% 40%, #3a7a32 0%, #2a5a22 25%, #1a4a14 45%, #0d2a08 100%)',
               }}>

            {/* Leaf veins pattern */}
            <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
              <line x1="5" y1="80" x2="50" y2="20" stroke="#4a8a40" strokeWidth="0.8" />
              <line x1="20" y1="70" x2="50" y2="20" stroke="#4a8a40" strokeWidth="0.5" />
              <line x1="50" y1="20" x2="85" y2="75" stroke="#4a8a40" strokeWidth="0.8" />
              <line x1="50" y1="20" x2="70" y2="60" stroke="#4a8a40" strokeWidth="0.5" />
              <line x1="50" y1="20" x2="30" y2="50" stroke="#4a8a40" strokeWidth="0.4" />
            </svg>

            {/* Vivid butterfly wing — bright orange/blue */}
            <div className="absolute" style={{ top: '20%', left: '25%', width: '30%', height: '40%' }}>
              <div className="absolute inset-0"
                   style={{
                     background: 'radial-gradient(ellipse at 30% 40%, #ff6a00 0%, #e04a00 30%, #c03500 50%, #601800 80%, transparent 100%)',
                     borderRadius: '60% 40% 40% 60%',
                     transform: 'rotate(-10deg)',
                   }} />
              {/* Wing spots */}
              <div className="absolute" style={{
                top: '30%', left: '20%', width: '25%', height: '30%', borderRadius: '50%',
                background: 'radial-gradient(circle, #fff 0%, #ffd700 30%, transparent 70%)',
              }} />
            </div>

            {/* Second wing */}
            <div className="absolute" style={{ top: '22%', left: '50%', width: '28%', height: '38%' }}>
              <div className="absolute inset-0"
                   style={{
                     background: 'radial-gradient(ellipse at 70% 40%, #ff5500 0%, #d04000 30%, #a03000 50%, #501500 80%, transparent 100%)',
                     borderRadius: '40% 60% 60% 40%',
                     transform: 'rotate(10deg)',
                   }} />
              <div className="absolute" style={{
                top: '25%', right: '20%', width: '22%', height: '28%', borderRadius: '50%',
                background: 'radial-gradient(circle, #fff 0%, #ffd700 30%, transparent 70%)',
              }} />
            </div>

            {/* Dewdrops — bright refractive highlights */}
            {Array.from({ length: 20 }).map((_, i) => (
              <div key={i} className="absolute rounded-full"
                   style={{
                     width: 4 + Math.random() * 10,
                     height: 4 + Math.random() * 10,
                     left: `${10 + Math.random() * 80}%`,
                     top: `${15 + Math.random() * 70}%`,
                     background: `radial-gradient(circle at 35% 35%,
                       rgba(255,255,255,${0.5 + Math.random() * 0.4}) 0%,
                       rgba(100,200,100,${0.2 + Math.random() * 0.2}) 40%,
                       rgba(50,150,50,0.1) 70%,
                       transparent 100%)`,
                   }} />
            ))}

            {/* Pollen particles */}
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={`p-${i}`} className="absolute rounded-full"
                   style={{
                     width: 2 + Math.random() * 3,
                     height: 2 + Math.random() * 3,
                     left: `${20 + Math.random() * 60}%`,
                     top: `${30 + Math.random() * 40}%`,
                     background: '#ffd700',
                     opacity: 0.3 + Math.random() * 0.3,
                     filter: 'blur(0.5px)',
                   }} />
            ))}
          </div>

          {/* Pixelation overlay */}
          {currentRes.pixelSize > 0 && (
            <div className="absolute inset-0"
                 style={{
                   backgroundImage: `repeating-linear-gradient(0deg, transparent 0px, transparent ${currentRes.pixelSize}px, rgba(0,0,0,0.15) ${currentRes.pixelSize}px, rgba(0,0,0,0.15) ${currentRes.pixelSize + 1}px),
                     repeating-linear-gradient(90deg, transparent 0px, transparent ${currentRes.pixelSize}px, rgba(0,0,0,0.15) ${currentRes.pixelSize}px, rgba(0,0,0,0.15) ${currentRes.pixelSize + 1}px)`,
                 }} />
          )}
        </div>
      </div>

      {/* Resolution label stack */}
      <div className="absolute top-1/2 right-12 -translate-y-1/2">
        {RESOLUTIONS.map((res, i) => (
          <div key={res.label}
               className={`text-right mb-3 transition-all duration-500 font-mono ${
                 i === resIndex ? 'text-white/80 text-2xl' : 'text-white/10 text-sm'
               }`}
               style={{
                 textShadow: i === resIndex ? '0 0 20px rgba(255,255,255,0.3)' : 'none',
               }}>
            {res.label}
          </div>
        ))}
      </div>

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-white/60 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          High Definition
        </h2>
        <p className="text-white/25 tracking-[0.5em] text-sm uppercase">2000s</p>
        <p className="text-white/15 mt-3 text-xs tracking-widest">Every pixel matters</p>
      </div>
    </div>
  )
}

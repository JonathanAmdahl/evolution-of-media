import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

export default function ColorPhotographySlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const maskRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Start fully B&W
    tl.set(maskRef.current, { clipPath: 'circle(0% at 50% 50%)' })

    // Brief pause to appreciate the B&W
    tl.to({}, { duration: 1.5 })

    // Show "adding color" label
    tl.fromTo(labelRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
    )

    // Color blooms from center — faster, more dramatic
    tl.to(maskRef.current, {
      clipPath: 'circle(85% at 50% 50%)',
      duration: 3,
      ease: 'power2.out',
    }, '-=0.2')

    tl.to(labelRef.current, { opacity: 0, duration: 0.5 }, '-=1')

    return () => { tl.kill() }
  }, [])

  const Landscape = ({ color }: { color: boolean }) => (
    <div className="w-full h-full relative overflow-hidden">
      {/* Sky — sunset palette */}
      <div className="absolute inset-0"
           style={{
             background: color
               ? 'linear-gradient(180deg, #2a5aaa 0%, #5a8ad0 25%, #d4a050 55%, #e07030 75%, #c04020 100%)'
               : 'linear-gradient(180deg, #555 0%, #777 25%, #999 55%, #888 75%, #666 100%)',
           }} />

      {/* Sun */}
      <div className="absolute"
           style={{
             width: '10vmin', height: '10vmin', borderRadius: '50%',
             top: '30%', left: '62%',
             background: color
               ? 'radial-gradient(circle, #fffacd 0%, #ffd700 40%, #ff8c00 70%, transparent 100%)'
               : 'radial-gradient(circle, #eee 0%, #ccc 40%, #999 70%, transparent 100%)',
             boxShadow: color
               ? '0 0 80px rgba(255,200,50,0.5), 0 0 150px rgba(255,150,0,0.3)'
               : '0 0 40px rgba(200,200,200,0.2)',
           }} />

      {/* Clouds */}
      {[
        { left: '10%', top: '15%', w: '18%', h: '6%' },
        { left: '75%', top: '12%', w: '14%', h: '5%' },
      ].map((c, i) => (
        <div key={i} className="absolute" style={{
          left: c.left, top: c.top, width: c.w, height: c.h,
          borderRadius: '50%',
          background: color
            ? `rgba(255,255,255,0.25)`
            : `rgba(200,200,200,0.2)`,
          filter: 'blur(4px)',
        }} />
      ))}

      {/* Mountains — layered */}
      <svg className="absolute bottom-[28%] left-0 right-0" viewBox="0 0 100 35" preserveAspectRatio="none"
           style={{ height: '32%' }}>
        <polygon points="0,35 10,12 25,22 38,8 55,18 70,5 85,15 100,10 100,35"
                 fill={color ? '#2d5a27' : '#555'} />
        <polygon points="0,35 15,18 30,28 50,12 65,22 80,14 100,20 100,35"
                 fill={color ? '#1a4a1a' : '#444'} />
      </svg>

      {/* Water/lake */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '28%' }}>
        <div className="w-full h-full"
             style={{
               background: color
                 ? 'linear-gradient(180deg, #3a6a9a 0%, #2a4a7a 30%, #1a3a5a 100%)'
                 : 'linear-gradient(180deg, #666 0%, #555 30%, #444 100%)',
             }} />
        {/* Reflection shimmer */}
        <div className="absolute inset-0 opacity-30"
             style={{
               background: color
                 ? 'linear-gradient(180deg, rgba(255,200,100,0.15) 0%, transparent 40%)'
                 : 'linear-gradient(180deg, rgba(200,200,200,0.1) 0%, transparent 40%)',
             }} />
      </div>

      {/* Foreground — field with flowers */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '8%' }}>
        <div className="w-full h-full"
             style={{
               background: color
                 ? 'linear-gradient(180deg, #2d6a22 0%, #1a4a12 100%)'
                 : 'linear-gradient(180deg, #555 0%, #444 100%)',
             }} />
      </div>

      {/* Wildflowers — only visible in color, scattered naturally */}
      {color && Array.from({ length: 25 }).map((_, i) => {
        const colors = ['#ff4444', '#ff6b6b', '#ffff44', '#ff8844', '#ff66aa', '#aaff44', '#44aaff']
        return (
          <div key={i} className="absolute rounded-full"
               style={{
                 width: 3 + Math.random() * 5,
                 height: 3 + Math.random() * 5,
                 bottom: `${2 + Math.random() * 8}%`,
                 left: `${5 + Math.random() * 90}%`,
                 background: colors[i % colors.length],
                 opacity: 0.7 + Math.random() * 0.3,
               }} />
        )
      })}
    </div>
  )

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center"
         style={{ background: '#0d1117' }}>

      <div className="relative overflow-hidden rounded" style={{ width: '72vmin', height: '48vmin' }}>
        {/* B&W layer */}
        <div className="absolute inset-0">
          <Landscape color={false} />
        </div>

        {/* Color layer — revealed via expanding circle */}
        <div ref={maskRef} className="absolute inset-0" style={{ clipPath: 'circle(0% at 50% 50%)' }}>
          <Landscape color={true} />
        </div>

        {/* Painterly edge vignette */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ boxShadow: 'inset 0 0 50px rgba(0,0,0,0.4)' }} />
      </div>

      {/* Color bloom label */}
      <div ref={labelRef} className="absolute top-[15%] left-1/2 -translate-x-1/2 z-10" style={{ opacity: 0 }}>
        <p className="text-yellow-200/40 text-xs tracking-[0.5em] uppercase font-mono">Color emerging...</p>
      </div>

      {/* Title */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-yellow-100/70 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Color Photography
        </h2>
        <p className="text-yellow-200/40 tracking-[0.5em] text-sm uppercase">1907</p>
        <p className="text-yellow-100/25 mt-4 text-xs tracking-widest">The world in full color</p>
      </div>
    </div>
  )
}

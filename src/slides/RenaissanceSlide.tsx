import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

export default function RenaissanceSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const flatRef = useRef<HTMLDivElement>(null)
  const perspRef = useRef<HTMLDivElement>(null)
  const labelFlatRef = useRef<HTMLDivElement>(null)
  const labelPerspRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Start showing the flat medieval painting
    tl.set(perspRef.current, { opacity: 0 })
    tl.set(flatRef.current, { opacity: 1 })
    tl.fromTo(labelFlatRef.current, { opacity: 0 }, { opacity: 1, duration: 0.8 }, '+=0.5')

    // Hold flat for a beat
    tl.to({}, { duration: 2 })

    // Crossfade: flat fades, perspective emerges
    tl.to(labelFlatRef.current, { opacity: 0, duration: 0.5 })
    tl.to(flatRef.current, { opacity: 0, duration: 1.2 }, '-=0.3')
    tl.to(perspRef.current, { opacity: 1, duration: 1.5, ease: 'power2.out' }, '-=1')

    // Perspective grid lines draw in
    const gridLines = containerRef.current?.querySelectorAll('.persp-line')
    if (gridLines?.length) {
      tl.fromTo(gridLines,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 1, stagger: 0.08, ease: 'power2.out' },
        '-=1.2'
      )
    }

    // Vanishing point dot appears
    const vpDot = containerRef.current?.querySelector('.vp-dot')
    if (vpDot) {
      tl.fromTo(vpDot,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(2)' },
        '-=0.5'
      )
    }

    // Perspective label
    tl.fromTo(labelPerspRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    )

    return () => { tl.kill() }
  }, [])

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#0d0a06' }}>

      {/* Warm ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(160,120,60,0.08) 0%, transparent 60%)' }} />

      {/* === FLAT MEDIEVAL PAINTING (Before) === */}
      <div ref={flatRef} className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: '55vmin', height: '65vmin' }}>
          {/* Gold ornate frame */}
          <div className="absolute -inset-4 rounded"
               style={{
                 background: 'linear-gradient(135deg, #c9a96e 0%, #8b6914 20%, #d4af37 40%, #8b6914 60%, #c9a96e 80%, #8b6914 100%)',
                 boxShadow: '0 0 30px rgba(0,0,0,0.8), inset 0 0 15px rgba(0,0,0,0.3)',
               }} />
          <div className="absolute -inset-2 rounded"
               style={{ background: '#1a1408', boxShadow: 'inset 0 0 8px rgba(0,0,0,0.5)' }} />

          {/* Flat medieval painting — no perspective, stacked figures */}
          <div className="relative w-full h-full overflow-hidden rounded-sm"
               style={{ background: 'linear-gradient(180deg, #c4a55a 0%, #b8963f 40%, #a07828 100%)' }}>

            {/* Gold leaf background texture */}
            <div className="absolute inset-0 opacity-30"
                 style={{
                   backgroundImage: 'repeating-linear-gradient(45deg, transparent 0px, transparent 10px, rgba(200,160,60,0.2) 10px, rgba(200,160,60,0.2) 11px)',
                 }} />

            {/* Flat figures — all same size, no depth, stacked */}
            {/* Background figures (same size as foreground = flat) */}
            <div className="absolute" style={{ top: '10%', left: '20%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#8b6914' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#6b2323' }} />
            </div>
            <div className="absolute" style={{ top: '12%', left: '55%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#8b6914' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#1a3a6b' }} />
            </div>
            <div className="absolute" style={{ top: '8%', right: '18%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#8b6914' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#2d5a27' }} />
            </div>

            {/* Foreground figures (same size!) */}
            <div className="absolute" style={{ bottom: '15%', left: '15%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#a07828' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#8b2323' }} />
            </div>
            <div className="absolute" style={{ bottom: '12%', left: '45%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#a07828' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#d4af37' }} />
            </div>
            <div className="absolute" style={{ bottom: '18%', right: '15%' }}>
              <div className="w-8 h-8 rounded-full" style={{ background: '#a07828' }} />
              <div className="w-10 h-16 rounded-sm mt-0.5" style={{ background: '#4a2080' }} />
            </div>

            {/* Simple flat ground line */}
            <div className="absolute bottom-[10%] left-0 right-0 h-px" style={{ background: '#8b6914' }} />

            {/* Flat arches (no perspective) */}
            <div className="absolute top-[5%] left-[10%] right-[10%] h-[35%]"
                 style={{
                   borderBottom: '2px solid #8b6914',
                   borderRadius: '50% 50% 0 0 / 100% 100% 0 0',
                   border: '2px solid #8b6914',
                   borderBottomColor: 'transparent',
                 }} />
          </div>
        </div>

        {/* Flat label */}
        <div ref={labelFlatRef} className="absolute top-8 left-1/2 -translate-x-1/2"
             style={{ opacity: 0 }}>
          <p className="text-amber-400/50 text-xs tracking-[0.5em] uppercase font-mono">Before Perspective</p>
        </div>
      </div>

      {/* === PERSPECTIVE PAINTING (After) === */}
      <div ref={perspRef} className="absolute inset-0 flex items-center justify-center" style={{ opacity: 0 }}>
        <div className="relative" style={{ width: '65vmin', height: '55vmin' }}>
          {/* Ornate frame */}
          <div className="absolute -inset-4 rounded"
               style={{
                 background: 'linear-gradient(135deg, #c9a96e 0%, #8b6914 20%, #d4af37 40%, #8b6914 60%, #c9a96e 80%, #8b6914 100%)',
                 boxShadow: '0 0 40px rgba(0,0,0,0.8), inset 0 0 15px rgba(0,0,0,0.3)',
               }} />
          <div className="absolute -inset-2 rounded" style={{ background: '#1a1408' }} />

          {/* Perspective scene — a Renaissance hallway with vanishing point */}
          <div className="relative w-full h-full overflow-hidden rounded-sm"
               style={{ background: 'linear-gradient(180deg, #7ab0d4 0%, #b8d4e8 40%, #d4c4a0 60%, #a08060 100%)' }}>

            {/* Sky */}
            <div className="absolute inset-0"
                 style={{ background: 'linear-gradient(180deg, #6a9ec0 0%, #b8d0e0 50%, transparent 60%)' }} />

            {/* Checkerboard floor in perspective */}
            <div className="absolute bottom-0 left-0 right-0" style={{ height: '50%', perspective: '400px' }}>
              <div className="w-full h-full" style={{
                transform: 'rotateX(60deg)',
                transformOrigin: 'center top',
                backgroundImage: `
                  repeating-conic-gradient(#8a7050 0% 25%, #c4a87a 0% 50%) 0 0 / 40px 40px`,
              }} />
            </div>

            {/* Architectural columns receding — getting smaller toward vanishing point */}
            {[0, 1, 2, 3, 4].map(i => {
              const scale = 1 - i * 0.18
              const xLeft = 5 + i * 8
              const xRight = 95 - i * 8
              const bottom = 50 - i * 5
              const height = 55 * scale
              return (
                <div key={`col-${i}`}>
                  {/* Left column */}
                  <div className="absolute persp-line" style={{
                    left: `${xLeft}%`, bottom: `${bottom}%`,
                    width: `${3 * scale}%`, height: `${height}%`,
                    background: 'linear-gradient(90deg, #9a8a70 0%, #c4b494 30%, #9a8a70 100%)',
                    transformOrigin: 'bottom center',
                    boxShadow: `${2 * scale}px 0 ${4 * scale}px rgba(0,0,0,0.2)`,
                    opacity: 0,
                  }} />
                  {/* Right column */}
                  <div className="absolute persp-line" style={{
                    right: `${100 - xRight}%`, bottom: `${bottom}%`,
                    width: `${3 * scale}%`, height: `${height}%`,
                    background: 'linear-gradient(90deg, #9a8a70 0%, #c4b494 30%, #9a8a70 100%)',
                    transformOrigin: 'bottom center',
                    boxShadow: `${-2 * scale}px 0 ${4 * scale}px rgba(0,0,0,0.2)`,
                    opacity: 0,
                  }} />
                </div>
              )
            })}

            {/* Converging perspective lines (drawn to vanishing point) */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Floor edge lines */}
              <line x1="0" y1="100" x2="50" y2="38" stroke="rgba(139,105,20,0.3)" strokeWidth="0.3" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
              <line x1="100" y1="100" x2="50" y2="38" stroke="rgba(139,105,20,0.3)" strokeWidth="0.3" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
              <line x1="0" y1="80" x2="50" y2="38" stroke="rgba(139,105,20,0.15)" strokeWidth="0.2" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
              <line x1="100" y1="80" x2="50" y2="38" stroke="rgba(139,105,20,0.15)" strokeWidth="0.2" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
              {/* Ceiling lines */}
              <line x1="0" y1="0" x2="50" y2="38" stroke="rgba(139,105,20,0.15)" strokeWidth="0.2" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
              <line x1="100" y1="0" x2="50" y2="38" stroke="rgba(139,105,20,0.15)" strokeWidth="0.2" className="persp-line" style={{ transformOrigin: '50% 38%' }} />
            </svg>

            {/* Vanishing point indicator */}
            <div className="vp-dot absolute" style={{
              left: '50%', top: '38%',
              width: 8, height: 8,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              background: 'radial-gradient(circle, rgba(255,215,0,0.8) 0%, rgba(255,215,0,0) 70%)',
              boxShadow: '0 0 20px rgba(255,215,0,0.4), 0 0 40px rgba(255,215,0,0.2)',
              opacity: 0,
            }} />

            {/* Figures that actually get smaller with distance */}
            {[
              { x: 25, bottom: 20, scale: 0.9, color: '#8b2323' },
              { x: 70, bottom: 18, scale: 0.85, color: '#1a3a6b' },
              { x: 40, bottom: 35, scale: 0.55, color: '#4a2080' },
              { x: 60, bottom: 38, scale: 0.45, color: '#2d5a27' },
              { x: 50, bottom: 44, scale: 0.25, color: '#6b4423' },
            ].map((fig, i) => (
              <div key={`fig-${i}`} className="absolute" style={{
                left: `${fig.x}%`, bottom: `${fig.bottom}%`,
                transform: `translateX(-50%) scale(${fig.scale})`,
              }}>
                <div className="w-8 h-8 rounded-full mx-auto" style={{ background: '#c4a87a' }} />
                <div className="w-10 h-16 rounded-sm mt-0.5 mx-auto" style={{ background: fig.color }} />
              </div>
            ))}

            {/* Warm painterly vignette */}
            <div className="absolute inset-0"
                 style={{ boxShadow: 'inset 0 0 80px rgba(80,50,20,0.4)' }} />
          </div>
        </div>

        {/* After label */}
        <div ref={labelPerspRef} className="absolute top-8 left-1/2 -translate-x-1/2" style={{ opacity: 0 }}>
          <p className="text-amber-400/50 text-xs tracking-[0.5em] uppercase font-mono">Linear Perspective</p>
        </div>
      </div>

      {/* Title overlay */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-amber-100/70 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Renaissance
        </h2>
        <p className="text-amber-200/40 tracking-[0.5em] text-sm uppercase">~1400s</p>
        <p className="text-amber-100/25 mt-4 text-xs tracking-widest">The invention of perspective</p>
      </div>
    </div>
  )
}

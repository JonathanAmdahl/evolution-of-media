import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

export default function DaguerreotypeSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const scanLineRef = useRef<HTMLDivElement>(null)
  const clipRef = useRef<HTMLDivElement>(null)
  const shimmerRef = useRef<HTMLDivElement>(null)
  const plateRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Plate fades in from darkness
    tl.fromTo(plateRef.current,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 1.5, ease: 'power2.out' },
    )

    // Scanning light sweeps across — wider, brighter beam
    tl.fromTo(scanLineRef.current,
      { left: '-8%' },
      { left: '108%', duration: 3.5, ease: 'power1.inOut' },
      '+=0.3'
    )

    // Image reveals behind the scan line
    tl.fromTo(clipRef.current,
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 3.5, ease: 'power1.inOut' },
      '<'
    )

    // Silver shimmer effect — the daguerreotype's signature angle-dependent reflection
    tl.to(shimmerRef.current, {
      backgroundPosition: '200% 0',
      duration: 2,
      ease: 'power2.inOut',
    })
    tl.to(shimmerRef.current, {
      opacity: 0.15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => { tl.kill() }
  }, [])

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center"
         style={{ background: '#080808' }}>

      {/* Ambient silver glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(192,192,192,0.04) 0%, transparent 50%)' }} />

      {/* Silver plate with ornate frame */}
      <div ref={plateRef} className="relative" style={{ width: '42vmin', height: '55vmin', opacity: 0 }}>
        {/* Ornate frame — layered borders */}
        <div className="absolute -inset-6 rounded"
             style={{
               background: 'linear-gradient(145deg, #555 0%, #222 20%, #444 40%, #1a1a1a 60%, #333 80%, #222 100%)',
               boxShadow: '0 8px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)',
             }} />
        <div className="absolute -inset-5 rounded"
             style={{
               background: 'linear-gradient(145deg, #4a4a4a 0%, #2a2a2a 50%, #3a3a3a 100%)',
               boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
             }} />
        <div className="absolute -inset-3 rounded"
             style={{
               background: 'linear-gradient(145deg, #555 0%, #333 100%)',
               boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)',
             }} />

        {/* The silver plate (dark before reveal) */}
        <div className="relative w-full h-full overflow-hidden"
             style={{ background: 'linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 50%, #252525 100%)' }}>

          {/* Faint silver surface texture on unrevealed plate */}
          <div className="absolute inset-0"
               style={{ background: 'linear-gradient(135deg, rgba(192,192,192,0.03) 0%, transparent 50%, rgba(192,192,192,0.02) 100%)' }} />

          {/* Revealed image (sepia daguerreotype portrait) */}
          <div ref={clipRef} className="absolute inset-0"
               style={{ clipPath: 'inset(0 100% 0 0)' }}>

            {/* Portrait scene — warm sepia tones with visible subject */}
            <div className="w-full h-full"
                 style={{
                   background: 'radial-gradient(ellipse at 50% 35%, #8a7a60 0%, #6a5a42 30%, #3a2f1e 60%, #1a140c 100%)',
                 }}>

              {/* Portrait figure — clearly visible */}
              <div className="absolute left-1/2 -translate-x-1/2" style={{ top: '12%' }}>
                {/* Head */}
                <div className="relative mx-auto"
                     style={{
                       width: '10vmin', height: '12vmin', borderRadius: '45% 45% 42% 42%',
                       background: 'radial-gradient(ellipse at 50% 40%, #baa880 0%, #9a8a6a 40%, #7a6a50 80%)',
                       boxShadow: '0 2px 15px rgba(0,0,0,0.3)',
                     }}>
                  {/* Hint of features — eyes, nose shadow */}
                  <div className="absolute" style={{ top: '38%', left: '28%', width: '12%', height: '6%', borderRadius: '50%', background: '#3a2a1a' }} />
                  <div className="absolute" style={{ top: '38%', right: '28%', width: '12%', height: '6%', borderRadius: '50%', background: '#3a2a1a' }} />
                  <div className="absolute" style={{ top: '55%', left: '50%', transform: 'translateX(-50%)', width: '8%', height: '12%', background: 'rgba(90,70,50,0.5)', borderRadius: '0 0 50% 50%' }} />
                </div>

                {/* Hair */}
                <div className="absolute -top-[8%] left-[10%] right-[10%]"
                     style={{
                       height: '50%', borderRadius: '45% 45% 0 0',
                       background: '#2a1f14',
                     }} />

                {/* Shoulders / torso */}
                <div className="mx-auto mt-1"
                     style={{
                       width: '18vmin', height: '22vmin',
                       borderRadius: '30% 30% 0 0',
                       background: 'linear-gradient(180deg, #6a5a42 0%, #4a3a28 50%, #3a2a1a 100%)',
                     }}>
                  {/* Collar/lapel details */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2"
                       style={{
                         width: '30%', height: '20%',
                         background: 'linear-gradient(180deg, #8a7a6a 0%, transparent 100%)',
                         clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0% 100%)',
                       }} />
                </div>
              </div>

              {/* Oval vignette — classic daguerreotype presentation */}
              <div className="absolute inset-0"
                   style={{
                     background: 'radial-gradient(ellipse 42% 48% at 50% 42%, transparent 0%, rgba(20,15,10,0.4) 65%, rgba(10,8,5,0.8) 100%)',
                   }} />
            </div>

            {/* Silver surface shimmer — moves with light */}
            <div ref={shimmerRef} className="absolute inset-0 pointer-events-none"
                 style={{
                   background: 'linear-gradient(120deg, transparent 0%, transparent 35%, rgba(192,192,192,0.12) 45%, rgba(220,220,220,0.15) 50%, rgba(192,192,192,0.12) 55%, transparent 65%, transparent 100%)',
                   backgroundSize: '200% 100%',
                   backgroundPosition: '-100% 0',
                 }} />
          </div>
        </div>

        {/* Scanning light bar — wider, more visible */}
        <div ref={scanLineRef} className="absolute top-0 bottom-0 z-10 pointer-events-none"
             style={{
               left: '-8%',
               width: '3px',
               background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,200,0.7) 20%, rgba(255,255,220,1) 50%, rgba(255,255,200,0.7) 80%, transparent 100%)',
               boxShadow: '0 0 20px rgba(255,255,200,0.5), 0 0 50px rgba(255,255,200,0.3), 0 0 100px rgba(255,255,200,0.1)',
             }} />
      </div>

      {/* Title */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center">
        <h2 className="text-5xl md:text-7xl font-light text-gray-300/70 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          The Daguerreotype
        </h2>
        <p className="text-gray-400/40 tracking-[0.5em] text-sm uppercase">1839</p>
        <p className="text-gray-300/25 mt-4 text-xs tracking-widest">Light writes upon silver</p>
      </div>
    </div>
  )
}

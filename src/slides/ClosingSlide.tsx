import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { usePresentationStore } from '@/stores/presentationStore'
import type { SlideProps } from '@/types/slide'

export default function ClosingSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const { setRewinding } = usePresentationStore()

  useEffect(() => {
    const tl = gsap.timeline()

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
      '-=0.5'
    )
    tl.fromTo(buttonRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1 },
      '-=0.5'
    )

    return () => { tl.kill() }
  }, [])

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation()
    setRewinding(true)
  }

  return (
    <div ref={containerRef} className="relative flex flex-col items-center justify-center"
         style={{ background: '#000', width: '100vw', height: '100vh' }}>

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{
             background: 'radial-gradient(ellipse at 50% 50%, rgba(255,215,0,0.03) 0%, transparent 60%)',
           }} />

      <div ref={titleRef} className="text-center z-10" style={{ opacity: 0 }}>
        <h2 className="text-6xl md:text-8xl font-light text-amber-50/70 tracking-wider mb-6"
            style={{ fontFamily: 'Georgia, serif' }}>
          What will we see next?
        </h2>
        <p className="text-amber-100/30 text-lg tracking-[0.4em] uppercase mb-16">
          40,000 years of human vision — and we're just getting started
        </p>
      </div>

      <button
        ref={buttonRef}
        onClick={handleRestart}
        className="px-14 py-5 border border-amber-500/30 text-amber-100/60 text-lg tracking-[0.3em] uppercase
                   bg-transparent hover:bg-amber-500/10 hover:border-amber-400/50
                   transition-all duration-500 cursor-pointer z-10 mt-4"
        style={{ opacity: 0 }}
      >
        Start Over
      </button>
    </div>
  )
}

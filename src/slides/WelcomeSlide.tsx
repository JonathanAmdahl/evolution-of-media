import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { usePresentationStore } from '@/stores/presentationStore'
import type { SlideProps } from '@/types/slide'

const TITLE = 'The Evolution of Media'
const SUBTITLE = 'A journey through 40,000 years of human vision'
const TITLE_CHARS = TITLE.split('')

export default function WelcomeSlide({ isActive }: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const fireRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const lineLeftRef = useRef<HTMLDivElement>(null)
  const lineRightRef = useRef<HTMLDivElement>(null)
  const animatedRef = useRef(false)
  const { setRewinding } = usePresentationStore()

  useEffect(() => {
    if (!isActive || animatedRef.current) return
    const raf = requestAnimationFrame(() => {
      if (!titleRef.current || !subtitleRef.current || !descRef.current || !buttonRef.current || !fireRef.current) return
      animatedRef.current = true

      const tl = gsap.timeline()

      // Dramatic firelight grows from a spark
      tl.fromTo(fireRef.current,
        { opacity: 0, scale: 0.2 },
        { opacity: 1, scale: 1, duration: 2.5, ease: 'power3.out' }
      )

      // Title letters reveal with golden glow
      const charEls = titleRef.current.querySelectorAll('.char')
      if (charEls.length > 0) {
        tl.fromTo(charEls,
          { opacity: 0, y: 40, rotateX: -90 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.04, ease: 'back.out(1.4)' },
          '-=1.5'
        )
      }

      // Decorative lines sweep out from center
      if (lineLeftRef.current && lineRightRef.current) {
        tl.fromTo(lineLeftRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'power2.out' },
          '-=0.3'
        )
        tl.fromTo(lineRightRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1, ease: 'power2.out' },
          '<'
        )
      }

      // Subtitle fades in
      tl.fromTo(subtitleRef.current,
        { opacity: 0, y: 15, letterSpacing: '0.8em' },
        { opacity: 1, y: 0, letterSpacing: '0.3em', duration: 1.2, ease: 'power2.out' },
        '-=0.6'
      )

      // Description fades in
      tl.fromTo(descRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power2.out' },
        '-=0.5'
      )

      // Button pulses in
      tl.fromTo(buttonRef.current,
        { opacity: 0, scale: 0.85 },
        { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        '-=0.4'
      )

      // Continuous firelight flicker
      gsap.to(fireRef.current, {
        opacity: 0.8,
        duration: 1 + Math.random() * 1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Gentle button glow pulse
      gsap.to(buttonRef.current, {
        boxShadow: '0 0 40px rgba(255,140,0,0.15), inset 0 0 20px rgba(255,140,0,0.05)',
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 4,
      })
    })

    return () => {
      cancelAnimationFrame(raf)
      gsap.killTweensOf(fireRef.current)
      const chars = titleRef.current?.querySelectorAll('.char')
      if (chars) gsap.killTweensOf(chars)
      gsap.killTweensOf(subtitleRef.current)
      gsap.killTweensOf(descRef.current)
      gsap.killTweensOf(buttonRef.current)
      gsap.killTweensOf(lineLeftRef.current)
      gsap.killTweensOf(lineRightRef.current)
    }
  }, [isActive])

  const handleBegin = (e: React.MouseEvent) => {
    e.stopPropagation()
    setRewinding(true)
  }

  return (
    <div
      ref={containerRef}
      className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
      style={{ background: '#000' }}
    >
      {/* Deep layered firelight */}
      <div
        ref={fireRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at 50% 55%, rgba(255,140,0,0.18) 0%, transparent 50%),
            radial-gradient(ellipse 80% 70% at 50% 60%, rgba(139,69,19,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 100% 90% at 50% 65%, rgba(80,30,0,0.06) 0%, transparent 70%)
          `,
          opacity: 0,
        }}
      />

      {/* Ambient warm particles — embers rising */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => {
          const size = 1.5 + Math.random() * 3
          const startX = 35 + Math.random() * 30
          const startY = 55 + Math.random() * 25
          const dur = 4 + Math.random() * 6
          const delay = Math.random() * 5
          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: size,
                height: size,
                background: `rgba(255, ${100 + Math.random() * 100}, 0, ${0.3 + Math.random() * 0.5})`,
                left: `${startX}%`,
                top: `${startY}%`,
                animation: `ember ${dur}s ease-out ${delay}s infinite`,
                filter: `blur(${Math.random() > 0.5 ? 0.5 : 0}px)`,
              }}
            />
          )
        })}
      </div>

      {/* Content — centered with proper spacing */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 w-full max-w-4xl">
        {/* Title */}
        <div ref={titleRef} className="mb-4" style={{ perspective: '800px' }}>
          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-wider text-amber-100/90 leading-tight whitespace-nowrap"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}
          >
            {TITLE_CHARS.map((char, i) => (
              <span
                key={i}
                className="char inline-block"
                style={{ opacity: 0, textShadow: '0 0 40px rgba(255,180,50,0.3)' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </h1>
        </div>

        {/* Decorative divider lines */}
        <div className="flex items-center gap-4 mb-6 w-full max-w-md">
          <div ref={lineLeftRef} className="flex-1 h-px bg-gradient-to-l from-amber-500/40 to-transparent" style={{ transformOrigin: 'right', transform: 'scaleX(0)' }} />
          <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
          <div ref={lineRightRef} className="flex-1 h-px bg-gradient-to-r from-amber-500/40 to-transparent" style={{ transformOrigin: 'left', transform: 'scaleX(0)' }} />
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="text-sm md:text-base text-amber-200/50 tracking-[0.3em] uppercase mb-8"
          style={{ opacity: 0 }}
        >
          {SUBTITLE}
        </p>

        {/* Description */}
        <p
          ref={descRef}
          className="max-w-xl text-amber-100/25 text-sm leading-relaxed mb-10"
          style={{ opacity: 0 }}
        >
          From ochre handprints on limestone walls to volumetric holograms floating in light —
          every era found a new way to capture what it means to see. This is that story,
          told through the technologies that changed how humanity preserves and shares its vision.
        </p>

        {/* Begin button */}
        <button
          ref={buttonRef}
          onClick={handleBegin}
          className="border border-amber-500/30 text-amber-100/80 text-xl tracking-[0.3em] uppercase
                     bg-transparent hover:bg-amber-500/10 hover:border-amber-400/60
                     transition-all duration-500 cursor-pointer px-20 py-6 mt-4"
          style={{ opacity: 0, boxShadow: '0 0 20px rgba(255,140,0,0.05)' }}
        >
          Begin
        </button>
      </div>

      <style>{`
        @keyframes ember {
          0% { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
          10% { opacity: 1; }
          100% { transform: translateY(-120px) translateX(${20 - Math.random() * 40}px) scale(0); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

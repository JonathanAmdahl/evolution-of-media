import { Suspense, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { usePresentationStore } from '@/stores/presentationStore'
import { slides } from '@/slides'
import { SlideTransition } from './SlideTransition'

export function SlideEngine() {
  const { currentSlide, direction, setTransitioning } = usePresentationStore()
  const [rendered, setRendered] = useState({ current: currentSlide, next: -1 })
  const [isAnimating, setIsAnimating] = useState(false)
  const currentRef = useRef<HTMLDivElement>(null)
  const nextRef = useRef<HTMLDivElement>(null)
  const prevSlide = useRef(currentSlide)

  useEffect(() => {
    if (currentSlide === prevSlide.current) return
    const from = prevSlide.current
    prevSlide.current = currentSlide

    // Mount the incoming slide offscreen
    setRendered({ current: from, next: currentSlide })
    setIsAnimating(true)
    setTransitioning(true)

    // Wait a tick for the next slide to mount
    requestAnimationFrame(() => {
      const outEl = currentRef.current
      const inEl = nextRef.current
      if (!outEl || !inEl) return

      const yDir = direction === 'forward' ? 1 : -1

      gsap.set(inEl, { yPercent: yDir * 100, opacity: 1 })
      gsap.set(outEl, { yPercent: 0, opacity: 1 })

      const tl = gsap.timeline({
        onComplete: () => {
          // Reset only GSAP-animated properties, preserve layout styles
          gsap.set(outEl, { yPercent: 0, opacity: 1, clearProps: 'transform,translate,rotate,scale' })
          gsap.set(inEl, { yPercent: 0, opacity: 1, clearProps: 'transform,translate,rotate,scale' })
          setRendered({ current: currentSlide, next: -1 })
          setIsAnimating(false)
          setTransitioning(false)
        },
      })

      tl.to(outEl, {
        yPercent: -yDir * 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.inOut',
      }, 0)
      tl.to(inEl, {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.inOut',
      }, 0)
    })
  }, [currentSlide, direction, setTransitioning])

  const CurrentComponent = slides[rendered.current]?.component
  const NextComponent = rendered.next >= 0 ? slides[rendered.next]?.component : null

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Current slide */}
      <div
        ref={currentRef}
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: slides[rendered.current]?.bgColor,
          zIndex: 1,
        }}
      >
        <Suspense fallback={<SlideLoader />}>
          {CurrentComponent && (
            <CurrentComponent isActive={!isAnimating} direction={direction} />
          )}
        </Suspense>
      </div>

      {/* Incoming slide (only during transition) */}
      {rendered.next >= 0 && (
        <div
          ref={nextRef}
          style={{
            position: 'absolute',
            top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: slides[rendered.next]?.bgColor,
            zIndex: 2, opacity: 0,
          }}
        >
          <Suspense fallback={<SlideLoader />}>
            {NextComponent && (
              <NextComponent isActive={false} direction={direction} />
            )}
          </Suspense>
        </div>
      )}

      <SlideTransition
        type={slides[currentSlide]?.transition ?? 'FADE_BLACK'}
        isActive={isAnimating && rendered.next >= 0}
        onComplete={() => {}}
      />
    </div>
  )
}

function SlideLoader() {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div className="w-8 h-8 border-2 border-white/20 border-t-white/60 rounded-full animate-spin" />
    </div>
  )
}

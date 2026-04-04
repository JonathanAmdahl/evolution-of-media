import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import type { TransitionType } from '@/types/slide'

interface SlideTransitionProps {
  type: TransitionType
  isActive: boolean
  onComplete: () => void
}

export function SlideTransition({ type, isActive, onComplete }: SlideTransitionProps) {
  const overlayRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isActive || !overlayRef.current) return

    const el = overlayRef.current
    const tl = gsap.timeline({ onComplete })

    switch (type) {
      case 'LIGHT_BURST':
        tl.set(el, { opacity: 0, background: 'radial-gradient(circle, #fff8e1 0%, #ff8c00 40%, #000 70%)' })
          .to(el, { opacity: 1, duration: 0.3, ease: 'power2.in' })
          .to(el, { opacity: 0, duration: 0.6, ease: 'power2.out' })
        break

      case 'FILM_BURN':
        tl.set(el, { opacity: 0, background: 'radial-gradient(ellipse at center, #ff6600 0%, #8b4513 50%, #000 100%)' })
          .to(el, { opacity: 0.8, duration: 0.15, ease: 'power4.in' })
          .to(el, {
            opacity: 0,
            duration: 0.5,
            ease: 'power2.out',
            background: 'radial-gradient(ellipse at 60% 40%, transparent 0%, #000 60%)',
          })
        break

      case 'FADE_BLACK':
        tl.set(el, { opacity: 0, background: '#000' })
          .to(el, { opacity: 1, duration: 0.4, ease: 'power2.inOut' })
          .to(el, { opacity: 0, duration: 0.4, ease: 'power2.inOut' })
        break

      case 'STATIC_BURST': {
        const canvas = document.createElement('canvas')
        canvas.width = 64
        canvas.height = 64
        const ctx = canvas.getContext('2d')!
        const imgData = ctx.createImageData(64, 64)
        for (let i = 0; i < imgData.data.length; i += 4) {
          const v = Math.random() * 255
          imgData.data[i] = v
          imgData.data[i + 1] = v
          imgData.data[i + 2] = v
          imgData.data[i + 3] = 255
        }
        ctx.putImageData(imgData, 0, 0)
        const dataUrl = canvas.toDataURL()
        tl.set(el, { opacity: 0, backgroundImage: `url(${dataUrl})`, backgroundSize: '100% 100%' })
          .to(el, { opacity: 0.7, duration: 0.1 })
          .to(el, { opacity: 0, duration: 0.4, ease: 'power2.out' })
        break
      }

      case 'CHROMATIC_SHIFT':
        tl.set(el, {
          opacity: 0,
          background: 'linear-gradient(135deg, rgba(255,0,100,0.3) 0%, rgba(0,100,255,0.3) 50%, rgba(0,255,150,0.3) 100%)',
        })
          .to(el, { opacity: 1, duration: 0.2, ease: 'power2.in' })
          .to(el, { opacity: 0, duration: 0.5, ease: 'power2.out' })
        break
    }

    return () => { tl.kill() }
  }, [isActive, type, onComplete])

  if (!isActive) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-40 pointer-events-none"
      style={{ opacity: 0 }}
    />
  )
}

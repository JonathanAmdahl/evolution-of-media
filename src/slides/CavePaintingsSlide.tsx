import { useEffect, useRef, useCallback } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

const HANDPRINT_COLORS = ['#8B4513', '#CD853F', '#D2691E', '#A0522D', '#6B3A2A', '#c4713a']

export default function CavePaintingsSlide(_props: SlideProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const yearRef = useRef<HTMLDivElement>(null)
  const handprintsRef = useRef<Array<{ x: number; y: number; color: string; scale: number; rotation: number }>>([])
  const animalsDrawnRef = useRef(false)

  const drawHandprint = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, color: string, scale: number, rotation: number, opacity: number) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)
    ctx.scale(scale, scale)
    ctx.globalAlpha = opacity

    ctx.fillStyle = color
    ctx.beginPath()
    ctx.ellipse(0, 0, 25, 30, 0, 0, Math.PI * 2)
    ctx.fill()

    const fingers = [
      { x: -18, y: -35, w: 7, h: 22 },
      { x: -6, y: -42, w: 7, h: 25 },
      { x: 7, y: -40, w: 7, h: 23 },
      { x: 18, y: -33, w: 6, h: 20 },
      { x: -28, y: -8, w: 6, h: 18 },
    ]
    fingers.forEach(f => {
      ctx.beginPath()
      ctx.ellipse(f.x, f.y, f.w, f.h, 0, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.restore()
  }, [])

  // Draw a bison/bull silhouette in cave painting style
  const drawBison = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string, flip: boolean) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(flip ? -scale : scale, scale)
    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineWidth = 3
    ctx.globalAlpha = 0.75

    // Body (large oval)
    ctx.beginPath()
    ctx.ellipse(0, 0, 60, 35, 0, 0, Math.PI * 2)
    ctx.fill()

    // Hump (raised back)
    ctx.beginPath()
    ctx.ellipse(-15, -30, 30, 18, -0.2, 0, Math.PI * 2)
    ctx.fill()

    // Head
    ctx.beginPath()
    ctx.ellipse(-55, -15, 22, 18, -0.3, 0, Math.PI * 2)
    ctx.fill()

    // Horns
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(-60, -30)
    ctx.quadraticCurveTo(-75, -55, -55, -55)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(-50, -28)
    ctx.quadraticCurveTo(-40, -55, -48, -50)
    ctx.stroke()

    // Legs (4 lines)
    ctx.lineWidth = 5
    const legs = [[-25, 30], [-10, 32], [20, 30], [40, 28]]
    legs.forEach(([lx, ly]) => {
      ctx.beginPath()
      ctx.moveTo(lx, ly - 5)
      ctx.lineTo(lx + (Math.random() - 0.5) * 4, ly + 25)
      ctx.stroke()
    })

    // Tail
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(55, -5)
    ctx.quadraticCurveTo(75, -15, 70, -25)
    ctx.stroke()

    ctx.restore()
  }, [])

  // Draw a deer/stag
  const drawDeer = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string, flip: boolean) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(flip ? -scale : scale, scale)
    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineWidth = 2.5
    ctx.globalAlpha = 0.7

    // Slim body
    ctx.beginPath()
    ctx.ellipse(0, 0, 40, 18, 0, 0, Math.PI * 2)
    ctx.fill()

    // Neck + head
    ctx.beginPath()
    ctx.ellipse(-35, -20, 10, 15, -0.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.beginPath()
    ctx.ellipse(-45, -30, 12, 10, -0.3, 0, Math.PI * 2)
    ctx.fill()

    // Antlers
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.moveTo(-42, -38)
    ctx.lineTo(-50, -60)
    ctx.lineTo(-55, -55)
    ctx.moveTo(-50, -55)
    ctx.lineTo(-48, -68)
    ctx.stroke()
    ctx.beginPath()
    ctx.moveTo(-38, -37)
    ctx.lineTo(-30, -58)
    ctx.lineTo(-25, -53)
    ctx.moveTo(-30, -53)
    ctx.lineTo(-28, -65)
    ctx.stroke()

    // Legs
    ctx.lineWidth = 4
    const legs = [[-15, 15], [0, 16], [20, 15], [35, 14]]
    legs.forEach(([lx, ly]) => {
      ctx.beginPath()
      ctx.moveTo(lx, ly)
      ctx.lineTo(lx + 2, ly + 28)
      ctx.stroke()
    })

    ctx.restore()
  }, [])

  // Draw a horse
  const drawHorse = useCallback((ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string, flip: boolean) => {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(flip ? -scale : scale, scale)
    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineWidth = 2.5
    ctx.globalAlpha = 0.65

    // Body
    ctx.beginPath()
    ctx.ellipse(0, 0, 50, 22, 0, 0, Math.PI * 2)
    ctx.fill()

    // Neck (angled)
    ctx.beginPath()
    ctx.moveTo(-35, -15)
    ctx.lineTo(-50, -40)
    ctx.lineTo(-38, -42)
    ctx.lineTo(-25, -18)
    ctx.fill()

    // Head
    ctx.beginPath()
    ctx.ellipse(-48, -48, 14, 10, -0.5, 0, Math.PI * 2)
    ctx.fill()

    // Ear
    ctx.beginPath()
    ctx.moveTo(-45, -55)
    ctx.lineTo(-42, -65)
    ctx.lineTo(-38, -55)
    ctx.fill()

    // Mane
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(-42, -42)
    ctx.quadraticCurveTo(-30, -35, -25, -18)
    ctx.stroke()

    // Legs
    ctx.lineWidth = 5
    ;[[-20, 18], [-5, 20], [20, 18], [38, 16]].forEach(([lx, ly]) => {
      ctx.beginPath()
      ctx.moveTo(lx, ly)
      ctx.lineTo(lx + 3, ly + 30)
      ctx.stroke()
    })

    // Tail
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(48, -5)
    ctx.quadraticCurveTo(65, 5, 60, 20)
    ctx.stroke()

    ctx.restore()
  }, [])

  const drawScene = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    // Deep cave wall
    ctx.fillStyle = '#1e160e'
    ctx.fillRect(0, 0, w, h)

    // Layered wall texture
    for (let i = 0; i < 8000; i++) {
      const x = Math.random() * w
      const y = Math.random() * h
      const b = Math.random() * 25
      ctx.fillStyle = `rgba(${35 + b}, ${25 + b}, ${18 + b}, ${0.3 + Math.random() * 0.4})`
      ctx.fillRect(x, y, 1 + Math.random() * 4, 1 + Math.random() * 3)
    }

    // Larger rock patches
    for (let i = 0; i < 15; i++) {
      const x = Math.random() * w
      const y = Math.random() * h
      const r = 20 + Math.random() * 60
      ctx.fillStyle = `rgba(${30 + Math.random() * 20}, ${22 + Math.random() * 15}, ${15 + Math.random() * 10}, 0.15)`
      ctx.beginPath()
      ctx.ellipse(x, y, r, r * 0.6, Math.random() * Math.PI, 0, Math.PI * 2)
      ctx.fill()
    }

    // Cracks
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'
    ctx.lineWidth = 0.8
    for (let i = 0; i < 12; i++) {
      ctx.beginPath()
      let cx = Math.random() * w
      let cy = Math.random() * h
      ctx.moveTo(cx, cy)
      for (let j = 0; j < 6; j++) {
        cx += (Math.random() - 0.5) * 100
        cy += (Math.random() - 0.5) * 70
        ctx.lineTo(cx, cy)
      }
      ctx.stroke()
    }
  }, [])

  const drawAnimals = useCallback((ctx: CanvasRenderingContext2D, w: number, h: number) => {
    // Pre-drawn cave paintings that appear from the start
    const ochre = '#a0522d'
    const darkOchre = '#6b3a2a'
    const redOchre = '#8b3a1a'

    // Large bison, center-left
    drawBison(ctx, w * 0.3, h * 0.35, 1.2, ochre, false)
    // Second bison, running right
    drawBison(ctx, w * 0.65, h * 0.3, 0.9, darkOchre, true)
    // Deer, upper right
    drawDeer(ctx, w * 0.75, h * 0.25, 0.8, redOchre, false)
    // Horse, lower area
    drawHorse(ctx, w * 0.45, h * 0.55, 1.0, ochre, false)
    // Small horse, far
    drawHorse(ctx, w * 0.2, h * 0.5, 0.5, darkOchre, true)
    // Small deer
    drawDeer(ctx, w * 0.55, h * 0.2, 0.5, '#8b6914', true)

    // Scattered handprints as part of the cave art
    const preHandprints = [
      { x: w * 0.12, y: h * 0.3, color: '#8B4513', scale: 0.7, rotation: -0.2 },
      { x: w * 0.85, y: h * 0.45, color: '#CD853F', scale: 0.8, rotation: 0.1 },
      { x: w * 0.08, y: h * 0.65, color: '#D2691E', scale: 0.6, rotation: -0.4 },
      { x: w * 0.9, y: h * 0.2, color: '#A0522D', scale: 0.65, rotation: 0.3 },
      { x: w * 0.5, y: h * 0.72, color: '#c4713a', scale: 0.55, rotation: -0.1 },
    ]
    preHandprints.forEach(hp => {
      drawHandprint(ctx, hp.x, hp.y, hp.color, hp.scale, hp.rotation, 0.6)
    })
  }, [drawBison, drawDeer, drawHorse, drawHandprint])

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    drawScene(ctx, canvas.width, canvas.height)

    // Draw animals with GSAP fade-in
    if (!animalsDrawnRef.current) {
      animalsDrawnRef.current = true
      const proxy = { opacity: 0 }
      gsap.to(proxy, {
        opacity: 1,
        duration: 2,
        delay: 0.5,
        ease: 'power2.out',
        onUpdate: () => {
          drawScene(ctx, canvas.width, canvas.height)
          ctx.globalAlpha = proxy.opacity
          drawAnimals(ctx, canvas.width, canvas.height)
          ctx.globalAlpha = 1
          // Redraw existing user handprints
          handprintsRef.current.forEach(hp => {
            drawHandprint(ctx, hp.x, hp.y, hp.color, hp.scale, hp.rotation, 0.7)
          })
        },
      })
    }

    gsap.fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, delay: 1, ease: 'power2.out' })
    gsap.fromTo(yearRef.current, { opacity: 0 }, { opacity: 0.6, duration: 1, delay: 1.5 })

    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.12) return

      const handprint = {
        x: e.clientX,
        y: e.clientY,
        color: HANDPRINT_COLORS[Math.floor(Math.random() * HANDPRINT_COLORS.length)],
        scale: 0.4 + Math.random() * 0.5,
        rotation: (Math.random() - 0.5) * 0.6,
      }
      if (handprintsRef.current.length >= 60) {
        handprintsRef.current.shift()
      }
      handprintsRef.current.push(handprint)

      const proxy = { opacity: 0, s: 0 }
      gsap.to(proxy, {
        opacity: 0.7,
        s: 1,
        duration: 0.6,
        ease: 'power2.out',
        onUpdate: () => {
          drawScene(ctx, canvas.width, canvas.height)
          drawAnimals(ctx, canvas.width, canvas.height)
          handprintsRef.current.forEach(hp => {
            const isLatest = hp === handprint
            drawHandprint(
              ctx, hp.x, hp.y, hp.color,
              isLatest ? hp.scale * proxy.s : hp.scale,
              hp.rotation,
              isLatest ? proxy.opacity : 0.7
            )
          })
        },
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      gsap.killTweensOf(titleRef.current)
      gsap.killTweensOf(yearRef.current)
      handprintsRef.current = []
    }
  }, [drawScene, drawAnimals, drawHandprint])

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Torchlight vignette — warm edges */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 70% 60% at 50% 50%, transparent 10%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.85) 100%)
          `,
        }}
      />

      {/* Flickering torchlight glow at edges */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 80%, rgba(255,100,0,0.04) 0%, transparent 40%)',
          animation: 'torchFlicker 3s ease-in-out infinite alternate',
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10">
        <div ref={titleRef} style={{ opacity: 0 }}>
          <h2 className="text-5xl md:text-7xl font-light text-amber-100/80 tracking-wider mb-4"
              style={{ fontFamily: 'Cinzel, Georgia, serif', textShadow: '0 0 30px rgba(255,140,0,0.2)' }}>
            Cave Paintings
          </h2>
        </div>
        <div ref={yearRef} style={{ opacity: 0 }}>
          <p className="text-xl text-amber-200/50 tracking-[0.5em] uppercase">~40,000 BCE</p>
        </div>
        <p className="text-amber-100/25 mt-8 text-sm tracking-widest uppercase">
          Move your mouse to leave your mark
        </p>
      </div>

      <style>{`
        @keyframes torchFlicker {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.7; }
        }
      `}</style>
    </div>
  )
}

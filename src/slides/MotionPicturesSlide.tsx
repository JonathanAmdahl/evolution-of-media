import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

// Walking figure poses — simplified stick figure animation frames
const WALK_POSES = [
  // Each pose: [leftArm, rightArm, leftLeg, rightLeg] angles in degrees
  { lArm: -20, rArm: 20, lLeg: -15, rLeg: 25, lKnee: 0, rKnee: -10 },
  { lArm: -10, rArm: 10, lLeg: -5, rLeg: 15, lKnee: -5, rKnee: -5 },
  { lArm: 0, rArm: 0, lLeg: 5, rLeg: 5, lKnee: 0, rKnee: 0 },
  { lArm: 10, rArm: -10, lLeg: 15, rLeg: -5, lKnee: -5, rKnee: -5 },
  { lArm: 20, rArm: -20, lLeg: 25, rLeg: -15, lKnee: -10, rKnee: 0 },
  { lArm: 10, rArm: -10, lLeg: 15, rLeg: -5, lKnee: -5, rKnee: -5 },
  { lArm: 0, rArm: 0, lLeg: 5, rLeg: 5, lKnee: 0, rKnee: 0 },
  { lArm: -10, rArm: 10, lLeg: -5, rLeg: 15, lKnee: -5, rKnee: -5 },
]

function WalkingFigure({ pose }: { pose: typeof WALK_POSES[0] }) {
  const s = 0.8 // scale
  return (
    <svg width={50 * s} height={70 * s} viewBox="0 0 50 70" style={{ overflow: 'visible' }}>
      {/* Head */}
      <circle cx="25" cy="10" r="6" fill="rgba(180,160,120,0.8)" />
      {/* Torso */}
      <line x1="25" y1="16" x2="25" y2="38" stroke="rgba(180,160,120,0.8)" strokeWidth="3" strokeLinecap="round" />
      {/* Left arm */}
      <line x1="25" y1="20" x2={25 + Math.sin(pose.lArm * Math.PI / 180) * 14} y2={20 + Math.cos(pose.lArm * Math.PI / 180) * 14}
            stroke="rgba(180,160,120,0.7)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Right arm */}
      <line x1="25" y1="20" x2={25 + Math.sin(pose.rArm * Math.PI / 180) * 14} y2={20 + Math.cos(pose.rArm * Math.PI / 180) * 14}
            stroke="rgba(180,160,120,0.7)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Left leg (thigh) */}
      <line x1="25" y1="38"
            x2={25 + Math.sin(pose.lLeg * Math.PI / 180) * 14}
            y2={38 + Math.cos(pose.lLeg * Math.PI / 180) * 14}
            stroke="rgba(180,160,120,0.8)" strokeWidth="3" strokeLinecap="round" />
      {/* Left leg (shin) */}
      <line x1={25 + Math.sin(pose.lLeg * Math.PI / 180) * 14}
            y1={38 + Math.cos(pose.lLeg * Math.PI / 180) * 14}
            x2={25 + Math.sin(pose.lLeg * Math.PI / 180) * 14 + Math.sin(pose.lKnee * Math.PI / 180) * 12}
            y2={38 + Math.cos(pose.lLeg * Math.PI / 180) * 14 + Math.cos(pose.lKnee * Math.PI / 180) * 12}
            stroke="rgba(180,160,120,0.7)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Right leg (thigh) */}
      <line x1="25" y1="38"
            x2={25 + Math.sin(pose.rLeg * Math.PI / 180) * 14}
            y2={38 + Math.cos(pose.rLeg * Math.PI / 180) * 14}
            stroke="rgba(180,160,120,0.8)" strokeWidth="3" strokeLinecap="round" />
      {/* Right leg (shin) */}
      <line x1={25 + Math.sin(pose.rLeg * Math.PI / 180) * 14}
            y1={38 + Math.cos(pose.rLeg * Math.PI / 180) * 14}
            x2={25 + Math.sin(pose.rLeg * Math.PI / 180) * 14 + Math.sin(pose.rKnee * Math.PI / 180) * 12}
            y2={38 + Math.cos(pose.rLeg * Math.PI / 180) * 14 + Math.cos(pose.rKnee * Math.PI / 180) * 12}
            stroke="rgba(180,160,120,0.7)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function MotionPicturesSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)
  const projectorRef = useRef<HTMLDivElement>(null)
  const flickerRef = useRef<HTMLDivElement>(null)
  const [frameIndex, setFrameIndex] = useState(0)

  useEffect(() => {
    const tl = gsap.timeline()

    // Projector light cone
    tl.fromTo(projectorRef.current,
      { opacity: 0, scaleX: 0 },
      { opacity: 0.4, scaleX: 1, duration: 1.2, ease: 'power2.out' },
    )

    // Film strip scrolls
    tl.to(stripRef.current, {
      y: '-50%',
      duration: 12,
      ease: 'linear',
      repeat: -1,
    }, '<')

    // Flicker
    gsap.to(flickerRef.current, {
      opacity: 0.1,
      duration: 0.06,
      repeat: -1,
      yoyo: true,
      ease: 'steps(1)',
    })

    // Animate the figure in each frame
    const frameLoop = setInterval(() => {
      setFrameIndex(prev => (prev + 1) % WALK_POSES.length)
    }, 120)

    return () => {
      tl.kill()
      clearInterval(frameLoop)
    }
  }, [])

  const frames = Array.from({ length: 12 })

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#0a0805' }}>

      {/* Projector light cone */}
      <div ref={projectorRef} className="absolute pointer-events-none"
           style={{
             width: '50vw', height: '85vh',
             left: '25vw', top: '5vh',
             background: `linear-gradient(180deg,
               rgba(255,255,200,0.01) 0%,
               rgba(255,255,200,0.04) 30%,
               rgba(255,255,200,0.06) 50%,
               rgba(255,255,200,0.04) 70%,
               rgba(255,255,200,0.01) 100%)`,
             clipPath: 'polygon(44% 0%, 56% 0%, 85% 100%, 15% 100%)',
             opacity: 0,
           }} />

      {/* Film strip */}
      <div className="relative overflow-hidden" style={{ width: '28vmin', height: '72vh' }}>
        <div ref={stripRef} className="absolute w-full"
             style={{ background: '#1a1508' }}>
          {frames.map((_, i) => (
            <div key={i} className="relative" style={{ width: '100%', aspectRatio: '1/0.75', borderBottom: '1px solid rgba(60,50,30,0.5)' }}>
              {/* Sprocket holes */}
              <div className="absolute left-0.5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                <div className="w-2.5 h-3.5 rounded-sm bg-black/80 border border-gray-700/30" />
              </div>
              <div className="absolute right-0.5 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                <div className="w-2.5 h-3.5 rounded-sm bg-black/80 border border-gray-700/30" />
              </div>

              {/* Frame content — sepia toned */}
              <div className="absolute left-5 right-5 top-1 bottom-1 overflow-hidden flex items-center justify-center"
                   style={{
                     background: `linear-gradient(${170 + i * 5}deg,
                       rgba(${55 + i * 4}, ${45 + i * 3}, ${28 + i * 2}, 0.95) 0%,
                       rgba(${45 + i * 3}, ${38 + i * 2}, ${22 + i}, 0.95) 100%)`,
                     border: '1px solid rgba(80,65,35,0.4)',
                   }}>
                {/* Walking figure in this frame — offset pose per frame */}
                <WalkingFigure pose={WALK_POSES[(i + frameIndex) % WALK_POSES.length]} />

                {/* Film grain */}
                <div className="absolute inset-0 pointer-events-none opacity-20"
                     style={{
                       backgroundImage: `url("data:image/svg+xml,%3Csvg width='4' height='4' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='1' height='1' x='${i % 3}' y='${i % 2}' fill='%23000' opacity='0.3'/%3E%3C/svg%3E")`,
                       backgroundSize: '4px 4px',
                     }} />

                {/* Frame number */}
                <div className="absolute bottom-0.5 right-1 text-amber-200/20 text-[8px] font-mono">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Film flicker overlay */}
      <div ref={flickerRef} className="absolute inset-0 pointer-events-none"
           style={{ background: 'rgba(255,255,200,0.03)', opacity: 0 }} />

      {/* Dramatic vignette */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ boxShadow: 'inset 0 0 200px rgba(0,0,0,0.9), inset 0 0 60px rgba(0,0,0,0.5)' }} />

      {/* Title */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-amber-100/70 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Motion Pictures
        </h2>
        <p className="text-amber-200/40 tracking-[0.5em] text-sm uppercase">1895</p>
        <p className="text-amber-100/25 mt-4 text-xs tracking-widest">Images learn to move</p>
      </div>
    </div>
  )
}

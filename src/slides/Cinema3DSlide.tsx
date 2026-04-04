import { useRef } from 'react'
import { useMousePosition } from '@/hooks/useMousePosition'
import type { SlideProps } from '@/types/slide'

export default function Cinema3DSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouse = useMousePosition()

  const offsetX = (mouse.normalizedX - 0.5) * 30
  const offsetY = (mouse.normalizedY - 0.5) * 15

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#06060f' }}>

      {/* Movie theater ambient glow */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(20,20,40,0.5) 0%, transparent 60%)' }} />

      {/* Cinema screen area */}
      <div className="relative" style={{ width: '75vmin', height: '50vmin' }}>

        {/* Screen border */}
        <div className="absolute -inset-3 rounded"
             style={{
               background: 'linear-gradient(180deg, #1a1a2a 0%, #0a0a14 100%)',
               boxShadow: '0 0 60px rgba(0,0,0,0.8)',
             }} />

        {/* The 3D scene content */}
        <div className="absolute inset-0 overflow-hidden rounded" style={{ background: '#0a0a14' }}>

          {/* RED layer (left eye) — entire scene shifted left */}
          <div className="absolute inset-0"
               style={{
                 transform: `translate(${-6 + offsetX * 0.3}px, ${offsetY * 0.15}px)`,
                 mixBlendMode: 'screen',
               }}>
            {/* Star field */}
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={`rs-${i}`} className="absolute rounded-full"
                   style={{
                     width: 1 + Math.random() * 2, height: 1 + Math.random() * 2,
                     left: `${Math.random() * 100}%`, top: `${Math.random() * 60}%`,
                     background: `rgba(255,0,0,${0.2 + Math.random() * 0.3})`,
                   }} />
            ))}
            {/* Mountains */}
            <svg className="absolute bottom-[20%] left-0 right-0" viewBox="0 0 100 30" style={{ height: '25%' }} preserveAspectRatio="none">
              <polygon points="0,30 15,5 30,15 45,2 60,12 75,4 90,10 100,8 100,30" fill="rgba(255,0,0,0.35)" />
            </svg>
            {/* Foreground objects */}
            <div className="absolute" style={{ bottom: '15%', left: '20%', width: '12%', height: '20%', borderRadius: '50% 50% 0 0', background: 'rgba(255,0,0,0.3)' }} />
            <div className="absolute" style={{ bottom: '12%', right: '25%', width: '8%', height: '28%', borderRadius: '30% 30% 0 0', background: 'rgba(255,0,0,0.25)' }} />
            {/* Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div style={{ fontSize: 'clamp(3rem, 10vmin, 7rem)', fontWeight: 700, color: 'rgba(255,0,0,0.55)', letterSpacing: '0.05em' }}>3D</div>
                <div style={{ fontSize: 'clamp(1rem, 3vmin, 2rem)', letterSpacing: '0.8em', color: 'rgba(255,0,0,0.4)', fontWeight: 300 }}>CINEMA</div>
              </div>
            </div>
          </div>

          {/* CYAN layer (right eye) — shifted right */}
          <div className="absolute inset-0"
               style={{
                 transform: `translate(${6 + offsetX * 0.5}px, ${offsetY * 0.2}px)`,
                 mixBlendMode: 'screen',
               }}>
            {/* Star field */}
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={`cs-${i}`} className="absolute rounded-full"
                   style={{
                     width: 1 + Math.random() * 2, height: 1 + Math.random() * 2,
                     left: `${Math.random() * 100}%`, top: `${Math.random() * 60}%`,
                     background: `rgba(0,255,255,${0.2 + Math.random() * 0.3})`,
                   }} />
            ))}
            {/* Mountains */}
            <svg className="absolute bottom-[20%] left-0 right-0" viewBox="0 0 100 30" style={{ height: '25%' }} preserveAspectRatio="none">
              <polygon points="0,30 15,5 30,15 45,2 60,12 75,4 90,10 100,8 100,30" fill="rgba(0,255,255,0.35)" />
            </svg>
            {/* Foreground objects */}
            <div className="absolute" style={{ bottom: '15%', left: '20%', width: '12%', height: '20%', borderRadius: '50% 50% 0 0', background: 'rgba(0,255,255,0.3)' }} />
            <div className="absolute" style={{ bottom: '12%', right: '25%', width: '8%', height: '28%', borderRadius: '30% 30% 0 0', background: 'rgba(0,255,255,0.25)' }} />
            {/* Text */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div style={{ fontSize: 'clamp(3rem, 10vmin, 7rem)', fontWeight: 700, color: 'rgba(0,255,255,0.55)', letterSpacing: '0.05em' }}>3D</div>
                <div style={{ fontSize: 'clamp(1rem, 3vmin, 2rem)', letterSpacing: '0.8em', color: 'rgba(0,255,255,0.4)', fontWeight: 300 }}>CINEMA</div>
              </div>
            </div>
          </div>

          {/* Depth parallax floating objects — different layers respond differently to mouse */}
          {[
            { depth: 1, left: 15, top: 25, size: 6, shape: 'circle' },
            { depth: 2, left: 70, top: 15, size: 4, shape: 'circle' },
            { depth: 3, left: 40, top: 60, size: 8, shape: 'rect' },
            { depth: 1.5, left: 80, top: 55, size: 5, shape: 'circle' },
            { depth: 2.5, left: 25, top: 70, size: 3, shape: 'circle' },
          ].map((obj, i) => (
            <div key={i} className="absolute pointer-events-none"
                 style={{
                   left: `${obj.left}%`, top: `${obj.top}%`,
                   width: `${obj.size}vmin`, height: `${obj.size}vmin`,
                   borderRadius: obj.shape === 'circle' ? '50%' : '4px',
                   transform: `translate(${offsetX * obj.depth * 0.5}px, ${offsetY * obj.depth * 0.4}px)`,
                   boxShadow: `${obj.depth * 3}px 0 0 rgba(0,255,255,0.15), ${-obj.depth * 3}px 0 0 rgba(255,0,0,0.15)`,
                   border: '1px solid rgba(255,255,255,0.06)',
                 }} />
          ))}
        </div>
      </div>

      {/* 3D glasses icon */}
      <div className="absolute top-10 right-10 flex items-center gap-1 opacity-40">
        <div className="w-10 h-7 rounded border-2 border-red-500 bg-red-500/15" />
        <div className="w-4 h-2 bg-white/20 rounded-full" />
        <div className="w-10 h-7 rounded border-2 border-cyan-400 bg-cyan-400/15" />
      </div>

      {/* Title */}
      <div className="absolute bottom-14 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-6xl font-light tracking-wider mb-3"
            style={{
              fontFamily: 'Cinzel, Georgia, serif',
              textShadow: '4px 0 rgba(0,255,255,0.4), -4px 0 rgba(255,0,0,0.4)',
              color: 'rgba(255,255,255,0.7)',
            }}>
          3D Cinema
        </h2>
        <p className="text-pink-300/30 tracking-[0.5em] text-sm uppercase">1950s – 2009</p>
        <p className="text-white/20 mt-3 text-xs tracking-widest">Move your mouse for depth</p>
      </div>
    </div>
  )
}

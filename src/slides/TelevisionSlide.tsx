import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { SlideProps } from '@/types/slide'

const CHANNELS = [
  { label: 'CH 3', bg: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)', content: 'NEWS' },
  { label: 'CH 7', bg: 'linear-gradient(135deg, #2d1b69 0%, #11001c 100%)', content: 'VARIETY' },
  { label: 'CH 12', bg: 'linear-gradient(135deg, #0f3443 0%, #34e89e 100%)', content: 'SPORTS' },
]

export default function TelevisionSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const screenRef = useRef<HTMLDivElement>(null)
  const scanlinesRef = useRef<HTMLDivElement>(null)
  const [channel, setChannel] = useState(0)
  const [isStatic, setIsStatic] = useState(false)

  useEffect(() => {

    // CRT power on
    const tl = gsap.timeline()
    tl.fromTo(screenRef.current,
      { scaleY: 0.01, scaleX: 0.8 },
      { scaleY: 1, scaleX: 1, duration: 0.5, ease: 'power4.out' },
    )

    return () => { tl.kill() }
  }, [])

  const switchChannel = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsStatic(true)
    setTimeout(() => {
      setChannel(prev => (prev + 1) % CHANNELS.length)
      setIsStatic(false)
    }, 200)
  }

  const currentChannel = CHANNELS[channel]

  return (
    <div ref={containerRef} className="relative flex items-center justify-center"
         style={{ background: '#1a1510', width: '100vw', height: '100vh' }}>

      {/* TV Set body */}
      <div className="relative" style={{ width: '55vmin', height: '50vmin' }}>
        {/* TV cabinet */}
        <div className="absolute -inset-6 rounded-lg"
             style={{
               background: 'linear-gradient(180deg, #5a4a3a 0%, #3a2a1a 100%)',
               borderRadius: '12px',
             }}>
          {/* Wood grain */}
          <div className="absolute inset-0 rounded-lg opacity-20"
               style={{
                 backgroundImage: 'repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(0,0,0,0.1) 3px, rgba(0,0,0,0.1) 4px)',
               }} />
        </div>

        {/* Dials */}
        <div className="absolute -right-3 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-10">
          <button onClick={switchChannel}
                  className="w-6 h-6 rounded-full bg-gray-600 border-2 border-gray-500 cursor-pointer
                             hover:bg-gray-500 transition-colors"
                  title="Change channel" />
          <div className="w-5 h-5 rounded-full bg-gray-700 border border-gray-600" />
        </div>

        {/* Screen with CRT effects */}
        <div ref={screenRef} className="relative w-full h-full overflow-hidden rounded-lg"
             style={{
               borderRadius: '8px / 12px',
               boxShadow: 'inset 0 0 60px rgba(0,0,0,0.5), 0 0 20px rgba(57,255,20,0.05)',
             }}>

          {/* Screen content */}
          <div className="absolute inset-0 flex items-center justify-center"
               style={{ background: currentChannel.bg }}>
            {isStatic ? (
              <div className="w-full h-full" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='4' height='4' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='2' height='2' fill='%23fff' opacity='0.5'/%3E%3Crect x='2' y='2' width='2' height='2' fill='%23fff' opacity='0.3'/%3E%3C/svg%3E")`,
                backgroundSize: '4px 4px',
                animation: 'staticNoise 0.1s steps(5) infinite',
              }} />
            ) : (
              <div className="text-center">
                <p className="text-green-400/60 text-3xl font-mono mb-2">{currentChannel.label}</p>
                <p className="text-white/40 text-6xl font-bold tracking-wider">{currentChannel.content}</p>
              </div>
            )}
          </div>

          {/* Scanlines */}
          <div ref={scanlinesRef} className="absolute inset-0 pointer-events-none"
               style={{
                 backgroundImage: 'repeating-linear-gradient(0deg, transparent 0px, transparent 1px, rgba(0,0,0,0.15) 1px, rgba(0,0,0,0.15) 2px)',
                 backgroundSize: '100% 2px',
               }} />

          {/* Barrel distortion simulation */}
          <div className="absolute inset-0 pointer-events-none"
               style={{
                 boxShadow: 'inset 0 0 80px rgba(0,0,0,0.6)',
                 borderRadius: '8px',
               }} />

          {/* Phosphor glow */}
          <div className="absolute inset-0 pointer-events-none"
               style={{
                 background: 'radial-gradient(ellipse at 50% 50%, transparent 50%, rgba(0,0,0,0.4) 100%)',
               }} />
        </div>
      </div>

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-green-400/50 tracking-wider mb-3"
            style={{ fontFamily: 'Georgia, serif' }}>
          Television
        </h2>
        <p className="text-green-300/30 tracking-[0.5em] text-sm uppercase">1950s</p>
        <p className="text-green-400/20 mt-3 text-xs tracking-widest">Click the dial to change channels</p>
      </div>

      <style>{`
        @keyframes staticNoise {
          0% { transform: translate(0, 0); }
          20% { transform: translate(-2px, 1px); }
          40% { transform: translate(1px, -1px); }
          60% { transform: translate(-1px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  )
}

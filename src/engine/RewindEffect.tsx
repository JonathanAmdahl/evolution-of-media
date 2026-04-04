import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { usePresentationStore } from '@/stores/presentationStore'
import { slides } from '@/slides'

const SLIDE_SNAPSHOTS = slides.map((s) => ({
  title: s.title,
  year: s.year,
  bg: s.bgColor,
  accent: s.accentColor,
}))

export function RewindEffect() {
  const { isRewinding, setRewinding, setHasStarted } = usePresentationStore()
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleIndex, setVisibleIndex] = useState(SLIDE_SNAPSHOTS.length - 1)
  const [blurAmount, setBlurAmount] = useState(0)
  const [filmOffset, setFilmOffset] = useState(0)
  const [showSprockets, setShowSprockets] = useState(false)

  useEffect(() => {
    if (!isRewinding) return

    const total = SLIDE_SNAPSHOTS.length
    const durations: number[] = []

    // Speed curve: slow start → fast middle → slow end
    for (let i = 0; i < total; i++) {
      const t = i / (total - 1)
      const speed = 0.06 + 0.18 * Math.sin(t * Math.PI)
      durations.push(speed)
    }

    let elapsed = 0
    const totalDuration = durations.reduce((a, b) => a + b, 0)

    setShowSprockets(true)

    const tl = gsap.timeline({
      onComplete: () => {
        setBlurAmount(0)
        setVisibleIndex(0)
        setShowSprockets(false)
        setFilmOffset(0)
        setRewinding(false)
        setHasStarted(true)
        usePresentationStore.getState().goToSlide(1)
      },
    })

    // Animate the film strip offset for continuous scrolling feel
    tl.to({ val: 0 }, {
      val: total * 100,
      duration: totalDuration,
      ease: 'power2.inOut',
      onUpdate: function () {
        setFilmOffset(this.targets()[0].val)
      },
    }, 0)

    // Chain each slide flash
    for (let i = 0; i < total; i++) {
      const slideIdx = total - 1 - i
      const dur = durations[i]
      elapsed += dur

      tl.call(() => {
        setVisibleIndex(slideIdx)
        const progress = elapsed / totalDuration
        const blur = Math.sin(progress * Math.PI) * 16
        setBlurAmount(blur)
      }, [], elapsed - dur)
    }

    tl.call(() => setBlurAmount(0))

    return () => { tl.kill() }
  }, [isRewinding, setRewinding, setHasStarted])

  if (!isRewinding) return null

  const snap = SLIDE_SNAPSHOTS[visibleIndex]

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* Film strip frame — sprocket holes on sides */}
      {showSprockets && (
        <>
          {/* Left sprockets */}
          <div style={{
            position: 'absolute', left: 0, top: 0, bottom: 0, width: '4%',
            background: '#111',
            zIndex: 10,
            overflow: 'hidden',
          }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={`l-${i}`} style={{
                position: 'absolute',
                left: '50%', transform: 'translateX(-50%)',
                top: `${(i * 50 - (filmOffset % 50))}px`,
                width: '60%', height: '20px',
                borderRadius: '3px',
                background: '#000',
                border: '1px solid #333',
              }} />
            ))}
          </div>
          {/* Right sprockets */}
          <div style={{
            position: 'absolute', right: 0, top: 0, bottom: 0, width: '4%',
            background: '#111',
            zIndex: 10,
            overflow: 'hidden',
          }}>
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={`r-${i}`} style={{
                position: 'absolute',
                left: '50%', transform: 'translateX(-50%)',
                top: `${(i * 50 - (filmOffset % 50))}px`,
                width: '60%', height: '20px',
                borderRadius: '3px',
                background: '#000',
                border: '1px solid #333',
              }} />
            ))}
          </div>
          {/* Film frame border lines */}
          <div style={{
            position: 'absolute', left: '4%', top: 0, bottom: 0, width: '1px',
            background: '#333', zIndex: 10,
          }} />
          <div style={{
            position: 'absolute', right: '4%', top: 0, bottom: 0, width: '1px',
            background: '#333', zIndex: 10,
          }} />
        </>
      )}

      {/* Current snapshot — the "frame" content */}
      <div
        style={{
          position: 'absolute',
          left: '4%', right: '4%', top: 0, bottom: 0,
          background: snap.bg,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          filter: `blur(${blurAmount}px)`,
          transition: 'filter 0.04s linear',
        }}
      >
        {/* Frame number / countdown feel */}
        <div style={{
          position: 'absolute', top: '8%', right: '8%',
          fontSize: 'clamp(1rem, 3vw, 2rem)',
          fontFamily: 'monospace',
          color: snap.accent,
          opacity: 0.3,
        }}>
          {visibleIndex + 1}
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 6vw, 5rem)',
            color: snap.accent,
            opacity: 0.8,
            fontFamily: 'Cinzel, Georgia, serif',
            fontWeight: 300,
            letterSpacing: '0.1em',
            marginBottom: '0.5rem',
            textShadow: `0 0 30px ${snap.accent}33`,
          }}
        >
          {snap.title}
        </h2>
        {snap.year && (
          <p style={{
            color: snap.accent,
            opacity: 0.4,
            fontSize: '1rem',
            letterSpacing: '0.5em',
            fontFamily: 'monospace',
          }}>
            {snap.year}
          </p>
        )}
      </div>

      {/* Motion blur vertical streaks */}
      {blurAmount > 3 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: `repeating-linear-gradient(180deg,
              transparent 0px,
              rgba(255,255,255,${blurAmount * 0.003}) ${2 + blurAmount * 0.5}px,
              transparent ${4 + blurAmount}px)`,
          }}
        />
      )}

      {/* Film grain overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        pointerEvents: 'none',
        opacity: 0.15,
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='6' height='6' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='1' height='1' x='${Math.random() * 4}' y='${Math.random() * 4}' fill='%23fff' opacity='0.4'/%3E%3C/svg%3E")`,
        animation: 'grainShift 0.08s steps(4) infinite',
      }} />

      {/* Light burst at the end */}
      {visibleIndex <= 2 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            background: 'radial-gradient(circle at 50% 50%, rgba(255,240,200,0.5) 0%, transparent 50%)',
            opacity: visibleIndex === 0 ? 1 : visibleIndex === 1 ? 0.6 : 0.3,
            transition: 'opacity 0.1s',
          }}
        />
      )}

      <style>{`
        @keyframes grainShift {
          0% { transform: translate(0, 0); }
          25% { transform: translate(-1px, 1px); }
          50% { transform: translate(1px, -1px); }
          75% { transform: translate(-1px, -1px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  )
}

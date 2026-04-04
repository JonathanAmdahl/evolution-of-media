import { useRef } from 'react'
import { motion } from 'framer-motion'
import type { SlideProps } from '@/types/slide'

const PHONES = [
  {
    year: '2000', res: '0.3MP', width: 52, height: 80, borderRadius: 8,
    screenInset: 14, screenBottom: 24, antenna: true, pixelated: true,
    screenHue: 90, bezel: '#4a4a5a',
  },
  {
    year: '2005', res: '2MP', width: 56, height: 100, borderRadius: 10,
    screenInset: 12, screenBottom: 28, antenna: false, pixelated: true,
    screenHue: 200, bezel: '#3a3a4a',
  },
  {
    year: '2010', res: '5MP', width: 64, height: 120, borderRadius: 12,
    screenInset: 6, screenBottom: 16, antenna: false, pixelated: false,
    screenHue: 160, bezel: '#1a1a1a',
  },
  {
    year: '2015', res: '12MP', width: 68, height: 130, borderRadius: 14,
    screenInset: 3, screenBottom: 3, antenna: false, pixelated: false,
    screenHue: 190, bezel: '#0f0f0f', notch: true,
  },
  {
    year: '2020', res: '48MP', width: 72, height: 150, borderRadius: 18,
    screenInset: 2, screenBottom: 2, antenna: false, pixelated: false,
    screenHue: 260, bezel: '#0a0a0a', notch: true, cameraIsland: true,
  },
  {
    year: '2024', res: '200MP', width: 74, height: 158, borderRadius: 22,
    screenInset: 1, screenBottom: 1, antenna: false, pixelated: false,
    screenHue: 300, bezel: '#050510', dynamicIsland: true, cameraIsland: true,
  },
]

export default function PhoneCameraSlide(_props: SlideProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
         style={{ background: '#0c0c0c' }}>

      {/* Evolution timeline line */}
      <div className="absolute" style={{
        top: '55%', left: '8%', right: '8%', height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(255,107,53,0.15) 10%, rgba(255,107,53,0.15) 90%, transparent)',
      }} />

      <div className="flex items-end gap-6 md:gap-10 lg:gap-14">
        {PHONES.map((phone, i) => (
          <motion.div
            key={phone.year}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: i * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex flex-col items-center"
          >
            {/* Phone body */}
            <div className="relative"
                 style={{
                   width: phone.width,
                   height: phone.height,
                   borderRadius: phone.borderRadius,
                   background: phone.bezel,
                   boxShadow: `
                     0 0 ${8 + i * 4}px rgba(255, 107, 53, ${0.03 + i * 0.02}),
                     0 4px 20px rgba(0,0,0,0.5),
                     inset 0 1px 0 rgba(255,255,255,${0.05 + i * 0.02})
                   `,
                   border: `1px solid rgba(255,255,255,${0.03 + i * 0.01})`,
                 }}>

              {/* Antenna for old phones */}
              {phone.antenna && (
                <div style={{
                  position: 'absolute', top: -12, left: '40%',
                  width: 3, height: 14, borderRadius: 2,
                  background: '#555',
                }} />
              )}

              {/* Screen */}
              <div className="absolute overflow-hidden"
                   style={{
                     top: phone.screenInset,
                     left: phone.screenInset,
                     right: phone.screenInset,
                     bottom: phone.screenBottom,
                     borderRadius: Math.max(phone.borderRadius - phone.screenInset - 1, 2),
                     background: `linear-gradient(${140 + i * 20}deg,
                       hsl(${phone.screenHue}, ${25 + i * 8}%, ${18 + i * 6}%) 0%,
                       hsl(${phone.screenHue + 30}, ${30 + i * 6}%, ${25 + i * 5}%) 60%,
                       hsl(${phone.screenHue + 60}, ${20 + i * 5}%, ${15 + i * 4}%) 100%)`,
                   }}>

                {/* Screen content — improves with time */}
                {phone.pixelated && (
                  <div className="absolute inset-0"
                       style={{
                         backgroundImage: `repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(0,0,0,0.25) 3px, rgba(0,0,0,0.25) 4px),
                           repeating-linear-gradient(90deg, transparent 0px, transparent 3px, rgba(0,0,0,0.25) 3px, rgba(0,0,0,0.25) 4px)`,
                       }} />
                )}

                {/* Photo icon hint on screen */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="opacity-20" style={{ fontSize: 12 + i * 2 }}>
                    {i < 2 ? '' : i < 4 ? '📷' : ''}
                  </div>
                </div>

                {/* Screen reflection */}
                <div className="absolute inset-0 pointer-events-none"
                     style={{
                       background: `linear-gradient(135deg, rgba(255,255,255,${0.03 + i * 0.01}) 0%, transparent 50%)`,
                     }} />
              </div>

              {/* Home button for older phones */}
              {phone.screenBottom > 10 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2"
                     style={{
                       width: phone.width * 0.2,
                       height: phone.width * 0.2,
                       borderRadius: '50%',
                       border: '1px solid rgba(255,255,255,0.08)',
                       background: 'rgba(255,255,255,0.02)',
                     }} />
              )}

              {/* Notch */}
              {phone.notch && !phone.dynamicIsland && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2"
                     style={{
                       width: '40%', height: 6,
                       background: phone.bezel,
                       borderRadius: '0 0 8px 8px',
                       zIndex: 2,
                     }} />
              )}

              {/* Dynamic Island */}
              {phone.dynamicIsland && (
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2"
                     style={{
                       width: '28%', height: 8,
                       background: '#000',
                       borderRadius: 10,
                       zIndex: 2,
                     }} />
              )}

              {/* Camera island on back (shown as subtle detail at top) */}
              {phone.cameraIsland && (
                <div className="absolute"
                     style={{
                       top: phone.screenInset + 4,
                       left: phone.screenInset + 4,
                       width: 12, height: 12,
                       borderRadius: '50%',
                       border: '1px solid rgba(255,255,255,0.1)',
                       background: 'rgba(0,0,0,0.3)',
                     }} />
              )}
            </div>

            {/* Labels */}
            <div className="mt-4 text-center">
              <p className="text-orange-300/60 text-sm font-mono tracking-wide">{phone.year}</p>
              <p className="text-orange-200/25 text-xs mt-0.5">{phone.res}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Title */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
        <h2 className="text-5xl md:text-7xl font-light text-orange-200/60 tracking-wider mb-3"
            style={{ fontFamily: 'Cinzel, Georgia, serif' }}>
          Phone Camera
        </h2>
        <p className="text-orange-300/30 tracking-[0.5em] text-sm uppercase">2000s</p>
        <p className="text-orange-200/20 mt-3 text-xs tracking-widest">A camera in every pocket</p>
      </div>
    </div>
  )
}

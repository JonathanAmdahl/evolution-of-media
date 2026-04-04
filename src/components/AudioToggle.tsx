import { usePresentationStore } from '@/stores/presentationStore'

export function AudioToggle() {
  const audioEnabled = usePresentationStore((s) => s.audioEnabled)
  const toggleAudio = usePresentationStore((s) => s.toggleAudio)

  return (
    <button
      onClick={(e) => {
        e.stopPropagation()
        toggleAudio()
      }}
      className="fixed bottom-6 right-6 z-50 w-10 h-10 flex items-center justify-center
                 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm
                 hover:bg-white/10 transition-colors cursor-pointer"
      title={audioEnabled ? 'Mute audio' : 'Unmute audio'}
      aria-label={audioEnabled ? 'Mute audio' : 'Unmute audio'}
    >
      {audioEnabled ? (
        // Speaker on icon
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
             className="text-white/60">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
        </svg>
      ) : (
        // Speaker off icon
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
             className="text-white/30">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  )
}

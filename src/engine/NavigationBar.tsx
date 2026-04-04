import { usePresentationStore } from '@/stores/presentationStore'
import { slides } from '@/slides'

export function NavigationBar() {
  const { currentSlide, goToSlide, hasStarted } = usePresentationStore()

  if (!hasStarted) return null

  const progress = currentSlide / (slides.length - 1)

  return (
    <>
      {/* Top progress bar */}
      <div className="fixed top-0 left-0 w-full h-[2px] z-50 bg-white/10">
        <div
          className="h-full bg-white/60 transition-all duration-700 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Bottom dot indicators */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            onClick={(e) => {
              e.stopPropagation()
              goToSlide(i)
            }}
            className={`w-2 h-2 rounded-full transition-all duration-300 border-0 cursor-pointer ${
              i === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}: ${slide.title}`}
          />
        ))}
      </div>
    </>
  )
}

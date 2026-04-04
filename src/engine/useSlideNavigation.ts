import { useEffect, useRef } from 'react'
import { usePresentationStore } from '@/stores/presentationStore'
import { SCROLL_DEBOUNCE } from '@/utils/constants'

export function useSlideNavigation() {
  const { nextSlide, prevSlide, isTransitioning, isRewinding, hasStarted } =
    usePresentationStore()
  const lastScrollTime = useRef(0)

  useEffect(() => {
    if (!hasStarted) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning || isRewinding) return
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
          e.preventDefault()
          nextSlide()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          prevSlide()
          break
      }
    }

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (isTransitioning || isRewinding) return
      const now = Date.now()
      if (now - lastScrollTime.current < SCROLL_DEBOUNCE) return
      lastScrollTime.current = now

      if (e.deltaY > 0) nextSlide()
      else if (e.deltaY < 0) prevSlide()
    }

    const handleClick = (e: MouseEvent) => {
      if (isTransitioning || isRewinding) return
      const x = e.clientX / window.innerWidth
      if (x < 0.15) prevSlide()
      else if (x > 0.85) nextSlide()
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('click', handleClick)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('click', handleClick)
    }
  }, [nextSlide, prevSlide, isTransitioning, isRewinding, hasStarted])
}

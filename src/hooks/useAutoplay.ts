import { useEffect, useRef, useCallback } from 'react'
import { usePresentationStore } from '@/stores/presentationStore'
import { AUTOPLAY_INTERVAL, AUTOPLAY_RESUME_DELAY } from '@/utils/constants'

export function useAutoplay() {
  const { currentSlide, isAutoplay, isTransitioning, isRewinding, hasStarted, nextSlide } =
    usePresentationStore()
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pausedByInteraction = useRef(false)

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current)
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
  }, [])

  const startAutoplay = useCallback(() => {
    clearTimers()
    if (!isAutoplay || isTransitioning || isRewinding || !hasStarted) return
    timerRef.current = setTimeout(() => {
      nextSlide()
    }, AUTOPLAY_INTERVAL)
  }, [isAutoplay, isTransitioning, isRewinding, hasStarted, nextSlide, clearTimers])

  // Pause on user interaction, resume after idle
  const handleInteraction = useCallback(() => {
    if (!isAutoplay) return
    pausedByInteraction.current = true
    clearTimers()
    idleTimerRef.current = setTimeout(() => {
      pausedByInteraction.current = false
      startAutoplay()
    }, AUTOPLAY_RESUME_DELAY)
  }, [isAutoplay, clearTimers, startAutoplay])

  useEffect(() => {
    if (!pausedByInteraction.current) {
      startAutoplay()
    }
    return clearTimers
  }, [currentSlide, startAutoplay, clearTimers])

  useEffect(() => {
    window.addEventListener('keydown', handleInteraction)
    window.addEventListener('mousedown', handleInteraction)
    window.addEventListener('wheel', handleInteraction)
    return () => {
      window.removeEventListener('keydown', handleInteraction)
      window.removeEventListener('mousedown', handleInteraction)
      window.removeEventListener('wheel', handleInteraction)
    }
  }, [handleInteraction])
}

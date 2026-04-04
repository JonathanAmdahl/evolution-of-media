import { create } from 'zustand'
import type { NavigationDirection } from '@/types/slide'
import { TOTAL_SLIDES } from '@/utils/constants'

interface PresentationState {
  currentSlide: number
  direction: NavigationDirection
  isRewinding: boolean
  audioEnabled: boolean
  isAutoplay: boolean
  isTransitioning: boolean
  hasStarted: boolean

  goToSlide: (index: number) => void
  nextSlide: () => void
  prevSlide: () => void
  setRewinding: (val: boolean) => void
  toggleAudio: () => void
  toggleAutoplay: () => void
  setTransitioning: (val: boolean) => void
  setHasStarted: (val: boolean) => void
}

export const usePresentationStore = create<PresentationState>((set, get) => ({
  currentSlide: 0,
  direction: 'forward',
  isRewinding: false,
  audioEnabled: false,
  isAutoplay: true,
  isTransitioning: false,
  hasStarted: false,

  goToSlide: (index: number) => {
    const { currentSlide, isTransitioning } = get()
    if (isTransitioning || index === currentSlide) return
    if (index < 0 || index >= TOTAL_SLIDES) return
    set({
      currentSlide: index,
      direction: index > currentSlide ? 'forward' : 'backward',
    })
  },

  nextSlide: () => {
    const { currentSlide, isTransitioning } = get()
    if (isTransitioning) return
    if (currentSlide < TOTAL_SLIDES - 1) {
      set({ currentSlide: currentSlide + 1, direction: 'forward' })
    }
  },

  prevSlide: () => {
    const { currentSlide, isTransitioning } = get()
    if (isTransitioning) return
    if (currentSlide > 0) {
      set({ currentSlide: currentSlide - 1, direction: 'backward' })
    }
  },

  setRewinding: (val) => set({ isRewinding: val }),
  toggleAudio: () => set((s) => ({ audioEnabled: !s.audioEnabled })),
  toggleAutoplay: () => set((s) => ({ isAutoplay: !s.isAutoplay })),
  setTransitioning: (val) => set({ isTransitioning: val }),
  setHasStarted: (val) => set({ hasStarted: val }),
}))

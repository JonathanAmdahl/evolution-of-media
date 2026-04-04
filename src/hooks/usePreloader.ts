import { useEffect } from 'react'
import { usePresentationStore } from '@/stores/presentationStore'
import { slides } from '@/slides'

/**
 * Preloads the next slide's lazy component when the current slide changes.
 * Triggers the dynamic import so the chunk is cached by the time the user navigates.
 */
export function usePreloader() {
  const currentSlide = usePresentationStore((s) => s.currentSlide)

  useEffect(() => {
    const nextIndex = currentSlide + 1
    if (nextIndex < slides.length) {
      // Access the lazy component's _payload to trigger the import.
      // React.lazy stores the factory in _init/_payload — simply rendering
      // it in a hidden tree would also work, but calling the import directly
      // via the internal structure is lighter. If the internal shape changes,
      // we fall back to a safe no-op.
      const lazyComponent = slides[nextIndex].component as unknown as {
        _payload?: { _result?: unknown; _status?: number }
        _init?: (payload: unknown) => unknown
      }

      // _status: -1 = uninitialized, 0 = pending, 1 = resolved
      if (lazyComponent._payload && lazyComponent._payload._status === -1) {
        try {
          lazyComponent._init?.(lazyComponent._payload)
        } catch {
          // _init throws a thenable (the promise) — that's expected for lazy.
          // The import is now in-flight and will be cached.
        }
      }
    }

    // Also preload the previous slide for backward navigation
    const prevIndex = currentSlide - 1
    if (prevIndex >= 0) {
      const lazyComponent = slides[prevIndex].component as unknown as {
        _payload?: { _result?: unknown; _status?: number }
        _init?: (payload: unknown) => unknown
      }
      if (lazyComponent._payload && lazyComponent._payload._status === -1) {
        try {
          lazyComponent._init?.(lazyComponent._payload)
        } catch {
          // Expected — triggers the import
        }
      }
    }
  }, [currentSlide])
}

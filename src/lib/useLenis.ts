import { useEffect } from 'react'
import Lenis from 'lenis'

export function useLenis() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let lenis: Lenis | null = null
    try {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        wheelMultiplier: 1.1,
        touchMultiplier: 1,
      })
    } catch {
      // If Lenis fails for any reason, fallback to native scrolling.
      lenis = null
    }
    if (!lenis) return

    let raf = 0
    const onFrame = (t: number) => {
      lenis?.raf(t)
      raf = window.requestAnimationFrame(onFrame)
    }
    raf = window.requestAnimationFrame(onFrame)
    return () => {
      window.cancelAnimationFrame(raf)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

import { useEffect } from 'react'

function setCursorActive(on: boolean) {
  const glow = document.getElementById('cursor-glow')
  const label = document.getElementById('cursor-label')
  if (!glow || !label) return
  if (on) {
    glow.classList.add('cursor-active')
    label.classList.add('cursor-active')
  } else {
    glow.classList.remove('cursor-active')
    label.classList.remove('cursor-active')
  }
}

export function CursorAndMagnet() {
  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (isCoarse) return

    const glow = document.getElementById('cursor-glow') as HTMLDivElement | null
    const label = document.getElementById('cursor-label') as HTMLDivElement | null
    if (!glow || !label) return

    let px = 0, py = 0
    let tx = 0, ty = 0
    const follow = () => {
      px += (tx - px) * 0.22
      py += (ty - py) * 0.22
      glow.style.left = `${px}px`
      glow.style.top = `${py}px`
      requestAnimationFrame(follow)
    }
    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    requestAnimationFrame(follow)

    const onOver = (e: Event) => {
      const el = (e.target as HTMLElement | null)?.closest?.('[data-cursor]') as HTMLElement | null
      if (!el) return
      setCursorActive(true)
      const t = el.getAttribute('data-cursor') || ''
      label.textContent = t
      const r = el.getBoundingClientRect()
      label.style.left = `${r.left + r.width / 2}px`
      label.style.top = `${r.top + Math.min(r.height, 38)}px`
    }
    const onOut = (e: Event) => {
      const from = e.target as HTMLElement | null
      if (!from) return
      const stillInside = from.closest?.('[data-cursor]')
      if (!stillInside) {
        setCursorActive(false)
      }
    }
    // Event delegation for better performance.
    document.addEventListener('pointerover', onOver)
    document.addEventListener('pointerout', onOut)

    // Magnetic buttons.
    const magneticEls = Array.from(document.querySelectorAll('[data-magnetic]')) as HTMLElement[]
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    magneticEls.forEach(el => {
      el.style.willChange = 'transform'
      let rect: DOMRect | null = null
      const updateRect = () => { rect = el.getBoundingClientRect() }
      updateRect()
      const onEnter = (e: PointerEvent) => {
        if (reduceMotion) return
        updateRect()
        el.setAttribute('data-magnetic-active', '1')
        const tick = () => {
          if (el.getAttribute('data-magnetic-active') !== '1' || !rect) return
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = (e.clientX - cx) / rect.width
          const dy = (e.clientY - cy) / rect.height
          const max = 10
          const tx2 = Math.max(-max, Math.min(max, dx * max))
          const ty2 = Math.max(-max, Math.min(max, dy * max))
          el.style.transform = `translate3d(${tx2}px, ${ty2}px, 0)`
          requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
      const onMove = (e: PointerEvent) => {
        if (reduceMotion) return
        updateRect()
      }
      const onLeave = () => {
        el.removeAttribute('data-magnetic-active')
        el.style.transform = 'translate3d(0,0,0)'
      }
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    })

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerout', onOut)
    }
  }, [])

  return (
    <>
      <div id="cursor-glow" className="cursor-glow" style={{ left: 0, top: 0 }} />
      <div id="cursor-label" className="cursor-label">LIHAT</div>
    </>
  )
}

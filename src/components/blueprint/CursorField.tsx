'use client'

import { useEffect, useRef } from 'react'

/**
 * Background reativo ao mouse: grelha de pontos blueprint que acende
 * ao redor do cursor + glow ambiente que o segue com easing.
 * Só em pointer fino; desligado com prefers-reduced-motion.
 */
export function CursorField() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let tx = window.innerWidth / 2
    let ty = window.innerHeight * 0.4
    let x = tx
    let y = ty
    let raf = 0

    const loop = () => {
      x += (tx - x) * 0.14
      y += (ty - y) * 0.14
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
      raf = Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX
      ty = e.clientY
      el.classList.add('is-on')
      if (!raf) raf = requestAnimationFrame(loop)
    }

    const onLeave = () => el.classList.remove('is-on')

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="cursor-field" aria-hidden>
      <div className="cursor-field-glow" />
      <div className="cursor-field-grid" />
    </div>
  )
}

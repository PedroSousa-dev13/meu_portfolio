'use client'

import { useEffect, useRef } from 'react'
import { engine, simBands, fileBands, type Bands } from '@/lib/soundEngine'

const ZERO: Bands = { bass: 0, mid: 0, treble: 0 }

/**
 * Chama contínua na lateral direita da tela (onde ficavam as ondas).
 * A base fica na borda direita e as línguas crescem para a esquerda.
 * A altura é dividida em terços: topo = agudos, meio = médios, base = graves.
 * Em pausa, assenta num ember baixo e lento.
 */
export function SoundFlame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const glow = glowRef.current
    if (!canvas || !glow) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const motion = reduced ? 0 : 1

    let W = 0
    let H = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    // Cor lida por frame: branco no tema escuro, tinta no tema claro.
    const readColor = () => {
      const c = getComputedStyle(document.documentElement)
        .getPropertyValue('--ds-flame-rgb')
        .trim()
      return c || '255,255,255'
    }

    const resize = () => {
      W = canvas.clientWidth
      H = canvas.clientHeight
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const bands: Bands = { ...ZERO }
    const peaks: Bands = { ...ZERO }
    let raf = 0

    // Ruído orgânico barato: soma de senos em frequências diferentes.
    const flicker = (x: number, t: number, seed: number) =>
      Math.sin(x * 0.085 + t * 7.7 + seed) * 0.5 +
      Math.sin(x * 0.029 - t * 4.3 + seed * 1.9) * 0.3 +
      Math.sin(x * 0.17 + t * 12.1 + seed * 0.7) * 0.2

    const draw = (t: number, color: string) => {
      ctx.clearRect(0, 0, W, H)
      if (W < 2 || H < 2) return

      const maxLen = W * 0.94
      const midE = bands.mid
      const bassE = bands.bass
      const trebleE = bands.treble
      const live = engine.playing ? 1 : 0
      const idle = 1 - live
      const breath = 0.5 + 0.5 * Math.sin(t * 1.15)

      // Topo = agudos, meio = médios, base = graves (transições suaves).
      const zoneEnergy = (u: number) => {
        const wTreble = Math.max(0, 1 - Math.abs(u - 1 / 6) / (1 / 3))
        const wMid = Math.max(0, 1 - Math.abs(u - 0.5) / (1 / 3))
        const wBass = Math.max(0, 1 - Math.abs(u - 5 / 6) / (1 / 3))
        const sum = wTreble + wMid + wBass || 1
        return (trebleE * wTreble + midE * wMid + bassE * wBass) / sum
      }

      // Brasa na borda direita: pulsa com o grave; em pausa respira devagar.
      const emberW = W * (0.28 + 0.2 * bassE + 0.12 * idle * breath)
      const emberA = 0.05 + 0.12 * bassE + (live ? 0 : 0.06 + 0.04 * breath)
      const ember = ctx.createLinearGradient(W, 0, W - emberW, 0)
      ember.addColorStop(0, `rgba(${color},${emberA})`)
      ember.addColorStop(1, `rgba(${color},0)`)
      ctx.fillStyle = ember
      ctx.fillRect(W - emberW, 0, emberW, H)

      // Camadas: externa (longa e fraca) → núcleo (curto e brilhante).
      const layers = [
        { scale: 1.0, alpha: 0.05, speed: 0.55, seed: 0.0, core: false },
        { scale: 0.82, alpha: 0.085, speed: 0.75, seed: 2.3, core: false },
        { scale: 0.62, alpha: 0.15, speed: 0.95, seed: 4.6, core: false },
        { scale: 0.4, alpha: 0.3, speed: 1.2, seed: 6.9, core: true },
      ]

      // No escuro a chama soma luz; no claro a tinta escurece o papel.
      ctx.globalCompositeOperation = document.documentElement.classList.contains('dark')
        ? 'lighter'
        : 'multiply'

      for (const layer of layers) {
        const points = 170
        const pts: Array<{ x: number; y: number }> = []
        const amp = 0.05 + 0.3 * trebleE + 0.04 * idle

        for (let i = 0; i <= points; i++) {
          const u = i / points
          const y = u * H
          const e = zoneEnergy(u)
          const win = Math.pow(Math.sin(Math.PI * u), 0.35)

          let len = maxLen * layer.scale * (0.06 + 0.94 * e) * win

          // Tremulação orgânica ao longo da altura (picos estreitos).
          const f = flicker(y * 1.1, t * layer.speed * motion, layer.seed)
          const sharp = Math.pow(Math.max(0, f), 2)
          len *= 1 + amp * (0.55 * f + 0.9 * sharp)

          // Graves: pulso lento em toda a chama.
          len *= 1 + 0.14 * bassE * Math.sin(t * 1.2 * motion + layer.seed)

          // Agudos: línguas pontiagudas que avançam para a esquerda.
          const lick =
            Math.pow(Math.max(0, Math.sin(u * 31 + t * 3.4 * motion + layer.seed)), 10) * trebleE
          len *= 1 + 0.8 * lick

          // Em pausa: brasa mínima a respirar.
          len += maxLen * 0.02 * idle * (0.5 + 0.5 * Math.sin(t * 1.2 + layer.seed))

          pts.push({ x: W - Math.max(0, len), y })
        }

        ctx.beginPath()
        ctx.moveTo(W, 0)
        for (const p of pts) ctx.lineTo(p.x, p.y)
        ctx.lineTo(W, H)
        ctx.closePath()

        // Gradiente horizontal: base quente na borda, pontas a desvanecer.
        const grad = ctx.createLinearGradient(W, 0, W - maxLen * layer.scale, 0)
        const a = layer.alpha * (0.65 + 0.5 * bassE + 0.2 * trebleE)
        grad.addColorStop(0, `rgba(${color},${Math.min(1, a * 1.5)})`)
        grad.addColorStop(0.5, `rgba(${color},${a * 0.7})`)
        grad.addColorStop(0.85, `rgba(${color},${a * 0.2})`)
        grad.addColorStop(1, `rgba(${color},0)`)
        ctx.fillStyle = grad
        ctx.fill()

        if (layer.core) {
          ctx.save()
          ctx.shadowColor = `rgba(${color},0.45)`
          ctx.shadowBlur = 22
          ctx.fill()
          ctx.restore()
        }
      }

      // Picos de onda por banda: linhas de peak-hold que mostram o máximo
      // recente de graves/médios/agudos em cada terço da chama.
      ctx.globalCompositeOperation = 'source-over'
      const peakZones = [
        { key: 'treble' as const, u: 1 / 6 },
        { key: 'mid' as const, u: 0.5 },
        { key: 'bass' as const, u: 5 / 6 },
      ]
      for (const zone of peakZones) {
        const p = peaks[zone.key]
        const x = W - maxLen * (0.06 + 0.94 * p)
        const y = zone.u * H
        const half = H * 0.035
        ctx.save()
        ctx.strokeStyle = `rgba(${color},${0.15 + 0.5 * p})`
        ctx.lineWidth = 1.5
        ctx.setLineDash([3, 4])
        ctx.beginPath()
        ctx.moveTo(x, y - half)
        ctx.lineTo(x, y + half)
        ctx.stroke()
        // Ponta do pico
        ctx.setLineDash([])
        ctx.beginPath()
        ctx.arc(x, y, 2 + 2 * p, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${0.2 + 0.6 * p})`
        ctx.fill()
        ctx.restore()
      }
    }

    const step = (now: number) => {
      const t = now / 1000
      let target: Bands = ZERO
      if (engine.playing) {
        // Beat procedural sincronizado ao tempo real da faixa; FFT real em ficheiro local.
        target = (engine.mode === 'file' ? fileBands() : null) ?? simBands(engine.songTime || t)
      }
      const ease = (cur: number, tgt: number, up: number, down: number) =>
        cur + (tgt - cur) * (tgt > cur ? up : down)
      bands.bass = ease(bands.bass, target.bass, 0.5, 0.07)
      bands.mid = ease(bands.mid, target.mid, 0.3, 0.06)
      bands.treble = ease(bands.treble, target.treble, 0.6, 0.14)
      engine.bands = bands

      // Peak-hold: sobe rápido, desce devagar — mostra os transientes
      for (const k of ['bass', 'mid', 'treble'] as const) {
        peaks[k] = Math.max(bands[k], peaks[k] - 0.004)
      }

      draw(t * motion, readColor())
      glow.style.opacity = reduced ? '0' : String(bands.bass * 0.9 + (engine.playing ? 0 : 0.08))
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <div ref={glowRef} className="beat-glow" aria-hidden />
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed right-0 top-0 z-0 h-full w-[160px] opacity-75 sm:w-[320px] sm:opacity-100"
      />
    </>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BandLogo } from './BandLogo'

/**
 * Carrossel de logos das bandas: esteira contínua da direita para a esquerda,
 * sem saltos nem easing, com exatamente 3 posições visíveis de cada vez.
 *
 * O track tem duas cópias idênticas da lista; `translateX(-50%)` fecha o loop
 * sem descontinuidade. Cada slide ocupa 1/3 do viewport.
 *
 * Pausa no hover e pelo botão; com prefers-reduced-motion não há animação
 * e a faixa passa a ser uma lista estática com scroll horizontal.
 */
export function BandCarousel({
  bands,
  headline,
  locale,
  variant = 'cards',
  duration,
  nameClassName,
  className,
}: {
  bands: string[]
  headline?: string
  /** Usado para o headline por omissão (ex.: "7 bandas na playlist"). */
  locale?: string
  /** cards = caixas com borda (playlist); bare = só os logos (rodapé) */
  variant?: 'cards' | 'bare'
  /** Segundos para percorrer metade do track (uma volta completa). */
  duration?: number
  nameClassName?: string
  className?: string
}) {
  const t = useTranslations('footer')
  const [paused, setPaused] = useState(false)
  const [status, setStatus] = useState('')
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    if (mq.matches) setStatus(t('marqueeStatusReduced'))

    const onChange = (event: MediaQueryListEvent) => {
      setReduceMotion(event.matches)
      setStatus(event.matches ? t('marqueeStatusReduced') : '')
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [t])

  if (bands.length === 0) return null

  const label =
    headline ??
    (locale
      ? locale === 'en'
        ? `${bands.length} bands in the playlist`
        : `${bands.length} bandas na playlist`
      : t('marqueeHeadline'))
  const seconds = duration ?? Math.max(18, bands.length * 3)
  const items = reduceMotion ? bands : [...bands, ...bands]
  const isCards = variant === 'cards'

  function toggle() {
    const next = !paused
    setPaused(next)
    setStatus(next ? t('marqueeStatusPaused') : t('marqueeStatusPlaying'))
  }

  return (
    <section
      role="region"
      aria-roledescription={t('marqueeRegion')}
      aria-label={label}
      className={cn('logo-carousel', isCards ? 'logo-carousel--cards' : 'logo-carousel--bare', className)}
    >
      <div className="mb-3 flex min-h-8 items-center justify-between gap-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">
          {label}
        </h3>

        {!reduceMotion && (
          <button
            type="button"
            onClick={toggle}
            aria-label={paused ? t('marqueePlay') : t('marqueePause')}
            aria-pressed={paused}
            className="dither flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-v2-border text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary motion-reduce:hidden"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
        )}
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {status}
      </p>

      <div className="logo-carousel__viewport">
        <div
          className={cn('logo-carousel__track', paused && 'is-paused')}
          style={
            {
              '--carousel-duration': `${seconds}s`,
              // Uma volta = uma cópia completa da lista (7 slides × 1/3 do viewport).
              '--carousel-shift': `${(bands.length / 3) * 100}%`,
            } as React.CSSProperties
          }
        >
          {items.map((band, i) => (
            <div
              key={`${band}-${i}`}
              className="logo-carousel__slide"
              aria-hidden={i >= bands.length || undefined}
            >
              {isCards ? (
                <div className="flex h-16 w-40 items-center justify-center border border-v2-border bg-v2-card px-4 transition-colors hover:border-v2-border-hover sm:w-44">
                  <BandLogo
                    band={band}
                    className="max-w-full justify-center text-center text-sm leading-tight"
                    imgClassName="h-10 w-auto max-w-full object-contain md:h-11"
                  />
                </div>
              ) : (
                <BandLogo
                  band={band}
                  className={cn('transition-opacity', nameClassName ?? 'text-xl md:text-2xl')}
                  imgClassName="h-10 w-auto max-w-full object-contain md:h-12"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

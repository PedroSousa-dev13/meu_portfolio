import { metalBands } from '@/lib/data'
import { BandCarousel } from './BandCarousel'

/** Faixa de logos das bandas no rodapé. */
export function MetalMarquee() {
  return (
    <BandCarousel
      bands={metalBands}
      className="border-t border-v2-border bg-v2-card2 px-6 py-4"
    />
  )
}

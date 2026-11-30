import { metalBands } from '@/lib/data'
import { BandCarousel } from './BandCarousel'

/** Carrossel de logos das bandas no rodapé (mesma esteira contínua da playlist). */
export function MetalMarquee() {
  return (
    <BandCarousel
      bands={metalBands}
      variant="bare"
      className="border-t border-v2-border bg-v2-card2 px-6 py-4"
    />
  )
}

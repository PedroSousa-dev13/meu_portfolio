import { stack } from '@/lib/data'
import { Marquee } from '@/components/blueprint/Marquee'

/** Ticker infinito da stack, entre seções. */
export function StackMarquee() {
  return <Marquee items={stack} />
}

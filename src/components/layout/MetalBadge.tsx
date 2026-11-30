'use client'

import Link from 'next/link'
import { useLocale } from 'next-intl'
import { Skull } from 'lucide-react'

export function MetalBadge() {
  const locale = useLocale()

  return (
    <Link
      href={`/${locale}/playlist`}
      aria-label="Playlist"
      className="dither flex h-8 w-8 items-center justify-center rounded-full border border-v2-border text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary"
    >
      <Skull className="h-3.5 w-3.5" />
    </Link>
  )
}

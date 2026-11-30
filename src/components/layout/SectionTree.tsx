'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLocale } from 'next-intl'
import { cn, stripBasePath } from '@/lib/utils'
import { sections, pick } from '@/lib/data'

/**
 * Árvore de seções fixa à esquerda (xl+), estilo blueprint.
 * Na home acompanha a seção visível; nas páginas internas aponta para as âncoras da home.
 */
export function SectionTree() {
  const locale = useLocale()
  const pathname = stripBasePath(usePathname())
  const isHome = pathname === `/${locale}`
  const [active, setActive] = useState<string>('topo')

  useEffect(() => {
    if (!isHome) return
    const els = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    if (els.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [isHome, pathname])

  return (
    <nav
      aria-label="Sections"
      className="fixed left-6 top-1/2 z-40 hidden w-[180px] -translate-y-1/2 xl:block"
    >
      <ul>
        {sections.map((s, i) => {
          const connector = i === 0 ? '┌─' : i === sections.length - 1 ? '└─' : '├─'
          const href = isHome ? `#${s.id}` : `/${locale}#${s.id}`
          const isActive = isHome && active === s.id
          return (
            <li key={s.id}>
              <Link
                href={href}
                className={cn(
                  'group flex items-baseline gap-2 py-[5px] font-mono text-[11px] transition-colors',
                  isActive ? 'text-content-primary' : 'text-v2-muted hover:text-content-primary'
                )}
              >
                <span aria-hidden className="text-v2-muted2">
                  {connector}
                </span>
                <span className={cn('tabular-nums', isActive ? 'text-content-primary' : 'text-v2-muted2')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={cn(isActive && 'underline decoration-dotted underline-offset-4')}>
                  {pick(s.label, locale)}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

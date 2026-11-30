'use client'

import { useLocale, useTranslations } from 'next-intl'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { profile, socials } from '@/lib/data'
import { Corners } from '@/components/blueprint/Corners'
import { MetalMarquee } from './MetalMarquee'

export function Footer() {
  const t = useTranslations()
  const locale = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="relative line-top px-6 pt-12 pb-0 sm:px-10">
      <Corners />

      <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-v2-muted">
        {t('sections.contact')}
      </p>
      <h2 className="font-serif text-3xl font-medium tracking-tight text-content-primary sm:text-4xl">
        {t('footer.heading')}
      </h2>

      <div className="mt-6 flex flex-col gap-3">
        <a href={`mailto:${profile.email}`} className="elo w-fit font-mono text-sm text-content-primary">
          {profile.email}
        </a>
        <p className="flex items-center gap-2 text-sm text-content-secondary">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {t('footer.openTo')}
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {socials.map((s) => (
          <li key={s.name}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.15em] text-v2-muted transition-colors hover:text-content-primary"
            >
              {s.name}
              <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex items-center justify-between gap-4 border-t border-v2-border pt-6 pb-8">
        <p className="font-mono text-[11px] text-v2-muted">
          © {year} {profile.name}
          <span className="mx-2 text-v2-muted2">·</span>v2
          <span className="mx-2 hidden text-v2-muted2 sm:inline">·</span>
          <span className="hidden sm:inline">
            {t('footer.builtWith')} <span className="text-content-secondary">Next.js</span>
          </span>
        </p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t('footer.backTop')}
          className="dither flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-v2-border text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>

      {/* Marquee rotacional das bandas de metal */}
      <MetalMarquee />
    </footer>
  )
}

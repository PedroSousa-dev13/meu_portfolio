'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { profile, socials, pick } from '@/lib/data'
import { Corners } from '@/components/blueprint/Corners'
import { LocalClock } from '@/components/blueprint/LocalClock'
import { Reveal } from '@/components/blueprint/Reveal'

export function Hero() {
  const locale = useLocale()
  const t = useTranslations('hero')

  return (
    <section id="topo" className="relative scroll-mt-20 px-6 pt-14 pb-12 sm:px-10">
      <Corners />
      <Reveal>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-v2-muted">
            {t('kicker')} — {new Date().getFullYear()}
          </p>
          <span className="inline-flex items-center gap-2 border border-v2-border bg-v2-pill-bg px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-content-secondary">
            <span aria-hidden className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            {t('available')}
          </span>
        </div>

        <h1 className="mt-8 font-serif text-5xl font-medium tracking-tight text-content-primary sm:text-6xl">
          {profile.name}
        </h1>
        <p className="mt-3 font-mono text-xs text-v2-muted">
          {profile.handle}
          <span className="mx-2 text-v2-muted2">·</span>
          {pick(profile.role, locale)}
        </p>
        <p className="mt-6 max-w-prose text-[15px] leading-relaxed text-content-secondary">
          {pick(profile.intro, locale)}
        </p>
      </Reveal>

      <Reveal delay={100}>
        <dl className="mt-10 grid grid-cols-1 divide-y divide-v2-border border border-v2-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-v2-muted2">{t('base')}</dt>
            <dd className="mt-1 text-sm text-content-primary">{pick(profile.base, locale)}</dd>
          </div>
          <div className="px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-v2-muted2">{t('localTime')}</dt>
            <dd className="mt-1 font-mono text-sm text-content-primary">
              <LocalClock locale={locale} />
            </dd>
          </div>
          <div className="px-4 py-3">
            <dt className="font-mono text-[10px] uppercase tracking-[0.15em] text-v2-muted2">{t('focus')}</dt>
            <dd className="mt-1 text-sm text-content-primary">{pick(profile.focus, locale)}</dd>
          </div>
        </dl>

        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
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

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#projetos"
            className="inline-flex h-10 items-center rounded-full bg-v2-cta-bg px-6 text-sm font-medium text-v2-cta-txt transition-opacity hover:opacity-85"
          >
            {t('ctaProjects')}
          </a>
          <Link
            href={`/${locale}/contact`}
            className="dither inline-flex h-10 items-center rounded-full border border-v2-border px-6 text-sm font-medium text-content-primary transition-colors hover:border-v2-border-hover"
          >
            {t('ctaContact')}
          </Link>
        </div>
      </Reveal>
    </section>
  )
}

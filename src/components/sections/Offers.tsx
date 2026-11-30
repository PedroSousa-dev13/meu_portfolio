'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight, GraduationCap, Users } from 'lucide-react'
import { offers, pick } from '@/lib/data'
import { Section } from '@/components/blueprint/Section'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'

const icons = { grad: GraduationCap, people: Users } as const

export function Offers({ embedded = false }: { embedded?: boolean }) {
  const locale = useLocale()
  const t = useTranslations()

  const content = (
    <Reveal>
      <div className="grid gap-4 sm:grid-cols-2">
        {offers.map((offer) => {
          const Icon = icons[offer.icon]
          return (
            <article
              key={offer.id}
              className="flex h-full flex-col border border-v2-border bg-v2-card p-6 transition-colors hover:border-v2-border-hover"
            >
              <div className="flex items-center gap-2.5">
                <Icon className="h-4 w-4 text-content-secondary" />
                <Pill>{pick(offer.audience, locale)}</Pill>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium tracking-tight text-content-primary">
                {pick(offer.title, locale)}
              </h3>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
                {pick(offer.meta, locale)}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-content-secondary">
                {pick(offer.description, locale)}
              </p>
              <a
                href={offer.href}
                className="mt-5 inline-flex h-9 w-fit items-center gap-2 rounded-full bg-v2-cta-bg px-5 text-xs font-medium text-v2-cta-txt transition-opacity hover:opacity-85"
              >
                {pick(offer.cta, locale)}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </article>
          )
        })}
      </div>
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section
      id="oferta"
      index="07"
      title={t('sections.offers')}
      action={
        <Link
          href={`/${locale}/contact`}
          className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-v2-muted transition-colors hover:text-content-primary"
        >
          {t('offers.viewOffer')}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
        </Link>
      }
    >
      {content}
    </Section>
  )
}

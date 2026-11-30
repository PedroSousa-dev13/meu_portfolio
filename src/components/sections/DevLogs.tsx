'use client'

import Link from 'next/link'
import { useLocale, useTranslations } from 'next-intl'
import { ArrowUpRight } from 'lucide-react'
import { devLogs, pick, type DevLog } from '@/lib/data'
import { Section } from '@/components/blueprint/Section'
import { Pill } from '@/components/blueprint/Pill'
import { Reveal } from '@/components/blueprint/Reveal'

function formatDate(date: string, locale: string) {
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-PT', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${date}T12:00:00`))
}

function LogRow({ log }: { log: DevLog }) {
  const locale = useLocale()
  const t = useTranslations('devLogs')

  return (
    <li>
      <Link href={`/${locale}/dev-logs/${log.slug}`} className="group block border-t border-v2-border py-5 transition-colors hover:bg-v2-card/50">
        <article>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
            <span className="tabular-nums">{formatDate(log.date, locale)}</span>
            <span className="text-v2-muted2">·</span>
            <span>{pick(log.category, locale)}</span>
            <span className="text-v2-muted2">·</span>
            <span>{log.readTime}</span>
            {log.status === 'wip' && (
              <>
                <span className="text-v2-muted2">·</span>
                <span className="text-amber-500">WIP</span>
              </>
            )}
          </div>
          <h3 className="mt-2 font-serif text-lg font-medium tracking-tight text-content-primary transition-colors group-hover:text-content-primary">
            {pick(log.title, locale)}
          </h3>
          <p className="mt-1 line-clamp-2 max-w-prose text-sm leading-relaxed text-content-secondary">
            {pick(log.excerpt, locale)}
          </p>
          <span className="mt-2 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted transition-colors group-hover:text-content-primary">
            {t('readMore')}
            <ArrowUpRight className="h-3 w-3" />
          </span>
        </article>
      </Link>
    </li>
  )
}

export function DevLogs({ full = false, embedded = false }: { full?: boolean; embedded?: boolean }) {
  const locale = useLocale()
  const t = useTranslations()
  const list = full ? devLogs : devLogs.slice(0, 3)

  const content = (
    <Reveal>
      <ul className="border-b border-v2-border">
        {list.map((log) => (
          <LogRow key={log.id} log={log} />
        ))}
      </ul>
    </Reveal>
  )

  if (embedded) return content

  return (
    <Section
      id="logs"
      index="03"
      title={t('sections.logs')}
      action={
        <Link
          href={`/${locale}/dev-logs`}
          className="group inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-v2-muted transition-colors hover:text-content-primary"
        >
          {t('sections.viewAll')}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px" />
        </Link>
      }
    >
      {content}
    </Section>
  )
}

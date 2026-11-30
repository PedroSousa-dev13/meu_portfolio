import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import { locales } from '@/i18n'
import { devLogs, pick } from '@/lib/data'
import { PageShell } from '@/components/blueprint/PageShell'
import { Pill } from '@/components/blueprint/Pill'

/** Export estático: gerar todas as combinações locale × artigo. */
export function generateStaticParams() {
  return locales.flatMap((locale) => devLogs.map((log) => ({ locale, slug: log.slug })))
}

export const dynamicParams = false

/** Renderiza markdown simples (##, **, `, -, |) sem dependências externas. */
function SimpleMarkdown({ text }: { text: string }) {
  const lines = text.split('\n')
  const elements: React.ReactNode[] = []
  let inTable = false
  let tableRows: string[][] = []
  let tableKey = 0

  const flushTable = () => {
    if (tableRows.length > 0) {
      const header = tableRows[0]
      const body = tableRows.slice(2) // skip separator row
      elements.push(
        <div key={`table-${tableKey++}`} className="my-4 overflow-x-auto">
          <table className="w-full border-collapse border border-v2-border text-sm">
            <thead>
              <tr>
                {header.map((cell, ci) => (
                  <th key={ci} className="border border-v2-border bg-v2-card px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
                    {cell.trim()}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-v2-border px-3 py-2 text-content-secondary">
                      <InlineMarkdown text={cell.trim()} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
      tableRows = []
      inTable = false
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    // Table detection
    if (line.includes('|') && line.trim().startsWith('|')) {
      inTable = true
      const cells = line.split('|').slice(1, -1)
      tableRows.push(cells)
      continue
    } else if (inTable) {
      flushTable()
    }

    // Empty line
    if (line.trim() === '') {
      continue
    }

    // Code block
    if (line.trim().startsWith('```')) {
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(
        <pre key={`code-${i}`} className="my-4 overflow-x-auto border border-v2-border bg-v2-card p-4 font-mono text-xs leading-relaxed text-content-secondary">
          <code>{codeLines.join('\n')}</code>
        </pre>
      )
      continue
    }

    // H2
    if (line.startsWith('## ')) {
      elements.push(
        <h2 key={`h2-${i}`} className="mt-8 mb-3 font-serif text-xl font-medium tracking-tight text-content-primary">
          {line.replace('## ', '')}
        </h2>
      )
      continue
    }

    // H3
    if (line.startsWith('### ')) {
      elements.push(
        <h3 key={`h3-${i}`} className="mt-6 mb-2 font-serif text-lg font-medium tracking-tight text-content-primary">
          {line.replace('### ', '')}
        </h3>
      )
      continue
    }

    // List item
    if (line.trim().startsWith('- ')) {
      elements.push(
        <li key={`li-${i}`} className="ml-4 list-disc text-sm leading-relaxed text-content-secondary marker:text-v2-muted2">
          <InlineMarkdown text={line.trim().replace(/^- /, '')} />
        </li>
      )
      continue
    }

    // Paragraph
    elements.push(
      <p key={`p-${i}`} className="my-2 text-sm leading-relaxed text-content-secondary">
        <InlineMarkdown text={line} />
      </p>
    )
  }

  flushTable()

  return <div className="space-y-1">{elements}</div>
}

/** Inline formatting: **bold**, `code` */
function InlineMarkdown({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={i} className="font-semibold text-content-primary">{part.slice(2, -2)}</strong>
        }
        if (part.startsWith('`') && part.endsWith('`')) {
          return <code key={i} className="rounded border border-v2-border bg-v2-card px-1.5 py-0.5 font-mono text-xs text-content-primary">{part.slice(1, -1)}</code>
        }
        return <span key={i}>{part}</span>
      })}
    </>
  )
}

export default async function DevLogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>
}) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const t = await getTranslations({ locale, namespace: 'devLogs' })

  const log = devLogs.find((l) => l.slug === slug)
  if (!log) notFound()

  const date = new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-PT', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${log.date}T12:00:00`))

  return (
    <PageShell>
      <div className="px-6 py-10 sm:px-10">
        {/* Back link */}
        <Link
          href={`/${locale}/dev-logs`}
          className="mb-8 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-v2-muted transition-colors hover:text-content-primary"
        >
          <ArrowLeft className="h-3 w-3" />
          {t('title')}
        </Link>

        {/* Header */}
        <header className="mb-10 border-b border-v2-border pb-8">
          {log.status === 'wip' && (
            <Pill tone="warn" className="mb-4">WIP</Pill>
          )}
          <h1 className="font-serif text-3xl font-medium tracking-tight text-content-primary sm:text-4xl">
            {pick(log.title, locale)}
          </h1>
          <p className="mt-4 max-w-prose text-base leading-relaxed text-content-secondary">
            {pick(log.excerpt, locale)}
          </p>

          {/* Meta */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-v2-muted">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3 w-3" />
              {date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              {log.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Tag className="h-3 w-3" />
              {pick(log.category, locale)}
            </span>
          </div>

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {log.tags.map((tag) => (
              <Pill key={tag}>{tag}</Pill>
            ))}
          </div>
        </header>

        {/* Body */}
        <article className="max-w-prose">
          <SimpleMarkdown text={pick(log.body, locale)} />
        </article>
      </div>
    </PageShell>
  )
}

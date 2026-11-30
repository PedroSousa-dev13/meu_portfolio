'use client'

import { useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { AlertCircle, CheckCircle, Loader2, Send } from 'lucide-react'
import { profile, socials, pick } from '@/lib/data'
import { cn } from '@/lib/utils'

const inputCls =
  'w-full rounded-none border border-v2-border bg-transparent px-4 py-2.5 text-sm text-content-primary outline-none transition-colors placeholder:text-v2-muted2 focus:border-content-primary disabled:cursor-not-allowed disabled:opacity-50'

const labelCls = 'mb-1.5 block font-mono text-[10px] uppercase tracking-[0.15em] text-v2-muted'

export function Contact() {
  const locale = useLocale()
  const t = useTranslations('contact')
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')
    try {
      // Simulação — troque por um fetch para a sua API / serviço de email.
      await new Promise((resolve) => setTimeout(resolve, 1200))
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <aside className="h-fit border border-v2-border bg-v2-card p-6 lg:col-span-2">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-v2-muted2">{t('info')}</p>
        <ul className="mt-5 space-y-5">
          <li>
            <p className={labelCls}>Email</p>
            <a href={`mailto:${profile.email}`} className="elo font-mono text-sm text-content-primary">
              {profile.email}
            </a>
          </li>
          <li>
            <p className={labelCls}>{t('location')}</p>
            <p className="text-sm text-content-primary">{pick(profile.base, locale)}</p>
          </li>
          <li>
            <p className={labelCls}>Links</p>
            <ul className="space-y-2">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="elo font-mono text-xs uppercase tracking-[0.12em] text-content-secondary"
                  >
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </aside>

      <div className="border border-v2-border bg-v2-card p-6 lg:col-span-3">
        {status === 'success' ? (
          <div className="flex flex-col items-start gap-4 py-6">
            <CheckCircle className="h-8 w-8 text-emerald-400" />
            <h3 className="font-serif text-2xl font-medium tracking-tight text-content-primary">
              {t('messageSent')}
            </h3>
            <p className="text-sm text-content-secondary">{t('form.success')}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="mt-2 inline-flex h-9 items-center rounded-full border border-v2-border px-5 text-xs font-medium text-content-primary transition-colors hover:border-v2-border-hover"
            >
              {t('form.another')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <h3 className="font-serif text-2xl font-medium tracking-tight text-content-primary">
              {t('sendMessage')}
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>
                  {t('form.name')} *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === 'submitting'}
                  placeholder={t('form.namePlaceholder')}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelCls}>
                  {t('form.email')} *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === 'submitting'}
                  placeholder={t('form.emailPlaceholder')}
                  className={inputCls}
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className={labelCls}>
                {t('form.subject')} *
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                disabled={status === 'submitting'}
                placeholder={t('form.subjectPlaceholder')}
                className={inputCls}
              />
            </div>
            <div>
              <label htmlFor="message" className={labelCls}>
                {t('form.message')} *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                disabled={status === 'submitting'}
                placeholder={t('form.messagePlaceholder')}
                className={cn(inputCls, 'resize-y')}
              />
            </div>
            {status === 'error' && (
              <p className="flex items-center gap-2 border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {t('form.error')}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-v2-cta-bg text-sm font-medium text-v2-cta-txt transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t('form.sending')}
                </>
              ) : (
                <>
                  {t('form.submit')}
                  <Send className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

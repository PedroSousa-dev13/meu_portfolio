'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { cn, stripBasePath } from '@/lib/utils'
import { profile } from '@/lib/data'
import { LocalClock } from '@/components/blueprint/LocalClock'
import { MetalBadge } from './MetalBadge'

const navigation = [
  { name: 'home', href: '/' },
  { name: 'projects', href: '/projects' },
  { name: 'certifications', href: '/certifications' },
  { name: 'devLogs', href: '/dev-logs' },
  { name: 'journey', href: '/journey' },
  { name: 'contact', href: '/contact' },
] as const

export function Header() {
  const pathname = stripBasePath(usePathname())
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations()
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => setMounted(true), [])
  useEffect(() => setMenuOpen(false), [pathname])

  const switchLocale = () => {
    const next = locale === 'pt' ? 'en' : 'pt'
    router.push(pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${next}`))
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === `/${locale}` : pathname.startsWith(`/${locale}${href}`)

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 border-b border-v2-border bg-v2-nav-bg backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[860px] items-center justify-between px-6 sm:px-10">
        <Link href={`/${locale}`} className="group flex items-baseline gap-2.5" aria-label={t('nav.home')}>
          <span className="font-serif text-lg font-medium tracking-tight text-content-primary">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[11px] text-v2-muted transition-colors group-hover:text-content-secondary sm:inline">
            {profile.handle}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden font-mono text-[11px] text-v2-muted lg:inline">
            <LocalClock locale={locale} />
          </span>

          <MetalBadge />

          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
            aria-label={t('header.toggleTheme')}
            className="dither flex h-8 w-8 items-center justify-center rounded-full border border-v2-border text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary"
          >
            {mounted && resolvedTheme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={switchLocale}
            aria-label={t('header.toggleLocale')}
            className="h-8 rounded-full border border-v2-border px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-content-secondary transition-colors hover:border-v2-border-hover hover:text-content-primary"
          >
            {locale}
          </button>

          <Link
            href={`/${locale}/contact`}
            className="hidden h-8 items-center rounded-full bg-v2-cta-bg px-4 text-xs font-medium text-v2-cta-txt transition-opacity hover:opacity-85 sm:inline-flex"
          >
            {t('header.cta')}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t('header.closeMenu') : t('header.openMenu')}
            aria-expanded={menuOpen}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-v2-border text-content-secondary md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={t('header.openMenu')}
          className="border-b border-v2-border bg-v2-nav-bg backdrop-blur-md md:hidden"
        >
          <ul className="mx-auto max-w-[860px] px-6 py-4 sm:px-10">
            {navigation.map((item, i) => (
              <li key={item.name} className={cn(i > 0 && 'border-t border-v2-border')}>
                <Link
                  href={`/${locale}${item.href}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'flex items-center justify-between py-3 font-mono text-xs uppercase tracking-[0.15em] transition-colors',
                    isActive(item.href) ? 'text-content-primary' : 'text-v2-muted hover:text-content-primary'
                  )}
                >
                  {t(`nav.${item.name}`)}
                  <span className="text-v2-muted2">{String(i + 1).padStart(2, '0')}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}

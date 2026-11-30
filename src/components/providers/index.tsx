'use client'

import { ThemeProvider } from './ThemeProvider'
import { NextIntlClientProvider } from 'next-intl'
import { type Locale } from '@/i18n'
import { profile } from '@/lib/data'
import type { AbstractIntlMessages } from 'next-intl'

interface ProvidersProps {
  children: React.ReactNode
  locale: Locale
  messages: AbstractIntlMessages
}

export function Providers({ children, locale, messages }: ProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <NextIntlClientProvider locale={locale} messages={messages} timeZone={profile.timeZone}>
        {children}
      </NextIntlClientProvider>
    </ThemeProvider>
  )
}
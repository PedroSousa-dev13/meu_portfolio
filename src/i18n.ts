import { getRequestConfig } from 'next-intl/server'
import { profile } from './lib/data'

export const locales = ['pt', 'en'] as const
export const defaultLocale = 'pt' as const
export type Locale = (typeof locales)[number]

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale

  if (!locale || !locales.includes(locale as Locale)) {
    locale = defaultLocale
  }

  return {
    locale,
    timeZone: profile.timeZone,
    messages: (await import(`./messages/${locale}.json`)).default,
  }
})
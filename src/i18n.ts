import { getRequestConfig } from 'next-intl/server';

export const locales = ['pt', 'en', 'es'] as const;
export type Locale = (typeof locales)[number];

export default getRequestConfig(async ({ locale }: { locale: Locale }) => ({
  locale,
  messages: (await import(`./messages/${locale}.json`)).default
}));
import { getRequestConfig } from 'next-intl/server';
import { hasLocale } from 'next-intl';
import { routing } from './routing';

const files = ['home', 'avara'] as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const parts = await Promise.all(
    files.map(async (f) => (await import(`../messages/${locale}/${f}.json`)).default),
  );

  return { locale, messages: Object.assign({}, ...parts) };
});
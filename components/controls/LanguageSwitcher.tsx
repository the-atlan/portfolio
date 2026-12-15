'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('Controls');

  return (
    <div role="group" aria-label={t('language')} className="flex gap-1">
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            aria-pressed={active}
            onClick={() => router.replace(pathname, { locale: l })}
            className={
              'min-h-11 min-w-11 cursor-pointer rounded-lg border px-3 text-sm ' +
              (active
                ? 'border-accent bg-accent font-bold text-background'
                : 'border-line text-foreground')
            }
          >
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
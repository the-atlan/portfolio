'use client';

import { useTranslations } from 'next-intl';

export function ThemeToggle() {
  const t = useTranslations('Controls');

  function toggle() {
    const isDark = document.documentElement.classList.toggle('dark');
    document.cookie = `theme=${isDark ? 'dark' : 'light'}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="min-h-11 cursor-pointer rounded-lg border border-line px-4 text-sm text-foreground"
    >
      <span className="hidden dark:inline">{t('toLight')}</span>
      <span className="dark:hidden">{t('toDark')}</span>
    </button>
  );
}
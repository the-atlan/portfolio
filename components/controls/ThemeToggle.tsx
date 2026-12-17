'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Switch } from '../ui/switch';
import { useState } from 'react';

export function ThemeToggle({ initialDark }: { initialDark: boolean }) {
  const t = useTranslations('Controls');
  const [dark, setDark] = useState(initialDark);

  function onChange(next: boolean) {
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    document.cookie = `theme=${next ? 'dark' : 'light'}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <Switch
      checked={dark}
      onCheckedChange={onChange}
      checkedIcon={<Moon aria-hidden className="size-4" />}
      uncheckedIcon={<Sun aria-hidden className="size-4" />}
    />
  )
}
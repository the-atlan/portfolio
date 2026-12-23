'use client';

import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Switch } from '../ui/switch';
import { useState } from 'react';

type ThemeToggleProps = {
  initialDark: boolean;
  lockOn?: 'dark' | 'light'
};

export function ThemeToggle({ initialDark, lockOn }: ThemeToggleProps) {
  const t = useTranslations('Controls');
  const [dark, setDark] = useState(initialDark);

  function onChange(next: boolean) {
    let nextTheme = lockOn ? lockOn === 'dark' : next;
    
    setDark(nextTheme);
    document.documentElement.classList.toggle('dark', nextTheme);
    document.cookie = `theme=${nextTheme ? 'dark' : 'light'}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <Switch
      checked={lockOn ? lockOn === 'dark' : dark}
      onCheckedChange={onChange}
      checkedIcon={<Moon aria-hidden className="size-4" />}
      uncheckedIcon={<Sun aria-hidden className="size-4" />}
    />
  )
}
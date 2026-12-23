import { cookies } from 'next/headers';
import { ThemeToggle } from '@/components/controls/ThemeToggle';
import { LanguageSwitcher } from '@/components/controls/LanguageSwitcher';
import { Link } from '@/i18n/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { Button } from '../ui/button';
import { MobileMenu } from './MobileMenu';

type LayoutHeaderProps = {
  children?: React.ReactNode;
  lockOn?: 'dark' | 'light';
};

const navigationLinks = [
  { href: '/', labelKey: 'navigation.home' },
  { href: '/avara', labelKey: 'navigation.avara' },
];

export async function LayoutHeader({ children, lockOn }: LayoutHeaderProps) {
  const t = await getTranslations('Home');
  const locale = await getLocale();
  const initialDark = (await cookies()).get('theme')?.value !== 'light';

  return (
    <header className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-4 p-4 md:p-0">
      <div className="flex flex-row items-center gap-8">
        <div className="flex flex-row items-center gap-2">
          <MobileMenu
            links={navigationLinks}
            menuLabel={t('navigation.menu')}
            side={locale === 'fa' ? 'right' : 'left'}
          />
          <Link href="/" dir="ltr" className="text-lg font-bold">
            atlan<span className="text-accent">_</span>
          </Link>
        </div>
        <nav className="hidden flex-row gap-4 md:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-accent"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {/* <LanguageSwitcher /> */}
        {children}
        <ThemeToggle initialDark={initialDark} lockOn={lockOn} />
      </div>
    </header>
  );
}
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TerminalWindow } from '@/components/terminal/TerminalWindow';
import { Whoami } from '@/components/sections/Whoami';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { ThemeToggle } from '@/components/controls/ThemeToggle';
import { LanguageSwitcher } from '@/components/controls/LanguageSwitcher';
import { Experiences } from '@/components/sections/Experiences';
import { Skills } from '@/components/sections/Skills';
import { Volunteers } from '@/components/sections/Volunteers';
import { Languages } from '@/components/sections/Languages';
import { cookies } from 'next/headers';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');

  const initialDark = (await cookies()).get('theme')?.value !== 'light';

  return (
    <main className="flex min-h-screen flex-col items-center gap-10 px-6 pb-16 pt-6">
      <header className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-4">
        <div dir="ltr" className="text-lg font-bold">
          atlan<span className="text-accent">_</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* <LanguageSwitcher /> */}
          <ThemeToggle initialDark={initialDark} />
        </div>
      </header>

      <TerminalWindow>
        <Whoami />
        <Experiences />
        <Skills />
        <Projects />
        <Volunteers />
        <Languages />
        <Contact />
      </TerminalWindow>

      <p className="text-xs text-muted">{t('hint')}</p>
    </main>
  );
}
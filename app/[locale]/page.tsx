import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TerminalWindow } from '@/components/terminal/TerminalWindow';
import { Whoami } from '@/components/sections/Whoami';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Experiences } from '@/components/sections/Experiences';
import { Skills } from '@/components/sections/Skills';
import { Volunteers } from '@/components/sections/Volunteers';
import { Languages } from '@/components/sections/Languages';
import { cookies } from 'next/headers';
import { LayoutHeader } from '@/components/layout/LayoutHeader';


export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Home');

  const initialDark = (await cookies()).get('theme')?.value !== 'light';

  return (
    <main className="flex min-h-screen flex-col items-center gap-4 md:gap-10 px-2 md:px-6 pb-16 pt-6">
      <LayoutHeader />

      <p className="text-xs text-muted">{t('warning')}</p>

      <TerminalWindow>
        <Whoami />
        {/* <Experiences /> */}
        {/* <Skills /> */}
        <Projects />
        {/* <Volunteers /> */}
        {/* <Languages /> */}
        <Contact />
      </TerminalWindow>

      <p className="text-xs text-muted">{t('hint')}</p>
    </main>
  );
}
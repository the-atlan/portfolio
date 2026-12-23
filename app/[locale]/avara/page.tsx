import { LayoutHeader } from '@/components/layout/LayoutHeader';
import { AvaraHero } from '@/components/projects/avara/AvaraHero';
import { AvaraPopup } from '@/components/projects/avara/AvaraPopup';
import { AvaraSoundToggle } from '@/components/projects/avara/AvaraSoundToggle';
import { AvaraWelcome } from '@/components/projects/avara/AvaraWelcome';
import { getTranslations } from 'next-intl/server';
import { cookies } from 'next/headers';

export default async function AvaraPage() {
  return (
    <main className="flex min-h-screen flex-col items-center gap-10 pb-16 pt-6">
      <LayoutHeader lockOn="dark">
        <AvaraSoundToggle />
      </LayoutHeader>

      <div className='w-full'>
        <AvaraHero />
      </div>

      <AvaraWelcome />
    </main>
  );
}
import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { TypedCommand } from '@/components/terminal/TypedCommand';

export function Whoami() {
  const t = useTranslations('Home');
  return (
    <section className="flex flex-col gap-4">
      <Prompt>
        <TypedCommand text="whoami" />
      </Prompt>
      <div className="flex flex-col gap-1">
        <h1 dir="ltr" className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
          Atlan
        </h1>
        <p dir="ltr" className="text-xl text-muted">Erfan Mashari</p>
      </div>
      <p className="text-xl font-semibold text-accent">{t('role')}</p>
      <p className="max-w-xl">{t('about')}</p>
    </section>
  );
}
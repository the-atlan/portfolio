import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { volunteers } from '@/lib/volunteers';

export function Volunteers() {
  const t = useTranslations('Volunteers');
  return (
    <section className="flex flex-col gap-4">
      <Prompt>cat volunteers.txt</Prompt>
      <ul className="flex flex-col gap-3">
        {volunteers.map((v) => (
          <li
            key={v.key}
            className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-line p-4"
          >
            <span dir="ltr" className="basis-60 font-semibold text-accent">{v.dir}</span>
            <div className="min-w-0 flex-1 basis-72">
              <p className="text-sm text-semibold">{t(v.key)}</p>
              <p dir="ltr" className="text-start text-sm text-muted">{v.stack}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
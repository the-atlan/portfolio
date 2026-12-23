import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { projects } from '@/lib/projects';
import Link from 'next/link';

export function Projects() {
  const t = useTranslations('Projects');
  return (
    <section className="flex flex-col gap-4">
      <Prompt>ls projects/</Prompt>
      <ul className="flex flex-col gap-3">
        {projects.map((p) => (
          <Link
            key={p.key}
            href={p.dir}
          >
            <li
              key={p.key}
              className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-line hover:border-accent p-4"
            >
              <span dir="ltr" className="basis-60 font-semibold text-accent">{p.dir}</span>
              <div className="min-w-0 flex-1 basis-72">
                <p className="text-sm text-semibold">{t(p.key)}</p>
                <p dir="ltr" className="text-start text-sm text-muted">{p.stack}</p>
              </div>
            </li>
          </Link>
        ))}
      </ul>
    </section>
  );
}
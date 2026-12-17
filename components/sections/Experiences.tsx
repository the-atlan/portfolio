"use client"

import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { projects } from '@/lib/projects';
import { experiences } from '@/lib/experiences';
import { Badge } from '../ui/badge';
import { useState } from 'react';
import { Button } from '../ui/button';

export function Experiences() {
  const [showMore, setShowMore] = useState(false);

  const t = useTranslations('Experiences');

  const toggleShowMore = () => {
    setShowMore(!showMore);
  };

  return (
    <section className="flex flex-col gap-4">
      <Prompt>cat experience.log</Prompt>
      <ul className="flex flex-col gap-3">
        {experiences.map((p) => (
          <li
            key={p.id}
            className="flex flex-wrap gap-x-6 gap-y-2 rounded-xl border border-line p-4"
          >
            <span dir="ltr" className="basis-60 font-semibold text-muted text-sm">{t(`${p.id}.dates`)}</span>
            <div className="min-w-0 flex-1 basis-72">
              <h3 className="font-semibold text-accent text-lg">{t(`${p.id}.company`)}</h3>
              <p className="text-muted">{t(`${p.id}.role`)}</p>
              <div className="flex flex-row flex-wrap gap-2">
                {(t.raw(`${p.id}.metrics`) as string[]).map((metric: string, index: number) => (
                  <Badge key={index} className="text-accent border-accent text-xs p-3 my-3" variant="outline">
                    {metric}
                  </Badge>
                ))}
              </div>
              <ul className="flex flex-col gap-2">
                {(t.raw(`${p.id}.bullets`) as string[]).map((bullet: string, index: number) => showMore ? (
                  <li key={index} className="text-start text-sm">
                    <span className="text-accent">{'>'}</span> {bullet}
                  </li>
                ) : index < 3 ? (
                  <li key={index} className="text-start text-sm">
                    <span className="text-accent">{'>'}</span> {bullet}
                  </li>
                ) : null)}
              </ul>
              <button className="text-accent underline text-sm cursor-pointer mt-3" onClick={toggleShowMore}>
                {showMore ? t('less') : t('more', { count: (t.raw(`${p.id}.bullets`) as string[]).length - 3 })}
              </button>
              <p dir="ltr" className="text-start text-sm text-muted mt-4">{p.stack}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
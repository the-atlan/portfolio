import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { languages } from '@/lib/languages';
  
export function Languages() {
  const t = useTranslations('Languages');
  return (
    <section className="flex flex-col gap-4">
      <Prompt>cat languages.txt</Prompt>
      <ul className="flex flex-col gap-3">
        {languages.map((lang) => (
          <li
            key={lang.key}
            className="flex flex-row flex-wrap items-center gap-x-6 gap-y-2"
          >
            <span dir="ltr" className="basis-50 font-semibold">{t(`${lang.key}.text`)}</span>
            <div className="min-w-0 flex flex-row items-center flex-1 basis-72 gap-4">
              <div className="flex flex-row gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <span
                    key={index}
                    className={`w-8 rounded-xs text-xs p-1 ${index < lang.level ? 'bg-accent' : 'bg-muted/50'}`}
                  />
                ))}
              </div>
              <p dir="ltr" className="text-start text-sm text-muted">{t(`${lang.key}.level`)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
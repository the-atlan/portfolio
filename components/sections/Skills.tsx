import { useTranslations } from 'next-intl';
import { Prompt } from '@/components/terminal/Prompt';
import { skills } from '@/lib/skills';
import { Badge } from '../ui/badge';
  
export function Skills() {
  const t = useTranslations('Skills');
  return (
    <section className="flex flex-col gap-4">
      <Prompt>ls skills/</Prompt>
      <ul className="flex flex-col gap-3">
        {skills.map((skill) => (
          <li
            key={skill.key}
            className="flex flex-wrap gap-x-6 gap-y-2 my-1"
          >
            <span dir="ltr" className="basis-60 font-semibold text-muted">{t(skill.key)}</span>
            <div className="min-w-0 flex-1 basis-72">
              <div className="flex flex-row flex-wrap gap-2">
                {skill.items.map((item: string) => (
                  <Badge key={item} className={`${skill.key === "core" && "text-accent border-accent"} rounded-sm text-xs p-3`} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
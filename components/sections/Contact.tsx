import { Prompt } from '@/components/terminal/Prompt';

export function Contact() {
  return (
    <section className="flex flex-col gap-3">
      <Prompt>cat contact.txt</Prompt>
      <div dir="ltr" className="flex flex-col gap-1">
        <div className="flex flex-col sm:flex-row">
          <span className="inline-block w-24 text-muted">email</span>
          <a className="hover:underline" href="mailto:the.atlan.id@gmail.com">erfanmashari2@gmail.com</a>
        </div>
        <div className="flex flex-col sm:flex-row">
          <span className="inline-block w-24 text-muted">linkedin</span>
          <a className="hover:underline" href="https://linkedin.com/in/erfan-mashari">linkedin.com/in/erfan-mashari</a>
        </div>
        <div className="flex flex-col sm:flex-row">
          <span className="inline-block w-24 text-muted">github</span>
          <a className="hover:underline" href="https://github.com/the-atlan">github.com/the-atlan</a>
        </div>
      </div>
      <Prompt>
        <span className="cursor inline-block h-[1.1em] w-[0.6em] translate-y-[0.15em] bg-accent" />
      </Prompt>
    </section>
  );
}
export function Prompt({ children }: { children?: React.ReactNode }) {
  return (
    <div dir="ltr" className="text-accent">
      atlan@portfolio:~$ <span className="text-foreground">{children}</span>
    </div>
  );
}
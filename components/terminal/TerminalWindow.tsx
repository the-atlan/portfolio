export function TerminalWindow({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-line bg-win">
      <div dir="ltr" className="flex h-11 items-center gap-2 border-b border-line bg-bar px-4">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center text-xs text-muted">atlan@portfolio: ~</span>
        <span className="w-[52px]" />
      </div>
      <div className="flex flex-col gap-8 p-8 pb-10">{children}</div>
    </div>
  );
}
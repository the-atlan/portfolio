"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

function Switch({
  className,
  checkedIcon,
  uncheckedIcon,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  checkedIcon?: React.ReactNode;
  uncheckedIcon?: React.ReactNode;
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(
        'peer inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-line border-accent p-0.5 outline-none transition-colors',
        'focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50',
        'data-[state=checked]:bg-bar data-[state=unchecked]:bg-bar',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none flex size-6 items-center justify-center rounded-full bg-accent text-background transition-transform',
          'translate-x-0 dark:translate-x-[26px] rtl:dark:-translate-x-[26px]',
        )}
      >
        <span className="hidden dark:block">{checkedIcon}</span>
        <span className="dark:hidden">{uncheckedIcon}</span>
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch }

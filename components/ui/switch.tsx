"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { cn } from "cn"

type SwitchProps = Omit<React.ComponentProps<typeof SwitchPrimitive.Root>, 'checked'> & {
  checked: boolean;
  checkedIcon?: React.ReactNode;
  uncheckedIcon?: React.ReactNode;
};

function Switch({ className, checked, checkedIcon, uncheckedIcon, ...props }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      checked={checked}
      className={cn(
        'peer inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-line bg-bar p-0.5 outline-none transition-colors',
        'focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          'pointer-events-none flex size-6 items-center justify-center rounded-full bg-accent text-background transition-transform',
          checked ? 'translate-x-[26px] rtl:-translate-x-[26px]' : 'translate-x-0',
        )}
      >
        {checked ? checkedIcon : uncheckedIcon}
      </SwitchPrimitive.Thumb>
    </SwitchPrimitive.Root>
  );
}

export { Switch }

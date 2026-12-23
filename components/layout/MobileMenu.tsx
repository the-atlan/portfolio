'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';

type MobileMenuProps = {
    links: { href: string; labelKey: string }[];
    menuLabel: string;
    side?: 'left' | 'right';
};

export function MobileMenu({ links, menuLabel, side = 'left' }: MobileMenuProps) {
    const t = useTranslations('Home');
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
                aria-label={menuLabel}
                className="grid size-11 place-items-center rounded-lg border border-line text-foreground md:hidden"
            >
                <Menu aria-hidden className="size-5" />
            </SheetTrigger>

            <SheetContent side={side} className="w-72 border-line bg-win text-foreground">
                <SheetHeader>
                    <SheetTitle dir="ltr" className="text-accent">atlan_</SheetTitle>
                    <SheetDescription className="sr-only">{menuLabel}</SheetDescription>
                </SheetHeader>

                <nav className="flex flex-col gap-1 px-4">
                    {links.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="rounded-lg px-3 py-2 text-start text-lg text-foreground transition-colors hover:bg-bar hover:text-accent"
                        >
                            {t(link.labelKey)}
                        </Link>
                    ))}
                </nav>
            </SheetContent>
        </Sheet>
    );
}
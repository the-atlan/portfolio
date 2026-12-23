"use client"

import { SpriteFill } from "@/components/common/SpriteFill";
import { useAvaraAudio } from "./AvaraAudio";

const SHEET = { src: "/ui/avara/button-sheet.webp", sheetW: 500, sheetH: 500 };
const FRAME = { x: 21, y: 195, w: 367, h: 127 };
const CORNER = { x: 19, y: 24, w: 47, h: 49 };

const CORNERS = [
    "top-0 left-0",
    "top-0 right-0 -scale-x-100",
    "bottom-0 right-0 -scale-x-100 -scale-y-100",
    "bottom-0 left-0 -scale-y-100",
];

type AvaraButtonProps = {
    children: React.ReactNode;
    onClick?: () => void;
    href?: string;
};

export function AvaraButton({ children, onClick, href }: AvaraButtonProps) {
    const { play } = useAvaraAudio();

    const className =
        "min-w-32 relative flex justify-center items-center gap-2 px-8 py-2 transition-transform duration-200 ease-out hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50";

    const handleClick = () => {
        play("click");
        onClick?.();
    };

    const content = (
        <>
            <SpriteFill fill {...SHEET} {...FRAME} />
            {CORNERS.map((position) => (
                <SpriteFill key={position} className={`w-4 h-4 ${position}`} {...SHEET} {...CORNER} />
            ))}
            <span className="z-10">{children}</span>
        </>
    );

    if (href) {
        return (
            <a href={href} onClick={handleClick} className={className}>
                {content}
            </a>
        );
    }

    return (
        <button type="button" onClick={handleClick} className={className}>
            {content}
        </button>
    );
}
"use client"

import { SpriteFill } from "@/components/common/SpriteFill";
import { AvaraButton } from "./AvaraButton";
import { useTranslations } from "next-intl";
import { useState } from "react";

const BACKGROUND_SHEET = { src: "/ui/avara/menu-background.png", sheetW: 500, sheetH: 500 };
const FRAME_SHEET = { src: "/ui/avara/menu-frame.webp", sheetW: 1254, sheetH: 1254 };
const BACKGROUND = { x: 14, y: 362, w: 344, h: 121 };
const TOP_BORDER = { x: 268, y: 51, w: 718, h: 103 };
const X_BORDER = { x: 1146, y: 276, w: 54, h: 707 };
const BOTTOM_BORDER = { x: 267, y: 1140, w: 750, h: 51 };
const CORNER = { x: 1026, y: 50, w: 182, h: 179 };

const CORNERS = [
    "top-0 right-0",
    "top-0 left-0 -scale-x-100",
    "bottom-0 left-0 -scale-x-100 -scale-y-100",
    "bottom-0 right-0 -scale-y-100",
];

type AvaraPopupProps = {
    children?: React.ReactNode;
    title?: string;
    description?: string;
    onClose?: () => void;
};

export function AvaraPopup({ children, title, description, onClose }: AvaraPopupProps) {
    const [show, setShow] = useState(true);

    const t = useTranslations('Avara');

    const closePopup = () => {
        setShow(false);
        onClose?.();
    }

    const content = (
        <>
            <SpriteFill fill {...BACKGROUND_SHEET} {...BACKGROUND} />
            <SpriteFill className={`w-40 h-5 top-0 left-1/2 -translate-x-1/2`} {...FRAME_SHEET} {...TOP_BORDER} />
            <SpriteFill className={`w-full h-4.5 bottom-0`} {...FRAME_SHEET} {...BOTTOM_BORDER} />
            <SpriteFill className={`w-4.5 h-full left-0`} {...FRAME_SHEET} {...X_BORDER} />
            <SpriteFill className={`w-4.5 h-full right-0`} {...FRAME_SHEET} {...X_BORDER} />
            {CORNERS.map((position) => (
                <SpriteFill key={position} className={`w-10 h-10 ${position}`} {...FRAME_SHEET} {...CORNER} />
            ))}
            <span className="z-10">{children}</span>
        </>
    );

    return show && (
        <div className="w-full h-screen fixed top-0 left-0 flex flex-col justify-center items-center gap-8 bg-black/70 p-8">
            <div className="relative flex min-h-72 w-full max-w-lg items-center justify-center p-10 pointer-events-auto">
                {children ? children : (
                    <div className="z-10 flex max-h-[50vh] w-full flex-col items-center gap-4 overflow-y-auto">
                        <h2 className="text-center text-2xl font-bold">{title}</h2>
                        <p className="text-justify break-words">{description}</p>
                    </div>
                )}
                {content}
            </div>
            <AvaraButton onClick={closePopup}>
                {t('close')}
            </AvaraButton>
        </div>
    );
}
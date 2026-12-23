"use client"

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AvaraPopup } from "./AvaraPopup";

const AVARA_WELCOME_KEY = "avara_welcome";

export function AvaraWelcome() {
    const t = useTranslations('Avara');
    const [show, setShow] = useState(false);

    useEffect(() => {
        try {
            if (localStorage.getItem(AVARA_WELCOME_KEY) !== '1') setShow(true);
        } catch {
            setShow(true);
        }
    }, []);

    const close = () => {
        try {
            localStorage.setItem(AVARA_WELCOME_KEY, '1');
        } catch {}
        setShow(false);
    };

    if (!show) return null;

    return (
        <AvaraPopup
            title={t('welcome.title')}
            description={t('welcome.description')}
            onClose={close}
        />
    );
}
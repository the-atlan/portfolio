import { Prompt } from "@/components/terminal/Prompt";
import Image, { getImageProps } from "next/image";
import { getTranslations } from "next-intl/server";
import derafshKaviani from "@/assets/avara/derafsh-kaviani.webp"
import heroDesktop from "@/assets/avara/hero-desktop.webp"
import heroMobile from "@/assets/avara/hero-mobile.webp"
import { AvaraButton } from "./AvaraButton";
import Link from "next/link";

export async function AvaraHero() {
    const t = await getTranslations('Avara');

    const common = { alt: "", fill: true, sizes: "100vw", preload: true, className: "-z-10 object-cover object-center" };
    const { props: { srcSet: desktopSrcSet } } = getImageProps({ ...common, src: heroDesktop });
    const { props: { srcSet: mobileSrcSet, ...imgProps } } = getImageProps({ ...common, src: heroMobile });

    return (
        <section className="w-full isolate min-h-[80vh] relative flex flex-col gap-4 px-4 sm:px-16">
            <Image
                src={derafshKaviani}
                alt=""
                width={150}
                height={150}
                className="self-center md:self-start"
            />

            <picture>
                <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
                <img {...imgProps} alt="" />
            </picture>

            <div className="absolute top-0 left-0 -z-10 h-full w-full bg-linear-to-r from-background to-background/0 md:w-1/2" />
            <div className="absolute bottom-0 left-0 -z-10 h-1/6 w-full bg-linear-to-t from-background to-background/0" />
            <div className="absolute top-0 left-0 -z-10 h-1/6 w-full bg-linear-to-b from-background to-background/0" />

            <Prompt>avara --version 1.2.1 --platform android</Prompt>
            <h1 className="self-center md:self-start text-6xl md:text-8xl text-accent font-bold">{t('title')}</h1>
            <p className="max-w-140 text-justify text-lg ">{t('description')}</p>

            <div className="flex flex-row gap-6">
                <AvaraButton
                    href="https://github.com/the-atlan/avara-releases/releases/download/v1.2.1/avara-1.2.1.apk"
                >
                    {t('download')}
                </AvaraButton>
                <Link
                    target="_blank"
                    href="https://github.com/the-atlan/avara-releases/releases"
                >
                    <AvaraButton>
                        {t('releases')}
                    </AvaraButton>
                </Link>
            </div>
        </section>
    );
}
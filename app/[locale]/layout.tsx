import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { JetBrains_Mono, Vazirmatn } from 'next/font/google';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import '../globals.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });
const vazir = Vazirmatn({ subsets: ['arabic', 'latin'], variable: '--font-vazir' });

export const metadata: Metadata = {
  title: 'Erfan Mashari | Atlan',
  description: 'Software engineer.',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const isDark = (await cookies()).get('theme')?.value !== 'light';

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      dir={'ltr'}
      className={`${jetbrains.variable} ${vazir.variable}${isDark ? ' dark' : ''}`}
      suppressHydrationWarning
    >
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
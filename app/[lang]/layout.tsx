import type {ReactNode} from 'react';
import {notFound} from 'next/navigation';
import {getFontClassForLocale} from '@/lib/fonts';
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  type Locale,
} from '@/lib/site-config';
import '../globals.css';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({lang}));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{lang: string}>;
}) {
  const {lang} = await params;

  if (!SUPPORTED_LOCALES.includes(lang as Locale)) {
    notFound();
  }

  const locale = lang as Locale;
  const dir = LOCALE_LABELS[locale].dir;
  const fontClass = getFontClassForLocale(locale);

  return (
    <html lang={locale} dir={dir} className={fontClass}>
      <body className="bg-[#0C0C0C] text-[#D7E2EA] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

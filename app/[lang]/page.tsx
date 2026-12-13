import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import PortfolioPage from '@/components/PortfolioPage';
import {buildLocaleMetadata} from '@/lib/seo';
import {SUPPORTED_LOCALES, type Locale} from '@/lib/site-config';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({lang}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{lang: string}>;
}): Promise<Metadata> {
  const {lang} = await params;
  if (!SUPPORTED_LOCALES.includes(lang as Locale)) {
    return buildLocaleMetadata('en');
  }
  return buildLocaleMetadata(lang as Locale);
}

export default async function LocalizedPage({
  params,
}: {
  params: Promise<{lang: string}>;
}) {
  const {lang} = await params;
  if (!SUPPORTED_LOCALES.includes(lang as Locale)) {
    notFound();
  }
  return <PortfolioPage locale={lang as Locale} />;
}

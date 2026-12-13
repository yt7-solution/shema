import {
  Kanit,
  Noto_Sans_Arabic,
  Noto_Sans_Ethiopic,
} from 'next/font/google';
import type {Locale} from './site-config';

export const kanit = Kanit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700', '800', '900'],
  display: 'swap',
});

export const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '700', '800', '900'],
  display: 'swap',
});

export const notoArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '700', '800', '900'],
  display: 'swap',
});

export function getFontClassForLocale(locale: Locale): string {
  if (locale === 'am') {
    return `${kanit.className} ${notoEthiopic.className}`;
  }
  if (locale === 'ar') {
    return `${kanit.className} ${notoArabic.className}`;
  }
  return kanit.className;
}

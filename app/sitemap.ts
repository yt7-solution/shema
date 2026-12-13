import type {MetadataRoute} from 'next';
import {SITE_CONFIG, SUPPORTED_LOCALES} from '@/lib/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const now = new Date();

  const languageAlternates = Object.fromEntries(
    SUPPORTED_LOCALES.map((locale) => [locale, `${baseUrl}/${locale}`]),
  );

  const rootEntry: MetadataRoute.Sitemap[number] = {
    url: `${baseUrl}/`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 1,
    alternates: {
      languages: {
        ...languageAlternates,
        'x-default': `${baseUrl}/en`,
      },
    },
  };

  const localeEntries: MetadataRoute.Sitemap = SUPPORTED_LOCALES.map(
    (locale) => ({
      url: `${baseUrl}/${locale}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: locale === 'en' ? 1 : 0.9,
      alternates: {
        languages: {
          ...languageAlternates,
          'x-default': `${baseUrl}/en`,
        },
      },
    }),
  );

  return [rootEntry, ...localeEntries];
}

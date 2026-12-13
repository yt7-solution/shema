import type {Metadata} from 'next';
import {
  SITE_CONFIG,
  SUPPORTED_LOCALES,
  type Locale,
} from './site-config';
import {TRANSLATIONS} from './translations';

export function buildLocaleMetadata(
  locale: Locale,
  isRoot = false,
): Metadata {
  const t = TRANSLATIONS[locale];
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const canonicalPath = isRoot ? '/' : `/${locale}`;
  const canonicalUrl = `${baseUrl}${canonicalPath}`;

  const languages: Record<string, string> = Object.fromEntries(
    SUPPORTED_LOCALES.map((loc) => [loc, `${baseUrl}/${loc}`]),
  );
  languages['x-default'] = `${baseUrl}/en`;

  return {
    metadataBase: new URL(baseUrl),
    title: t.meta.title,
    description: t.meta.description,
    icons: {
      icon: [
        {url: '/favicon.ico', sizes: '32x32'},
        {url: '/icon-32.png', type: 'image/png', sizes: '32x32'},
        {url: '/icon-512.png', type: 'image/png', sizes: '512x512'},
      ],
      apple: [
        {url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png'},
      ],
    },
    alternates: {
      canonical: canonicalUrl,
      languages,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      title: t.meta.title,
      description: t.meta.description,
      siteName: SITE_CONFIG.brandName,
      locale,
      images: [
        {
          url: `${baseUrl}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandName} — ${t.hero.subtitle}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.title,
      description: t.meta.description,
      images: [`${baseUrl}/og-image.png`],
    },
  };
}

export function buildJsonLdGraph(locale: Locale) {
  const t = TRANSLATIONS[locale];
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, '');
  const pageUrl = `${baseUrl}/${locale}`;

  const personId = `${baseUrl}/#person`;
  const orgId = `${baseUrl}/#organization`;
  const businessId = `${baseUrl}/#professional-service`;
  const websiteId = `${baseUrl}/#website`;
  const logoUrl = `${baseUrl}/icon-512.png`;

  const serviceEntities = t.services.items.map((service) => ({
    '@type': 'Service',
    '@id': `${baseUrl}/#service-${service.number}`,
    name: service.title,
    description: service.description,
    provider: {'@id': orgId},
    areaServed: {
      '@type': 'Country',
      name: SITE_CONFIG.location,
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': orgId,
        name: SITE_CONFIG.brandName,
        alternateName: 'ሽመና',
        url: baseUrl,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl,
          width: 512,
          height: 512,
        },
        founder: {'@id': personId},
        sameAs: [
          `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          `https://t.me/${SITE_CONFIG.telegramUsername}`,
        ],
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: SITE_CONFIG.personName,
        url: pageUrl,
        image: `${baseUrl}/images/hero-portrait.webp`,
        worksFor: {'@id': orgId},
        jobTitle: 'Web Developer, AI Automation & Digital Marketing Specialist',
        description: t.hero.tagline,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'ET',
          addressRegion: SITE_CONFIG.location,
        },
        sameAs: [
          `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          `https://t.me/${SITE_CONFIG.telegramUsername}`,
        ],
      },
      {
        '@type': 'ProfessionalService',
        '@id': businessId,
        name: SITE_CONFIG.brandName,
        url: pageUrl,
        logo: logoUrl,
        image: `${baseUrl}/og-image.png`,
        description: t.meta.description,
        founder: {'@id': personId},
        parentOrganization: {'@id': orgId},
        areaServed: [
          {
            '@type': 'Country',
            name: SITE_CONFIG.location,
          },
          'Worldwide',
        ],
        availableLanguage: ['English', 'Amharic', 'Arabic', 'French', 'Afaan Oromo'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.services.heading,
          itemListElement: serviceEntities.map((s) => ({'@id': s['@id']})),
        },
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: baseUrl,
        name: SITE_CONFIG.brandName,
        inLanguage: locale,
        publisher: {'@id': orgId},
      },
      ...serviceEntities,
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export const SUPPORTED_LOCALES = ['en', 'am', 'ar', 'fr', 'om'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const LOCALE_LABELS: Record<
  Locale,
  {code: string; nativeName: string; dir: 'ltr' | 'rtl'}
> = {
  en: {code: 'EN', nativeName: 'English', dir: 'ltr'},
  am: {code: 'AM', nativeName: 'አማርኛ', dir: 'ltr'},
  ar: {code: 'AR', nativeName: 'العربية', dir: 'rtl'},
  fr: {code: 'FR', nativeName: 'Français', dir: 'ltr'},
  om: {code: 'OM', nativeName: 'Afaan Oromoo', dir: 'ltr'},
};

export const SITE_CONFIG = {
  brandName: 'Shema',
  personName: 'Yonas',
  logoSymbolUrl: 'https://ik.imagekit.io/eadi3b56j/logo.png',
  logoSymbolDimensions: {width: 1254, height: 1254},
  whatsappNumber: '[NUMBER]',
  telegramUsername: '[USERNAME]',
  location: 'Ethiopia',
  siteUrl: process.env.APP_URL || 'https://example.com',
  marqueeKeywords: [
    'Web Development',
    'AI Automation',
    'Chatbots',
    'Voice Agents',
    'Facebook Ads',
    'TikTok Ads',
    'Instagram Ads',
    'SEO',
    'GEO',
    'CRM',
    'E-commerce',
  ],
  decorativeImages: {
    heroPortrait: {
      src: '/images/hero-portrait.webp',
      width: 1040,
      height: 1126,
    },
    moonIcon: {
      src: '/images/moon-icon.webp',
      width: 420,
      height: 420,
    },
    decorObject: {
      src: '/images/decor-object.webp',
      width: 420,
      height: 446,
    },
    legoIcon: {
      src: '/images/lego-icon.webp',
      width: 420,
      height: 511,
    },
    decorGroup: {
      src: '/images/decor-group.webp',
      width: 440,
      height: 432,
    },
  },
} as const;

export function getWhatsAppUrl(prefillMessage?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (!prefillMessage) return base;
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

export function getTelegramUrl(): string {
  return `https://t.me/${SITE_CONFIG.telegramUsername}`;
}

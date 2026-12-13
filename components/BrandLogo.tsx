import Image from 'next/image';
import Link from 'next/link';
import {SITE_CONFIG, type Locale} from '@/lib/site-config';

interface BrandLogoProps {
  locale: Locale;
  wordmark: string;
  tagline: string;
  ariaLabel?: string;
  variant?: 'nav' | 'footer';
  priority?: boolean;
  className?: string;
}

export default function BrandLogo({
  locale,
  wordmark,
  tagline,
  ariaLabel = 'Shema home',
  variant = 'nav',
  priority = false,
  className = '',
}: BrandLogoProps) {
  const isFooter = variant === 'footer';
  const isAmharic = locale === 'am';
  const isArabic = locale === 'ar';

  const symbolSizeClass = isFooter
    ? 'h-14 w-14'
    : 'h-10 w-10 md:h-12 md:w-12';

  const wordmarkSizeClass = isFooter ? 'text-3xl' : 'text-xl md:text-2xl';

  const wordmarkTrackingClass = isAmharic
    ? 'tracking-[0.02em]'
    : 'uppercase tracking-[0.12em]';

  const taglineTrackingClass =
    isAmharic || isArabic ? 'tracking-[0.08em]' : 'tracking-[0.35em]';

  return (
    <Link
      href={`/${locale}`}
      aria-label={ariaLabel}
      className={`group inline-flex items-center gap-2.5 md:gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA] ${className}`}
    >
      <Image
        src={SITE_CONFIG.logoSymbolUrl}
        width={SITE_CONFIG.logoSymbolDimensions.width}
        height={SITE_CONFIG.logoSymbolDimensions.height}
        alt="Shema logo"
        priority={priority}
        referrerPolicy="no-referrer"
        className={`${symbolSizeClass} object-contain shrink-0 mix-blend-lighten transition-transform duration-300 ease-out group-hover:scale-105 group-hover:rotate-0 motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
      />

      <span className="flex flex-col justify-center min-w-0">
        <span
          className={`brand-wordmark font-extrabold leading-none whitespace-nowrap ${wordmarkSizeClass} ${wordmarkTrackingClass}`}
        >
          {wordmark}
        </span>

        <span
          className={`${isFooter ? 'block' : 'hidden md:block'} text-[10px] text-[#8A97A6] font-light uppercase leading-none mt-1.5 whitespace-nowrap ${taglineTrackingClass}`}
        >
          {tagline}
        </span>
      </span>
    </Link>
  );
}

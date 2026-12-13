import Image from 'next/image';
import {SITE_CONFIG} from '@/lib/site-config';
import type {TranslationContent} from '@/lib/translations';
import BrandLogo from './BrandLogo';
import ContactButton from './ContactButton';
import FadeIn from './FadeIn';
import LanguageSwitcher from './LanguageSwitcher';
import Magnet from './Magnet';
import MobileNavMenu from './MobileNavMenu';

interface HeroSectionProps {
  t: TranslationContent;
}

export default function HeroSection({t}: HeroSectionProps) {
  const portrait = SITE_CONFIG.decorativeImages.heroPortrait;
  const navItems = [
    {href: '#about', label: t.nav.about},
    {href: '#services', label: t.nav.services},
    {href: '#inspiration', label: t.nav.work},
    {href: '#contact', label: t.nav.contact},
  ];

  return (
    <section
      className="relative min-h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{overflowX: 'clip'}}
    >
      {/* Top Navigation */}
      <FadeIn as="header" immediate delay={0} y={-20} className="relative z-40">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-3 px-4 sm:px-6 md:px-10 pt-5 sm:pt-6 md:pt-8"
        >
          <BrandLogo
            locale={t.locale}
            wordmark={t.brand.wordmark}
            tagline={t.brand.tagline}
            ariaLabel={t.brand.ariaLabel}
            variant="nav"
            priority
          />

          {/* Desktop Navigation + Language Switcher */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm lg:text-lg hover:opacity-70 transition-opacity duration-200 whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
            <LanguageSwitcher
              currentLocale={t.locale}
              label={t.nav.languageLabel}
            />
          </div>

          {/* Mobile Controls: Language Switcher + Menu Button aligned right */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <LanguageSwitcher
              currentLocale={t.locale}
              label={t.nav.languageLabel}
            />
            <MobileNavMenu
              items={navItems}
              openLabel={t.nav.menuOpenLabel}
              closeLabel={t.nav.menuCloseLabel}
            />
          </div>
        </nav>
      </FadeIn>

      {/* Hero Display Headline & Crawlable Subtitle */}
      <div className="relative z-20 px-4 sm:px-6 md:px-10">
        <div className="overflow-hidden">
          <FadeIn immediate delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[10.5vw] sm:text-[11.5vw] md:text-[12.5vw] lg:text-[13vw] mt-6 sm:mt-4 md:-mt-2">
              {t.hero.greeting}
            </h1>
          </FadeIn>
        </div>

        <FadeIn immediate delay={0.25} y={16}>
          <p className="text-[#D7E2EA]/85 font-normal tracking-wide text-xs sm:text-sm md:text-base lg:text-lg mt-3 sm:mt-4 max-w-3xl">
            {t.hero.subtitle}
          </p>
        </FadeIn>
      </div>

      {/* Centered Magnetic Portrait */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[260px] sm:w-[350px] md:w-[430px] lg:w-[500px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 pointer-events-none sm:pointer-events-auto">
        <FadeIn immediate delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <Image
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
              alt={t.hero.portraitAlt}
              priority
              fetchPriority="high"
              className="w-full h-auto object-contain select-none"
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar: Tagline + Contact CTA */}
      <div className="relative z-20 flex justify-between items-end gap-4 px-4 sm:px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 mt-auto">
        <FadeIn immediate delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[165px] sm:max-w-[240px] md:max-w-[300px]"
            style={{fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)'}}
          >
            {t.hero.tagline}
          </p>
        </FadeIn>

        <FadeIn immediate delay={0.5} y={20}>
          <ContactButton label={t.hero.contactCta} />
        </FadeIn>
      </div>
    </section>
  );
}

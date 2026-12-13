import Link from 'next/link';
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  getTelegramUrl,
  getWhatsAppUrl,
} from '@/lib/site-config';
import type {TranslationContent} from '@/lib/translations';
import BrandLogo from './BrandLogo';
import ContactButton from './ContactButton';

interface FooterSectionProps {
  t: TranslationContent;
}

export default function FooterSection({t}: FooterSectionProps) {
  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-4 sm:px-6 md:px-10 py-14 sm:py-16"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <BrandLogo
              locale={t.locale}
              wordmark={t.brand.wordmark}
              tagline={t.brand.tagline}
              ariaLabel={t.brand.ariaLabel}
              variant="footer"
            />
            <p className="text-[#D7E2EA]/70 text-sm sm:text-base max-w-md">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <ContactButton label={t.hero.contactCta} />
            <a
              href={getTelegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA]/40 text-[#D7E2EA] font-medium uppercase tracking-widest whitespace-nowrap px-7 py-3 text-xs sm:text-sm hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-colors duration-200"
            >
              {t.footer.telegramLabel}
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-8 border-t border-[#D7E2EA]/10 text-xs sm:text-sm text-[#D7E2EA]/60">
          <p>{t.footer.rights}</p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D7E2EA] transition-colors"
            >
              {t.footer.whatsappLabel}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={getTelegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D7E2EA] transition-colors"
            >
              {t.footer.telegramLabel}
            </a>
            <span aria-hidden="true">·</span>
            <nav aria-label={t.footer.languagesLabel} className="flex items-center gap-3">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={`/${loc}`}
                  className={`transition-colors ${
                    loc === t.locale
                      ? 'text-[#D7E2EA] font-semibold underline underline-offset-4'
                      : 'hover:text-[#D7E2EA]'
                  }`}
                >
                  {LOCALE_LABELS[loc].code}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}

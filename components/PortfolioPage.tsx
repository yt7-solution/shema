import {buildJsonLdGraph} from '@/lib/seo';
import type {Locale} from '@/lib/site-config';
import {TRANSLATIONS} from '@/lib/translations';
import AboutSection from './AboutSection';
import FaqSection from './FaqSection';
import FloatingActions from './FloatingActions';
import FooterSection from './FooterSection';
import HeroSection from './HeroSection';
import InspirationSection from './InspirationSection';
import MarqueeSection from './MarqueeSection';
import MotionProvider from './MotionProvider';
import ServicesSection from './ServicesSection';

interface PortfolioPageProps {
  locale: Locale;
}

export default function PortfolioPage({locale}: PortfolioPageProps) {
  const t = TRANSLATIONS[locale];
  const jsonLd = buildJsonLdGraph(locale);

  return (
    <MotionProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}
      />
      <div
        className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
        style={{overflowX: 'clip'}}
      >
        <main>
          <HeroSection t={t} />
          <MarqueeSection />
          <AboutSection t={t} />
          <ServicesSection t={t} />
          <InspirationSection t={t} />
          <FaqSection t={t} />
        </main>
        <FooterSection t={t} />
        <FloatingActions t={t} />
      </div>
    </MotionProvider>
  );
}

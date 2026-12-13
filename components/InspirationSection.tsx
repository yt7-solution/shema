'use client';

import {useRef} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import type {InspirationCardItem, TranslationContent} from '@/lib/translations';
import FadeIn from './FadeIn';
import {
  AiChatbotVisual,
  AiVoiceAgentVisual,
  AiWorkflowVisual,
} from './inspiration/AiAutomationVisuals';
import {
  MarketingAdGridVisual,
  MarketingAnalyticsVisual,
  MarketingSeoGeoVisual,
} from './inspiration/MarketingVisuals';
import {
  WebLighthouseVisual,
  WebMobileLandingVisual,
  WebStorefrontVisual,
} from './inspiration/WebDevVisuals';

interface InspirationCardProps {
  card: InspirationCardItem;
  index: number;
  totalCards: number;
  conceptLabel: string;
}

function CardSlots({card}: {card: InspirationCardItem}) {
  if (card.id === 'web') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 mt-5 sm:mt-6">
        <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
          <div className="w-full h-[180px] sm:h-[210px] md:h-[clamp(145px,16vw,230px)]">
            <WebStorefrontVisual ariaLabel={card.visualAlts.topLeft} />
          </div>
          <div className="w-full h-[210px] sm:h-[260px] md:h-[clamp(175px,22vw,340px)]">
            <WebMobileLandingVisual ariaLabel={card.visualAlts.bottomLeft} />
          </div>
        </div>
        <div className="md:col-span-6 h-[300px] sm:h-[380px] md:h-auto">
          <WebLighthouseVisual ariaLabel={card.visualAlts.rightTall} />
        </div>
      </div>
    );
  }

  if (card.id === 'ai') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 mt-5 sm:mt-6">
        <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
          <div className="w-full h-[180px] sm:h-[210px] md:h-[clamp(145px,16vw,230px)]">
            <AiChatbotVisual ariaLabel={card.visualAlts.topLeft} />
          </div>
          <div className="w-full h-[210px] sm:h-[260px] md:h-[clamp(175px,22vw,340px)]">
            <AiWorkflowVisual ariaLabel={card.visualAlts.bottomLeft} />
          </div>
        </div>
        <div className="md:col-span-6 h-[300px] sm:h-[380px] md:h-auto">
          <AiVoiceAgentVisual ariaLabel={card.visualAlts.rightTall} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-10 gap-3 sm:gap-4 mt-5 sm:mt-6">
      <div className="md:col-span-4 flex flex-col gap-3 sm:gap-4">
        <div className="w-full h-[180px] sm:h-[210px] md:h-[clamp(145px,16vw,230px)]">
          <MarketingAdGridVisual ariaLabel={card.visualAlts.topLeft} />
        </div>
        <div className="w-full h-[210px] sm:h-[260px] md:h-[clamp(175px,22vw,340px)]">
          <MarketingSeoGeoVisual ariaLabel={card.visualAlts.bottomLeft} />
        </div>
      </div>
      <div className="md:col-span-6 h-[300px] sm:h-[380px] md:h-auto">
        <MarketingAnalyticsVisual ariaLabel={card.visualAlts.rightTall} />
      </div>
    </div>
  );
}

function StickyInspirationCard({
  card,
  index,
  totalCards,
  conceptLabel,
}: InspirationCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="min-h-[85vh] py-4 md:py-0 md:h-[85vh] flex items-start justify-center"
    >
      <motion.article
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          top: `calc(5rem + ${index * 28}px)`,
        }}
        className="sticky w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8"
      >
        {/* Card Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black tabular-nums leading-none text-[#D7E2EA]"
              style={{fontSize: 'clamp(2.5rem, 6.5vw, 96px)'}}
            >
              {card.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60">
                {card.category}
              </span>
              <h3 className="text-xl sm:text-3xl md:text-4xl font-bold uppercase tracking-tight text-[#D7E2EA]">
                {card.title}
              </h3>
            </div>
          </div>

          <span className="inline-flex items-center rounded-full border border-[#D7E2EA]/25 bg-[#D7E2EA]/5 px-4 py-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/80 whitespace-nowrap shrink-0">
            {conceptLabel}
          </span>
        </div>

        {/* Card Bottom Row: 3 Inline SVG/Tailwind Concept Visuals */}
        <CardSlots card={card} />
      </motion.article>
    </div>
  );
}

interface InspirationSectionProps {
  t: TranslationContent;
}

export default function InspirationSection({t}: InspirationSectionProps) {
  return (
    <section
      id="inspiration"
      className="relative z-10 bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-4 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-16"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight"
          style={{fontSize: 'clamp(2.75rem, 11vw, 150px)'}}
        >
          {t.inspiration.heading}
        </h2>
        <p className="text-center text-[#D7E2EA]/70 font-light text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-4 mb-12 sm:mb-16 md:mb-24">
          {t.inspiration.subtitle}
        </p>
      </FadeIn>

      <div className="flex flex-col">
        {t.inspiration.items.map((card, index) => (
          <StickyInspirationCard
            key={card.number}
            card={card}
            index={index}
            totalCards={t.inspiration.items.length}
            conceptLabel={t.inspiration.conceptLabel}
          />
        ))}
      </div>
    </section>
  );
}

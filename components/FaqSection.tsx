'use client';

import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import type {TranslationContent} from '@/lib/translations';
import FadeIn from './FadeIn';

interface FaqSectionProps {
  t: TranslationContent;
}

export default function FaqSection({t}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-28"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-12 sm:mb-16 md:mb-20"
          style={{fontSize: 'clamp(3rem, 10vw, 130px)'}}
        >
          {t.faq.heading}
        </h2>
      </FadeIn>

      <div className="max-w-4xl mx-auto border-y border-[#D7E2EA]/15 divide-y divide-[#D7E2EA]/15">
        {t.faq.items.map((item, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${index}`;
          const buttonId = `faq-btn-${index}`;

          return (
            <div key={item.question} className="py-5 sm:py-6">
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full flex items-center justify-between gap-4 text-start py-1 text-[#D7E2EA] hover:text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
                >
                  <span className="font-medium text-base sm:text-lg md:text-xl leading-snug">
                    {item.question}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full border border-[#D7E2EA]/25 flex items-center justify-center">
                    {isOpen ? (
                      <Minus className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Plus className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>
              </h3>

              {/* Answers remain permanently in static HTML for SEO/GEO indexing */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100 mt-3'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-[#D7E2EA]/75 font-light leading-relaxed text-sm sm:text-base md:text-lg pe-8">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

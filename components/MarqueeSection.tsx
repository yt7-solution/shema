'use client';

import {useEffect, useRef, useState} from 'react';
import {useReducedMotion} from 'motion/react';
import {SITE_CONFIG} from '@/lib/site-config';

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.offsetTop;
      const calculated =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    const rafId = window.requestAnimationFrame(handleScroll);
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [prefersReducedMotion]);

  const keywords = SITE_CONFIG.marqueeKeywords;
  const row1Items = keywords.slice(0, 6);
  const row2Items = [...keywords.slice(6), keywords[0]];

  const row1Tripled = [...row1Items, ...row1Items, ...row1Items];
  const row2Tripled = [...row2Items, ...row2Items, ...row2Items];

  const shift = prefersReducedMotion ? 0 : offset - 200;

  return (
    <section
      ref={sectionRef}
      aria-label="Core capabilities"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${shift}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row1Tripled.map((keyword, idx) => (
            <div
              key={`r1-${idx}-${keyword}`}
              className="w-[240px] sm:w-[320px] md:w-[380px] h-[100px] sm:h-[130px] md:h-[150px] rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] flex items-center justify-center px-6 shrink-0"
            >
              <span className="text-[#D7E2EA] font-bold uppercase tracking-wider text-lg sm:text-2xl md:text-3xl whitespace-nowrap">
                {keyword}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          className="flex gap-3 w-max"
          style={{
            transform: `translate3d(${-shift}px, 0, 0)`,
            willChange: 'transform',
          }}
        >
          {row2Tripled.map((keyword, idx) => (
            <div
              key={`r2-${idx}-${keyword}`}
              className="w-[240px] sm:w-[320px] md:w-[380px] h-[100px] sm:h-[130px] md:h-[150px] rounded-2xl border border-[#D7E2EA]/15 bg-[#121212] flex items-center justify-center px-6 shrink-0"
            >
              <span className="text-[#D7E2EA] font-bold uppercase tracking-wider text-lg sm:text-2xl md:text-3xl whitespace-nowrap">
                {keyword}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

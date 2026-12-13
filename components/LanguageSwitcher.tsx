'use client';

import {useEffect, useRef, useState} from 'react';
import Link from 'next/link';
import {ChevronDown, Globe} from 'lucide-react';
import {
  LOCALE_LABELS,
  SUPPORTED_LOCALES,
  type Locale,
} from '@/lib/site-config';

interface LanguageSwitcherProps {
  currentLocale: Locale;
  label: string;
}

export default function LanguageSwitcher({
  currentLocale,
  label,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const current = LOCALE_LABELS[currentLocale];

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`${label}: ${current.nativeName}`}
        className="inline-flex items-center gap-1.5 text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base py-2 px-2.5 min-h-[40px] rounded-lg border border-[#D7E2EA]/25 hover:border-[#D7E2EA]/60 transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
      >
        <Globe className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{current.code}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute end-0 mt-2 w-40 rounded-2xl bg-[#141414] border border-[#D7E2EA]/25 shadow-xl py-1.5 z-50"
        >
          {SUPPORTED_LOCALES.map((loc) => {
            const item = LOCALE_LABELS[loc];
            const isActive = loc === currentLocale;
            return (
              <Link
                key={loc}
                href={`/${loc}`}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors duration-150 ${
                  isActive
                    ? 'text-white font-semibold bg-[#D7E2EA]/10'
                    : 'text-[#D7E2EA]/80 hover:text-white hover:bg-[#D7E2EA]/10'
                }`}
              >
                <span>{item.nativeName}</span>
                <span className="text-xs opacity-60">{item.code}</span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

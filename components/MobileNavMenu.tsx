'use client';

import {useEffect, useRef, useState} from 'react';
import {Menu, X} from 'lucide-react';

interface MobileNavItem {
  href: string;
  label: string;
}

interface MobileNavMenuProps {
  items: MobileNavItem[];
  openLabel: string;
  closeLabel: string;
}

export default function MobileNavMenu({
  items,
  openLabel,
  closeLabel,
}: MobileNavMenuProps) {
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

  return (
    <div ref={containerRef} className="relative md:hidden shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? closeLabel : openLabel}
        className="w-10 h-10 rounded-lg border border-[#D7E2EA]/25 text-[#D7E2EA] hover:border-[#D7E2EA]/60 transition-colors duration-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7E2EA]"
      >
        {open ? (
          <X className="w-5 h-5" aria-hidden="true" />
        ) : (
          <Menu className="w-5 h-5" aria-hidden="true" />
        )}
      </button>

      {open && (
        <div className="absolute end-0 mt-2 w-48 rounded-2xl bg-[#141414] border border-[#D7E2EA]/25 shadow-xl py-2 z-50">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium uppercase tracking-wider text-[#D7E2EA] hover:text-white hover:bg-[#D7E2EA]/10 transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

import {getWhatsAppUrl} from '@/lib/site-config';

interface ContactButtonProps {
  label: string;
  message?: string;
  className?: string;
}

export default function ContactButton({
  label,
  message,
  className = '',
}: ContactButtonProps) {
  return (
    <a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`contact-pill-btn inline-flex items-center justify-center rounded-full text-white font-medium uppercase tracking-widest whitespace-nowrap shrink-0 px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
    >
      {label}
    </a>
  );
}

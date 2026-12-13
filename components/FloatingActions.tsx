import {MessageCircle, Send} from 'lucide-react';
import {getTelegramUrl, getWhatsAppUrl} from '@/lib/site-config';
import type {TranslationContent} from '@/lib/translations';

interface FloatingActionsProps {
  t: TranslationContent;
}

export default function FloatingActions({t}: FloatingActionsProps) {
  return (
    <div className="fixed bottom-4 end-4 sm:bottom-6 sm:end-6 z-50 flex flex-col gap-2.5">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.whatsappAria}
        title={t.floating.whatsappAria}
        className="w-12 h-12 rounded-full bg-[#141414] border border-[#D7E2EA]/40 text-[#D7E2EA] shadow-lg flex items-center justify-center hover:scale-105 hover:border-white hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
      </a>

      <a
        href={getTelegramUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floating.telegramAria}
        title={t.floating.telegramAria}
        className="w-12 h-12 rounded-full bg-[#141414] border border-[#D7E2EA]/40 text-[#D7E2EA] shadow-lg flex items-center justify-center hover:scale-105 hover:border-white hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Send className="w-5 h-5" aria-hidden="true" />
      </a>
    </div>
  );
}

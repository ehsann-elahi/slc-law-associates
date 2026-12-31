import { MessageCircle } from 'lucide-react';
import { firmInfo } from '../data/lawFirmData';

const WhatsAppFloat = () => {
  return (
    <a
      href={firmInfo.social.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SLC & Law Associates on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 group flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-[0_10px_28px_rgba(16,185,129,0.4)] border border-emerald-300/40 transition-all duration-300 hover:scale-105"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
      </span>
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
      <span className="hidden sm:inline text-[11px] font-extrabold uppercase tracking-wider pr-0.5">
        WhatsApp Lawyer
      </span>
    </a>
  );
};

export default WhatsAppFloat;

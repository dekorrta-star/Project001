import { MessageCircle, Info } from 'lucide-react';
import { PLACEHOLDERS } from '@/data/site';

export function WhatsAppButton() {
  return (
    <div className="group fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-1/2 right-full mr-3 w-56 translate-y-1/2 rounded-lg bg-charcoal-900 px-4 py-3 text-xs leading-relaxed text-cream opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
      >
        <span className="mb-1 flex items-center gap-1.5 font-medium text-gold-300">
          <Info className="h-3.5 w-3.5" aria-hidden="true" /> Demo placeholder
        </span>
        No real number is connected. In the finished site this button would
        open a WhatsApp chat with the restaurant.
      </div>
      <button
        onClick={() => window.open(PLACEHOLDERS.whatsappUrl, '_blank', 'noopener,noreferrer')}
        aria-label="WhatsApp chat — demo placeholder, no real number connected"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-olive-600 text-cream shadow-xl shadow-charcoal-900/30 transition-all duration-300 hover:scale-110 hover:bg-olive-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </button>
    </div>
  );
}

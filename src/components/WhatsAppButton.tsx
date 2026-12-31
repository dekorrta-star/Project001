import { useState } from 'react';
import { MessageCircle, X, Info } from 'lucide-react';

export function WhatsAppButton() {
  const [noticeOpen, setNoticeOpen] = useState(false);

  return (
    <div className="group fixed bottom-5 right-5 z-40 sm:bottom-6 sm:right-6">
      {/* Click notice */}
      {noticeOpen && (
        <div
          role="alert"
          className="absolute bottom-1/2 right-0 w-64 translate-y-1/2 rounded-lg bg-charcoal-900 px-4 py-3 text-xs leading-relaxed text-cream shadow-xl sm:right-full sm:mr-3 sm:w-56"
        >
          <div className="flex items-start justify-between gap-2">
            <span className="flex items-center gap-1.5 font-medium text-gold-300">
              <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> Demo placeholder
            </span>
            <button
              onClick={() => setNoticeOpen(false)}
              aria-label="Dismiss notice"
              className="rounded p-0.5 text-cream/60 transition-colors hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-1.5">
            No WhatsApp number is connected — this is a demonstration website.
            In the finished site, this button would open a chat with the
            restaurant.
          </p>
        </div>
      )}

      {/* Hover / focus tooltip (pointer devices) */}
      <div
        role="tooltip"
        className="pointer-events-none absolute bottom-1/2 right-full mr-3 hidden w-56 translate-y-1/2 rounded-lg bg-charcoal-900 px-4 py-3 text-xs leading-relaxed text-cream opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100 sm:block sm:group-focus-within:opacity-100"
        aria-hidden="true"
      >
        <span className="mb-1 flex items-center gap-1.5 font-medium text-gold-300">
          <Info className="h-3.5 w-3.5" aria-hidden="true" /> Demo placeholder
        </span>
        No real number is connected. In the finished site this button would
        open a WhatsApp chat with the restaurant.
      </div>

      <button
        onClick={() => setNoticeOpen((v) => !v)}
        aria-expanded={noticeOpen}
        aria-label="WhatsApp chat — demo placeholder, no number connected. Activates a demo notice."
        className="group flex h-14 w-14 items-center justify-center rounded-full bg-olive-600 text-cream shadow-xl shadow-charcoal-900/30 transition-all duration-300 hover:scale-110 hover:bg-olive-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olive-500"
      >
        <MessageCircle className="h-7 w-7" aria-hidden="true" />
      </button>
    </div>
  );
}

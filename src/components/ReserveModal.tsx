import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { X, CalendarCheck, Info } from 'lucide-react';
import { PLACEHOLDERS } from '@/data/site';

interface ReserveModalProps {
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ReserveModal({ open, onClose }: ReserveModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const titleId = useId();
  const noticeId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    setSubmitted(false);

    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previouslyFocused.current?.focus();
      previouslyFocused.current = null;
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-charcoal-900/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={noticeId}
        className="w-full max-w-lg rounded-2xl bg-cream p-8 shadow-2xl sm:p-10"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <CalendarCheck className="h-6 w-6 text-ember-600" aria-hidden="true" />
            <h2 id={titleId} className="font-display text-2xl text-charcoal-900">
              Reserve a table
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close reservation form"
            autoFocus
            className="rounded-full p-1.5 text-charcoal-400 transition-colors hover:bg-charcoal-100 hover:text-charcoal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-charcoal-800"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <p className="font-display text-xl text-charcoal-900">Demo complete</p>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-charcoal-500">
              This is a demonstration form — no reservation was created and
              nothing was sent.
            </p>
            <button onClick={onClose} className="btn-dark-outline mt-8">
              Close
            </button>
          </div>
        ) : (
          <>
            <div
              id={noticeId}
              className="mt-4 flex items-start gap-2 rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-3"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-charcoal-600">
                Demo mode: submitting does not send anything or book a table.
                You can also call {PLACEHOLDERS.phone} (placeholder number).
              </p>
            </div>
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="res-name" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                    Name
                  </label>
                  <input id="res-name" type="text" required placeholder="Your name" className="input-field" />
                </div>
                <div>
                  <label htmlFor="res-phone" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                    Phone
                  </label>
                  <input id="res-phone" type="tel" required placeholder={PLACEHOLDERS.phone} className="input-field" />
                </div>
                <div>
                  <label htmlFor="res-date" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                    Date
                  </label>
                  <input id="res-date" type="date" required className="input-field" />
                </div>
                <div>
                  <label htmlFor="res-time" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                    Time
                  </label>
                  <input id="res-time" type="time" required className="input-field" />
                </div>
              </div>
              <div>
                <label htmlFor="res-guests" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                  Guests
                </label>
                <select id="res-guests" className="input-field" defaultValue="2">
                  {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary w-full">
                Submit Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

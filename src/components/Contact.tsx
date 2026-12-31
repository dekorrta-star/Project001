import { useState, type FormEvent } from 'react';
import { MapPin, Phone, Mail, Clock, CalendarCheck, Send, CheckCircle2, Info } from 'lucide-react';
import { PLACEHOLDERS } from '@/data/site';
import { Reveal } from '@/components/Reveal';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-cream py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="text-center">
          <p className="eyebrow">Find Us — Fictional Details</p>
          <h2 className="mt-4 font-display text-4xl font-light text-charcoal-900 sm:text-5xl">
            Reserve your evening
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-500" aria-hidden="true" />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Details + demo map */}
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive-100">
                  <MapPin className="h-5 w-5 text-olive-700" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Address</h3>
                  {PLACEHOLDERS.address.map((line) => (
                    <p key={line} className="mt-0.5 text-sm text-charcoal-500">
                      {line}
                    </p>
                  ))}
                  <p className="mt-1 text-xs italic text-gold-600">Demo placeholder address</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive-100">
                  <Phone className="h-5 w-5 text-olive-700" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Phone</h3>
                  <p className="mt-0.5 text-sm text-charcoal-500">{PLACEHOLDERS.phone}</p>
                  <p className="mt-1 text-xs italic text-gold-600">Demo placeholder number</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive-100">
                  <Mail className="h-5 w-5 text-olive-700" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900">Email</h3>
                  <p className="mt-0.5 text-sm text-charcoal-500">{PLACEHOLDERS.email}</p>
                  <p className="mt-1 text-xs italic text-gold-600">Demo placeholder address</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive-100">
                  <Clock className="h-5 w-5 text-olive-700" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <h3 className="font-medium text-charcoal-900">Opening Hours</h3>
                  <ul className="mt-1.5 w-full max-w-xs space-y-1.5">
                    {PLACEHOLDERS.hours.map((h) => (
                      <li key={h.days} className="flex justify-between gap-4 text-sm">
                        <span className="text-charcoal-500">{h.days}</span>
                        <span className="text-right font-medium text-charcoal-700">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Illustrative demo map — no real location */}
            <div className="relative mt-8 overflow-hidden rounded-xl border border-charcoal-100 bg-olive-50 shadow-sm">
              <svg viewBox="0 0 400 200" className="block h-auto w-full" role="img" aria-label="Illustrative demo map — not a real location">
                <rect width="400" height="200" fill="#eef1e6" />
                <path d="M0 60 H400" stroke="#dfe4d2" strokeWidth="14" />
                <path d="M0 150 H400" stroke="#dfe4d2" strokeWidth="10" />
                <path d="M90 0 V200" stroke="#dfe4d2" strokeWidth="12" />
                <path d="M290 0 V200" stroke="#dfe4d2" strokeWidth="16" />
                <rect x="105" y="72" width="60" height="40" rx="4" fill="#e0e5d3" />
                <rect x="305" y="72" width="70" height="55" rx="4" fill="#e0e5d3" />
                <rect x="20" y="72" width="50" height="60" rx="4" fill="#dce2cc" />
                <circle cx="195" cy="105" r="11" fill="#d05a2a" />
                <path d="M195 99a6 6 0 0 1 6 6c0 4.5-6 11-6 11s-6-6.5-6-11a6 6 0 0 1 6-6z" fill="#faf7f0" />
              </svg>
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-charcoal-900/85 px-4 py-2.5">
                <Info className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <p className="text-xs text-cream/90">
                  Illustration only — this map is decorative and shows no real
                  location.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Demo form */}
          <Reveal delay={150} className="lg:col-span-3">
            <div className="rounded-2xl border border-charcoal-100 bg-white p-8 shadow-xl shadow-charcoal-900/5 sm:p-10">
              {submitted ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-14 w-14 text-olive-600" aria-hidden="true" />
                  <h3 className="mt-5 font-display text-2xl text-charcoal-900">
                    Demo complete
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal-500">
                    This is a demonstration form — nothing was sent and no
                    reservation was made. In the real site, a confirmation
                    would appear here after the table request was submitted.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-dark-outline mt-8"
                  >
                    Back to Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="flex items-center gap-3">
                    <CalendarCheck className="h-6 w-6 text-ember-600" aria-hidden="true" />
                    <h3 className="font-display text-2xl text-charcoal-900">
                      Request a reservation
                    </h3>
                  </div>
                  <div className="mt-3 flex items-start gap-2 rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-3">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    <p className="text-xs leading-relaxed text-charcoal-600">
                      Demo mode: submitting this form does not send anything or
                      create a booking. All details below are samples.
                    </p>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Name
                      </label>
                      <input id="name" name="name" type="text" required placeholder="Your name" className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Email
                      </label>
                      <input id="email" name="email" type="email" required placeholder="you@example.com" className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="date" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Date
                      </label>
                      <input id="date" name="date" type="date" required className="input-field" />
                    </div>
                    <div>
                      <label htmlFor="time" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Time
                      </label>
                      <input id="time" name="time" type="time" required className="input-field" />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="guests" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Guests
                      </label>
                      <select id="guests" name="guests" className="input-field" defaultValue="2">
                        {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === '1' ? 'guest' : 'guests'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-charcoal-700">
                        Special requests <span className="font-normal text-charcoal-400">(optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        placeholder="Allergies, occasions, seating preferences…"
                        className="input-field resize-none"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

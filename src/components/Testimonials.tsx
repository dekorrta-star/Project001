import { Star, Quote, Info } from 'lucide-react';
import { TESTIMONIALS } from '@/data/site';
import { Reveal } from '@/components/Reveal';

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex justify-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? 'fill-gold-500 text-gold-500' : 'fill-charcoal-200 text-charcoal-200'}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-charcoal-800 py-24 text-cream sm:py-32">
      <div
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-ember-600/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-olive-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-site relative">
        <Reveal className="text-center">
          <p className="eyebrow">Testimonials</p>
          <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
            Words from imaginary guests
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-500" aria-hidden="true" />
        </Reveal>

        <Reveal delay={120} className="mx-auto mt-6 max-w-lg">
          <div className="flex items-center justify-center gap-2 rounded-lg border border-gold-500/30 bg-gold-500/10 px-4 py-3 text-center">
            <Info className="h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-gold-300">
              These reviews are sample placeholders for demonstration only — no
              real customer feedback is shown.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 120}
              className="flex flex-col rounded-xl border border-cream/10 bg-charcoal-900/60 p-8 transition-colors duration-300 hover:border-gold-500/40"
            >
              <Quote className="h-8 w-8 text-gold-500/60" aria-hidden="true" />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-cream/80">“{t.quote}”</p>
              <div className="mt-6 border-t border-cream/10 pt-5">
                <Stars rating={t.rating} />
                <p className="mt-3 font-display text-lg text-cream">{t.name}</p>
                <p className="mt-1 text-xs text-cream/50">{t.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

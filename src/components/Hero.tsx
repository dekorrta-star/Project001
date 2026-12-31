import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onReserve: () => void;
  onViewMenu: () => void;
}

export function Hero({ onReserve, onViewMenu }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Welcome"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-charcoal-900"
    >
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="https://images.pexels.com/photos/2403392/pexels-photo-2403392.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          className="h-full w-full animate-slow-zoom object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-charcoal-900/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/40 to-charcoal-900/50" />
      </div>

      <div className="container-site relative z-10 py-28 text-center">
        <p className="eyebrow animate-fade-up" style={{ animationDelay: '150ms' }}>
          Wood-Fired Fine Dining — Demo Concept
        </p>
        <h1
          className="mx-auto mt-6 max-w-3xl animate-fade-up font-display text-5xl font-light leading-[1.1] text-cream sm:text-6xl md:text-7xl"
          style={{ animationDelay: '300ms' }}
        >
          Where the Olive Meets the <span className="italic text-gold-300">Ember</span>
        </h1>
        <p
          className="mx-auto mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-cream/80 sm:text-lg"
          style={{ animationDelay: '450ms' }}
        >
          Seasonal plates kissed by open flame, an elegant dining room, and a
          zero-proof drinks list worth lingering over. A fictional restaurant,
          imagined for this demonstration site.
        </p>
        <div
          className="mt-10 flex animate-fade-up flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: '600ms' }}
        >
          <button onClick={onReserve} className="btn-primary w-full sm:w-auto">
            Reserve a Table
          </button>
          <button onClick={onViewMenu} className="btn-outline w-full sm:w-auto">
            View Menu
          </button>
        </div>
      </div>

      <button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 rounded-full p-2 text-cream/70 transition-colors hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
        aria-label="Scroll to about section"
      >
        <ChevronDown className="h-8 w-8 animate-bounce" aria-hidden="true" />
      </button>
    </section>
  );
}

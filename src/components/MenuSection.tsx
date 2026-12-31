import { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { MENU, type MenuCategory } from '@/data/site';
import { Reveal } from '@/components/Reveal';

const CATEGORIES: MenuCategory[] = ['starters', 'mains', 'desserts', 'drinks'];

export function MenuSection({ onReserve }: { onReserve: () => void }) {
  const [active, setActive] = useState<MenuCategory>('starters');

  return (
    <section id="menu" className="bg-charcoal-900 py-24 text-cream sm:py-32">
      <div className="container-site">
        <Reveal className="text-center">
          <p className="eyebrow">Sample Menu</p>
          <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">
            Dishes from the <span className="italic text-gold-300">ember</span>
          </h2>
          <div className="mx-auto mt-6 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-px w-12 bg-gold-500/60" />
            <UtensilsCrossed className="h-5 w-5 text-gold-400" />
            <span className="h-px w-12 bg-gold-500/60" />
          </div>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-cream/70">
            This menu is entirely fictional and shown for demonstration. Prices
            and dishes are placeholders.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium uppercase tracking-widest transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 sm:px-7 ${
                  active === cat
                    ? 'bg-gold-500 text-charcoal-900'
                    : 'border border-cream/25 text-cream/80 hover:border-gold-400 hover:text-gold-300'
                }`}
              >
                {MENU[cat].label}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={active} className="mx-auto mt-12 max-w-3xl">
          <ul className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {MENU[active].items.map((item) => (
              <li key={item.name} className="group">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl text-cream transition-colors group-hover:text-gold-300">
                    {item.name}
                  </h3>
                  <span className="h-px flex-1 bg-cream/15" aria-hidden="true" />
                  <span className="font-display text-lg text-gold-400">{item.price}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-cream/65">{item.description}</p>
                {item.tags && (
                  <div className="mt-2 flex gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-olive-400/40 px-2.5 py-0.5 text-[11px] uppercase tracking-widest text-olive-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <Reveal className="mt-14 text-center">
          <button onClick={onReserve} className="btn-primary">
            Reserve a Table
          </button>
        </Reveal>
      </div>
    </section>
  );
}

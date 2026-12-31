import { Flame, Leaf, Clock } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const HIGHLIGHTS = [
  { icon: Flame, label: 'Wood-fired kitchen' },
  { icon: Leaf, label: 'Seasonal menu' },
  { icon: Clock, label: 'Evening service' },
] as const;

export function About() {
  return (
    <section id="about" className="overflow-hidden bg-cream py-24 sm:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/5779781/pexels-photo-5779781.jpeg?auto=compress&cs=tinysrgb&w=940"
              alt="Chef grilling with flames in the kitchen"
              className="aspect-[4/5] w-full rounded-lg object-cover shadow-2xl shadow-charcoal-900/20"
              loading="lazy"
            />
            <img
              src="https://images.pexels.com/photos/16548527/pexels-photo-16548527.jpeg?auto=compress&cs=tinysrgb&w=640"
              alt="Candlelit table setting with greenery"
              className="absolute -bottom-10 -right-4 hidden w-2/5 rounded-lg border-8 border-cream object-cover shadow-xl shadow-charcoal-900/30 sm:block lg:-right-10"
              loading="lazy"
            />
            <div
              className="absolute -left-6 -top-6 hidden h-24 w-24 rounded-full border border-gold-500/50 lg:block"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <p className="eyebrow">Our Story — Fictional Concept</p>
          <h2 className="mt-4 font-display text-4xl font-light leading-tight text-charcoal-900 sm:text-5xl">
            An imaginary table by the fire
          </h2>
          <div className="mt-6 h-px w-16 bg-gold-500" aria-hidden="true" />
          <p className="mt-6 leading-relaxed text-charcoal-600">
            Olive &amp; Ember is a demonstration restaurant created to show what
            a premium dining website can be. Picture a warm dining room built
            around a single open flame, where seasonal produce is charred,
            smoked, and roasted over olive wood embers.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal-600">
            The imagined kitchen favours slow fire over hurry: vegetables from
            unnamed imaginary farms, seafood handled the same day, and a drinks
            list built around premium mocktails and cold-pressed juices. Every
            detail on this page — the story, the menu, the reviews — is sample
            content, not a real business.
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-lg border border-charcoal-100 bg-white/70 px-4 py-3"
              >
                <Icon className="h-5 w-5 shrink-0 text-ember-600" aria-hidden="true" />
                <span className="text-sm font-medium text-charcoal-800">{label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

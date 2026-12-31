import { Users, Sprout, PartyPopper, GlassWater } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const FEATURES = [
  {
    icon: Users,
    title: 'Private Dining',
    description:
      'An imagined private room for celebrations, seating up to eighteen guests around a single long oak table.',
  },
  {
    icon: Sprout,
    title: 'Seasonal Produce',
    description:
      'In this fictional concept, the menu is rewritten four times a year around whatever the season offers.',
  },
  {
    icon: GlassWater,
    title: 'Premium Beverages',
    description:
      'A curated zero-proof list: signature mocktails, fresh-pressed juices, and house-made sodas.',
  },
  {
    icon: PartyPopper,
    title: 'Events & Gatherings',
    description:
      'Sample listing for chef-table dinners, seasonal festivals, and quiet weekday tastings.',
  },
] as const;

export function Features() {
  return (
    <section id="features" className="bg-cream py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="text-center">
          <p className="eyebrow">The Experience</p>
          <h2 className="mt-4 font-display text-4xl font-light text-charcoal-900 sm:text-5xl">
            What makes an evening here
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-500" aria-hidden="true" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              key={title}
              delay={i * 100}
              className="group rounded-xl border border-charcoal-100 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-400/50 hover:shadow-xl hover:shadow-charcoal-900/10"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive-100 transition-colors duration-300 group-hover:bg-ember-100">
                <Icon className="h-6 w-6 text-olive-700 transition-colors duration-300 group-hover:text-ember-600" aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl text-charcoal-900">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-500">{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

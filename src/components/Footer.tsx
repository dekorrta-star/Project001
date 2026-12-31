import { Flame, Instagram, Facebook, Twitter, ExternalLink } from 'lucide-react';
import { NAV_LINKS, PLACEHOLDERS } from '@/data/site';

export function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-charcoal-900 text-cream/70">
      <div className="container-site py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-600">
                <Flame className="h-5 w-5 text-cream" aria-hidden="true" />
              </span>
              <span className="font-display text-xl text-cream">
                Olive <span className="text-gold-400">&amp;</span> Ember
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">
              A fictional wood-fired fine-dining concept, built as a website
              demonstration. Not a real restaurant.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram (demo link)' },
                { icon: Facebook, label: 'Facebook (demo link)' },
                { icon: Twitter, label: 'Twitter (demo link)' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 transition-all duration-300 hover:border-gold-400 hover:bg-gold-400 hover:text-charcoal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-5 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => go(link.id)}
                    className="text-sm transition-colors hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="eyebrow">Visit — Demo Details</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PLACEHOLDERS.address.map((line) => (
                <li key={line}>{line}</li>
              ))}
              <li>{PLACEHOLDERS.phone}</li>
              <li>{PLACEHOLDERS.email}</li>
            </ul>
          </div>

          <div>
            <h3 className="eyebrow">Hours — Demo</h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {PLACEHOLDERS.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4">
                  <span>{h.days}</span>
                  <span className="text-cream/90">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} Olive &amp; Ember. Fictional demo website — all details are placeholders.</p>
          <p className="flex items-center gap-1.5">
            Photos by Pexels contributors
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}

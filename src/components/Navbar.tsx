import { useEffect, useState } from 'react';
import { Flame, Menu as MenuIcon, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

interface NavbarProps {
  onReserve: () => void;
}

export function Navbar({ onReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const go = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled && !mobileOpen
          ? 'bg-charcoal-900/95 shadow-lg shadow-charcoal-900/30 backdrop-blur-md'
          : 'bg-gradient-to-b from-charcoal-900/70 to-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="container-site flex h-20 items-center justify-between"
      >
        <button
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2.5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
          aria-label="Olive and Ember — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-600/90">
            <Flame className="h-5 w-5 text-cream" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-medium tracking-wide text-cream sm:text-xl">
            Olive <span className="text-gold-400">&amp;</span> Ember
          </span>
        </button>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                aria-current={active === link.id ? 'true' : undefined}
                className={`text-[13px] font-medium uppercase tracking-widest2 transition-colors duration-300 hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 ${
                  active === link.id ? 'text-gold-300' : 'text-cream/85'
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <button
            onClick={onReserve}
            className="rounded-full border border-gold-400/70 px-6 py-2.5 text-[13px] font-medium uppercase tracking-widest2 text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-charcoal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
          >
            Reserve
          </button>
        </div>

        <button
          className="rounded-md p-2 text-cream transition-colors hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-7 w-7" aria-hidden="true" /> : <MenuIcon className="h-7 w-7" aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 top-20 z-40 bg-charcoal-900 transition-all duration-500 lg:hidden ${
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="container-site flex flex-col gap-1 py-8">
          {NAV_LINKS.map((link, i) => (
            <li key={link.id}>
              <button
                onClick={() => go(link.id)}
                style={{ transitionDelay: mobileOpen ? `${i * 60}ms` : '0ms' }}
                className={`w-full border-b border-cream/10 py-4 text-left font-display text-3xl transition-all duration-500 hover:text-gold-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-400 ${
                  mobileOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${active === link.id ? 'text-gold-300' : 'text-cream'}`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="container-site">
          <button
            onClick={() => {
              setMobileOpen(false);
              onReserve();
            }}
            className="btn-primary w-full"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </header>
  );
}

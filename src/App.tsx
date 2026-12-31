import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { MenuSection } from '@/components/MenuSection';
import { Gallery } from '@/components/Gallery';
import { Features } from '@/components/Features';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ReserveModal } from '@/components/ReserveModal';

export default function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const openReserve = () => setReserveOpen(true);

  return (
    <div className="min-h-screen bg-cream">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-charcoal-900 focus:px-5 focus:py-2.5 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <Navbar onReserve={openReserve} />

      <main id="main">
        <Hero
          onReserve={openReserve}
          onViewMenu={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        />
        <About />
        <MenuSection onReserve={openReserve} />
        <Gallery />
        <Features />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
      <ReserveModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </div>
  );
}

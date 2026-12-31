import { GALLERY } from '@/data/site';
import { Reveal } from '@/components/Reveal';

export function Gallery() {
  return (
    <section id="gallery" className="bg-sand py-24 sm:py-32">
      <div className="container-site">
        <Reveal className="text-center">
          <p className="eyebrow">Gallery</p>
          <h2 className="mt-4 font-display text-4xl font-light text-charcoal-900 sm:text-5xl">
            Moments from the fire
          </h2>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-500" aria-hidden="true" />
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-charcoal-500">
            A selection of license-free photography used as placeholder imagery.
          </p>
        </Reveal>

        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 md:grid-cols-4">
          {GALLERY.map((img, i) => (
            <Reveal
              key={img.src}
              delay={(i % 4) * 80}
              className={`${img.span ?? ''} group relative overflow-hidden rounded-lg`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-charcoal-900/0 transition-colors duration-500 group-hover:bg-charcoal-900/25"
                aria-hidden="true"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

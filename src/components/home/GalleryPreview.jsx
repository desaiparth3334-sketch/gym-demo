import React, { useState } from 'react';
import { ArrowRight, Expand } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedSection from '../ui/AnimatedSection';
import Lightbox from '../ui/Lightbox';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';

export default function GalleryPreview() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const previewItems = siteConfig.gallery.slice(0, 5);

  return (
    <section className="section-padding border-t border-white/10 bg-charcoal">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Inside The Club"
          title="SPACE &"
          highlight="TRANSFORMATIONS"
          description="Step inside our training floor and see the environment where daily commitment translates into lasting physique change."
          action={
            <Button to="/gallery" variant="ghost" size="sm" icon={ArrowRight}>
              Open Full Gallery
            </Button>
          }
        />

        {/* Balanced 5-Photo Bento Facility Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {previewItems.map((item, idx) => (
            <AnimatedSection
              key={item.id}
              delay={idx * 0.07}
              className={idx === 0 ? 'h-full sm:col-span-2 lg:col-span-2 lg:row-span-2' : 'h-full'}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative block w-full overflow-hidden border border-white/10 bg-obsidian text-left ${
                  idx === 0 ? 'aspect-[4/3] lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="img-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-obsidian/70 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold uppercase tracking-wide text-white sm:text-2xl">
                    {item.title}
                  </h3>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>

        {/* Transformation Highlight Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {siteConfig.transformations.map((tr, idx) => (
            <AnimatedSection
              key={tr.id}
              delay={idx * 0.08}
              className="flex items-center gap-4 border border-white/10 bg-obsidian p-4 transition-colors hover:border-accent/50"
            >
              <div className="h-20 w-20 shrink-0 overflow-hidden border border-white/10">
                <img
                  src={tr.image}
                  alt={tr.member}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="font-display text-xl font-bold text-accent">{tr.metric}</span>
                <h4 className="truncate font-display text-lg font-bold uppercase tracking-wide text-white">
                  {tr.member}
                </h4>
                <p className="text-[11px] uppercase tracking-[0.14em] text-text-secondary">
                  {tr.duration} • {tr.program}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <Lightbox
        items={previewItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}

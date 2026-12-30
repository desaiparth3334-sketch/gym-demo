import React, { useMemo, useState } from 'react';
import { Expand, Info } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import Lightbox from '../components/ui/Lightbox';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';

export default function GalleryPage() {
  const { gallery, transformations, brand } = siteConfig;
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = useMemo(
    () => ['All', ...new Set(gallery.map((item) => item.category))],
    [gallery]
  );

  const filteredGallery = useMemo(() => {
    if (activeCategory === 'All') return gallery;
    return gallery.filter((item) => item.category === activeCategory);
  }, [gallery, activeCategory]);

  return (
    <PageTransition>
      <SEOHead
        title="Gallery & Transformations"
        description={`Browse gym interior photography, heavy iron equipment, training sessions, and member transformation highlights at ${brand.name}.`}
      />

      <PageHero
        eyebrow="Visual Tour"
        title="INSIDE"
        highlight={brand.name.split(/\s+/).slice(0, 2).join(' ')}
        description="Architectural matte-black spaces, competition-grade hardware, and the energy that defines every session on our floor."
        breadcrumb="Gallery"
        image="/images/hiit-ropes.jpg"
      />

      {/* Photo Gallery */}
      <section className="section-padding bg-obsidian">
        <div className="container-luxury">
          <div className="mb-10 flex flex-wrap items-center gap-2 border-b border-white/10 pb-6">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? 'bg-accent text-white'
                      : 'border border-white/15 bg-charcoal text-text-secondary hover:border-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <span className="ml-auto hidden text-xs uppercase tracking-[0.16em] text-text-secondary sm:inline tabular-nums">
              {filteredGallery.length} Photos • Click any image to expand
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, idx) => (
              <AnimatedSection key={item.id} delay={(idx % 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden border border-white/10 bg-charcoal text-left focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <img
                    src={item.image}
                    alt={item.alt || item.title}
                    loading="lazy"
                    className="img-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-white/25 bg-obsidian/80 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-accent">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {item.title}
                    </h3>
                    {item.caption && (
                      <p className="mt-1 line-clamp-1 text-xs text-white/75">{item.caption}</p>
                    )}
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Member Transformations Section */}
      <section className="section-padding border-t border-white/10 bg-charcoal">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Member Results"
            title="TRANSFORMATION"
            highlight="HIGHLIGHTS"
            description="Consistent programming paired with smart nutrition produces measurable, sustainable changes."
          />

          {brand.isDemo && (
            <div className="mt-8 flex items-start gap-3 border border-white/15 bg-obsidian p-4 text-xs text-text-secondary">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p>
                Demo transformation entries — replace with verified client member stories and photos (with consent) before launch.
              </p>
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {transformations.map((tr, idx) => (
              <AnimatedSection
                key={tr.id}
                delay={idx * 0.08}
                className="overflow-hidden border border-white/10 bg-obsidian"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={tr.image}
                    alt={tr.member}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 bg-accent px-3 py-1 font-display text-lg font-bold tracking-wider text-white">
                    {tr.metric}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
                    <span>{tr.duration}</span>
                    <span className="text-accent">{tr.program}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                    {tr.member}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{tr.summary}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        items={filteredGallery}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />

      <FinalCTA />
    </PageTransition>
  );
}

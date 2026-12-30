import React from 'react';
import { Quote, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedSection from '../ui/AnimatedSection';
import { siteConfig } from '../../config/siteConfig';

export default function TestimonialsSection() {
  return (
    <section className="section-padding bg-obsidian">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Member Stories"
          title="REAL DISCIPLINE."
          highlight="REAL RESULTS."
          description="Trusted by professionals, students, and competitive lifters who show up and put in the work every week."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.testimonials.map((item, idx) => (
            <AnimatedSection
              key={item.id}
              delay={idx * 0.1}
              className="flex h-full flex-col border border-white/10 bg-charcoal p-8 transition-colors duration-300 hover:border-white/25"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <Star key={starIdx} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-white/15" aria-hidden="true" />
              </div>

              <blockquote className="flex-1 text-sm leading-relaxed text-white/90 sm:text-base">
                “{item.quote}”
              </blockquote>

              <div className="mt-6 border-t border-white/10 pt-5">
                <span className="inline-block bg-accent/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                  {item.result}
                </span>
                <p className="mt-3 font-display text-xl font-bold uppercase tracking-wide text-white">
                  {item.name}
                  {siteConfig.brand.isDemo ? (
                    <span className="ml-2 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-text-secondary">
                      (Demo)
                    </span>
                  ) : null}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-text-secondary">
                  {item.role}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {siteConfig.brand.isDemo && (
          <p className="mt-8 text-center text-[11px] uppercase tracking-[0.16em] text-text-secondary">
            Sample demo testimonials — replace with verified member reviews in src/config/siteConfig.js
          </p>
        )}
      </div>
    </section>
  );
}

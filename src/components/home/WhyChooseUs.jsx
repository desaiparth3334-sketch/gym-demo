import React from 'react';
import { Clock, Dumbbell, Flame, ShieldCheck, Sparkles, Target } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import AnimatedSection from '../ui/AnimatedSection';
import { siteConfig } from '../../config/siteConfig';

const iconMap = {
  Dumbbell,
  ShieldCheck,
  Flame,
  Clock,
  Target,
  Sparkles,
};

export default function WhyChooseUs() {
  return (
    <section className="section-padding relative border-y border-white/10 bg-charcoal">
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-60" aria-hidden="true" />
      <div className="container-luxury relative z-10">
        <SectionHeading
          eyebrow="The Standard"
          title="WHY CHOOSE"
          highlight={siteConfig.brand.name.split(/\s+/).slice(0, 2).join(' ')}
          description="Every detail — from knurling density to air quality — is deliberately designed so nothing stands between you and your training."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 border-l border-t border-white/10 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyChooseUs.map((item, idx) => {
            const Icon = iconMap[item.icon] || Dumbbell;
            return (
              <AnimatedSection
                key={item.title}
                delay={idx * 0.06}
                className="group relative border-b border-r border-white/10 bg-obsidian/40 p-8 transition-colors duration-300 hover:bg-obsidian/90"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center border border-accent/40 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-white/15 tabular-nums transition-colors group-hover:text-accent/60">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

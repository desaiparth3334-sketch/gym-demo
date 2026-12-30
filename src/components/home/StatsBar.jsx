import React from 'react';
import StatCounter from '../ui/StatCounter';
import AnimatedSection from '../ui/AnimatedSection';
import { siteConfig } from '../../config/siteConfig';

export default function StatsBar() {
  return (
    <section id="stats" className="border-b border-white/10 bg-charcoal">
      <div className="container-luxury">
        <div className="grid grid-cols-2 divide-x divide-y divide-white/10 md:grid-cols-4 md:divide-y-0">
          {siteConfig.stats.map((stat, idx) => (
            <AnimatedSection
              key={stat.label}
              delay={idx * 0.08}
              y={16}
              className="flex flex-col items-center justify-center px-4 py-10 text-center sm:py-12"
            >
              <span className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <StatCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary">
                {stat.label}
              </span>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

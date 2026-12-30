import React from 'react';
import { ArrowRight, Compass, Eye, Flame } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedSection from '../components/ui/AnimatedSection';
import StatCounter from '../components/ui/StatCounter';
import Button from '../components/ui/Button';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';

export default function AboutPage() {
  const { about, brand } = siteConfig;

  return (
    <PageTransition>
      <SEOHead
        title="About Us"
        description={`Discover the mission, training philosophy, infrastructure, and coaching standards behind ${brand.name}.`}
      />

      <PageHero
        eyebrow="About The Club"
        title="MORE THAN"
        highlight="A GYM."
        description="Built for people who treat training as a non-negotiable standard — combining uncompromising hardware with precision coaching."
        breadcrumb="About Us"
        image="/images/facility-dumbbells.jpg"
      />

      {/* Introduction */}
      <section className="section-padding bg-obsidian">
        <div className="container-luxury grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <AnimatedSection className="lg:col-span-6">
            <span className="eyebrow mb-4">{about.introEyebrow}</span>
            <h2 className="display-lg">
              {about.introTitle}
              <br />
              <span className="text-accent">{about.introHighlight}</span>
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              {about.introCopy.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/membership" variant="primary" icon={ArrowRight}>
                Explore Memberships
              </Button>
              <Button to="/programs" variant="secondary">
                Our Programs
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.12} className="lg:col-span-6">
            <div className="relative border border-white/10 p-2">
              <div className="aspect-[4/3] overflow-hidden bg-charcoal">
                <img
                  src={about.introImage}
                  alt={`${brand.name} dumbbell and strength floor`}
                  className="img-cover"
                />
              </div>
              <div className="absolute -bottom-5 left-6 border border-accent bg-obsidian px-6 py-4 shadow-card">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-text-secondary">
                  Established
                </span>
                <span className="font-display text-3xl font-bold text-white tabular-nums">
                  {brand.foundedYear}
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-y border-white/10 bg-charcoal py-20">
        <div className="container-luxury grid grid-cols-1 gap-6 md:grid-cols-2">
          <AnimatedSection className="border border-white/10 bg-obsidian p-8 sm:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Mission
            </span>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
              Purpose-Driven Training
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              {about.mission}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="border border-white/10 bg-obsidian p-8 sm:p-10">
            <div className="mb-5 flex h-12 w-12 items-center justify-center border border-accent/40 bg-accent/10 text-accent">
              <Eye className="h-5 w-5" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
              Vision
            </span>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase text-white">
              Setting The Benchmark
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              {about.vision}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Fitness Philosophy */}
      <section className="section-padding bg-obsidian">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="THREE PILLARS OF"
            highlight="LASTING STRENGTH"
            description="No shortcuts, no hype — just disciplined execution of proven strength and conditioning principles."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {about.philosophy.map((pillar, idx) => (
              <AnimatedSection
                key={pillar.title}
                delay={idx * 0.08}
                className="relative border border-white/10 bg-charcoal p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <Flame className="h-5 w-5 text-accent" />
                  <span className="font-display text-4xl font-bold text-white/10 tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {pillar.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Facilities */}
      <section className="section-padding border-y border-white/10 bg-charcoal">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Infrastructure"
            title="WORLD-CLASS"
            highlight="FACILITIES"
            description={about.facilitiesSummary}
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {about.facilities.map((zone, idx) => (
              <AnimatedSection
                key={zone.title}
                delay={idx * 0.08}
                className="group overflow-hidden border border-white/10 bg-obsidian"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={zone.image}
                    alt={zone.title}
                    loading="lazy"
                    className="img-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent" />
                  <span className="absolute left-4 top-4 bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                    {zone.area}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
                    {zone.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {zone.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Achievement Statistics */}
      <section className="bg-obsidian py-20">
        <div className="container-luxury">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {about.achievements.map((stat, idx) => (
              <AnimatedSection
                key={stat.label}
                delay={idx * 0.08}
                className="border border-white/10 bg-charcoal p-6 text-center sm:p-8"
              >
                <span className="font-display text-4xl font-bold text-accent sm:text-5xl tabular-nums">
                  {stat.static ? (
                    `${stat.value}${stat.suffix}`
                  ) : (
                    <StatCounter value={stat.value} suffix={stat.suffix} />
                  )}
                </span>
                <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-text-secondary">
                  {stat.label}
                </p>
              </AnimatedSection>
            ))}
          </div>
          {brand.isDemo && (
            <p className="mt-6 text-center text-[11px] uppercase tracking-[0.16em] text-text-secondary">
              Sample demo statistics — replace with verified club metrics in src/config/siteConfig.js
            </p>
          )}
        </div>
      </section>

      <FinalCTA />
    </PageTransition>
  );
}

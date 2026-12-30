import React, { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import ProgramCard from '../components/ui/ProgramCard';
import AnimatedSection from '../components/ui/AnimatedSection';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';

export default function ProgramsPage() {
  const { programs, brand } = siteConfig;
  const { hash } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Ensure hash-linked programs are never hidden behind an active category filter
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace(/^#/, '');
      if (programs.some((p) => p.id === targetId)) {
        setSelectedCategory('All');
      }
    }
  }, [hash, programs]);

  const categories = useMemo(
    () => ['All', ...new Set(programs.map((p) => p.category))],
    [programs]
  );

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return programs;
    return programs.filter((p) => p.category === selectedCategory);
  }, [programs, selectedCategory]);

  return (
    <PageTransition>
      <SEOHead
        title="Programs & Services"
        description={`Explore all 9 training programs at ${brand.name}: Strength Training, Personal Training, HIIT, Weight Loss, Muscle Building, Cardio, Functional Turf, and Beginner Foundations.`}
      />

      <PageHero
        eyebrow="Programs & Services"
        title="DISCIPLINED"
        highlight="TRAINING SYSTEMS"
        description="Nine structured programs crafted for raw strength, fat loss, athletic conditioning, muscle hypertrophy, and confident beginner onboarding."
        breadcrumb="Programs"
        image="/images/strength-deadlift.jpg"
      />

      <section className="section-padding bg-obsidian">
        <div className="container-luxury">
          {/* Category Filter Bar */}
          <div className="mb-12 flex flex-col gap-4 border-b border-white/10 pb-6 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`whitespace-nowrap px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                      active
                        ? 'bg-accent text-white'
                        : 'border border-white/15 bg-charcoal text-text-secondary hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-text-secondary tabular-nums">
              Showing {filtered.length} of {programs.length}
            </span>
          </div>

          {/* Program Grid */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program, idx) => (
              <AnimatedSection
                key={program.id}
                delay={(idx % 3) * 0.08}
                className="h-full scroll-mt-28"
              >
                <div id={program.id} className="h-full scroll-mt-28">
                  <ProgramCard program={program} detailed />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </PageTransition>
  );
}

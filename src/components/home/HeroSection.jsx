import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';

export default function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-obsidian">
      {/* Background Cinematic Image with subtle slow zoom */}
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={hero.backgroundImage}
          alt={`${siteConfig.brand.name} matte-black strength training floor`}
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Disciplined dark scrims for crisp readability without muddy colors */}
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[#090909] via-[#090909]/80 to-[#090909]/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#090909] via-transparent to-[#090909]/65"
        aria-hidden="true"
      />

      {/* Subtle architectural left accent stripe */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 z-[2] hidden w-[3px] bg-gradient-to-b from-transparent via-accent/70 to-transparent lg:block"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="container-luxury relative z-10 flex flex-1 flex-col justify-center pb-12 pt-32 md:pt-36">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="eyebrow mb-6"
          >
            {hero.eyebrow}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="display-xl"
          >
            {hero.headline}
            <br />
            <span className="text-accent">{hero.headlineAccent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.35 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            {hero.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button
              to={hero.primaryCta.to}
              size="lg"
              variant="primary"
              icon={ArrowRight}
              className="w-full sm:w-auto"
            >
              {hero.primaryCta.label}
            </Button>
            <Button
              to={hero.secondaryCta.to}
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto"
            >
              {hero.secondaryCta.label}
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Highlights Bar & Scroll Indicator */}
      <div className="relative z-10 border-t border-white/10 bg-obsidian/70 backdrop-blur-sm">
        <div className="container-luxury flex flex-col items-start justify-between gap-4 py-5 pr-20 sm:flex-row sm:items-center sm:pr-44 2xl:pr-10">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            {hero.highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>

          <a
            href="#stats"
            aria-label="Scroll to gym statistics"
            className="hidden shrink-0 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-accent md:inline-flex"
          >
            Scroll
            <ChevronDown className="h-4 w-4 animate-bounce text-accent" />
          </a>
        </div>
      </div>
    </section>
  );
}

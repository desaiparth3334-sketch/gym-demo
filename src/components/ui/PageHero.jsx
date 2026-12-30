import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Consistent dark editorial page header for inner routes.
 */
export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  image = '/images/hero-gym.jpg',
  breadcrumb,
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-obsidian pb-16 pt-32 md:pb-24 md:pt-40">
      {/* Subtle Background Photo */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/70"
          aria-hidden="true"
        />
      </div>

      <div className="container-luxury relative z-10">
        {/* Breadcrumb */}
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-text-secondary">
            <Link to="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-accent" />
            <span className="text-white">{breadcrumb}</span>
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && <span className="eyebrow mb-4">{eyebrow}</span>}
          <h1 className="display-xl">
            {title}
            {highlight ? <span className="text-accent"> {highlight}</span> : null}
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

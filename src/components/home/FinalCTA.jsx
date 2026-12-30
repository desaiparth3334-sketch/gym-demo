import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import AnimatedSection from '../ui/AnimatedSection';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { siteConfig } from '../../config/siteConfig';

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-obsidian py-24 md:py-32">
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.finalCtaImage || '/images/hiit-ropes.jpg'}
          alt={`High-intensity training at ${siteConfig.brand.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-25"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/80"
          aria-hidden="true"
        />
      </div>

      <div className="container-luxury relative z-10 text-center">
        <AnimatedSection className="mx-auto max-w-3xl">
          <span className="eyebrow mb-5 justify-center">Start Today</span>
          <h2 className="display-xl">
            NO EXCUSES.
            <br />
            <span className="text-accent">ONLY PROGRESS.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Book a complimentary tour of {siteConfig.brand.name}, meet our coaching team, and claim a trial workout before choosing your membership.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button to="/membership" size="lg" variant="primary" icon={ArrowRight} className="w-full sm:w-auto">
              Join The Gym
            </Button>
            <Button
              href={buildWhatsAppUrl(`Hi ${siteConfig.brand.name}, I would like to book a free gym tour and trial session.`)}
              external
              size="lg"
              variant="secondary"
              icon={MessageCircle}
              iconPosition="left"
              className="w-full sm:w-auto"
            >
              Chat On WhatsApp
            </Button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

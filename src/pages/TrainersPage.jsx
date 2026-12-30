import React from 'react';
import { Award, Info, MessageCircle, ShieldCheck } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import TrainerCard from '../components/ui/TrainerCard';
import AnimatedSection from '../components/ui/AnimatedSection';
import Button from '../components/ui/Button';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function TrainersPage() {
  const { trainers, brand } = siteConfig;

  return (
    <PageTransition>
      <SEOHead
        title="Trainers & Coaches"
        description={`Meet the certified coaching staff at ${brand.name} specializing in powerlifting, HIIT, hypertrophy, fat loss, and functional mobility.`}
      />

      <PageHero
        eyebrow="Coaching Team"
        title="LED BY"
        highlight="PROFESSIONALS"
        description="Credentialed coaches who prioritize safe biomechanics, honest feedback, and measurable progress over loud theatrics."
        breadcrumb="Trainers"
        image="/images/hero-gym.jpg"
      />

      <section className="section-padding bg-obsidian">
        <div className="container-luxury">
          {brand.isDemo && (
            <div className="mb-10 flex items-start gap-3 border border-white/15 bg-charcoal p-4 text-xs text-text-secondary">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p>
                <span className="font-semibold uppercase tracking-[0.14em] text-white">
                  Editable Demo Profiles:{' '}
                </span>
                All trainer names, biographies, certifications, and portraits shown below are fictional demo placeholders. Replace them in{' '}
                <code className="text-accent">src/config/siteConfig.js</code> before client delivery.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {trainers.map((trainer, idx) => (
              <AnimatedSection key={trainer.id} delay={idx * 0.08} className="h-full">
                <TrainerCard trainer={trainer} />
              </AnimatedSection>
            ))}
          </div>

          {/* Coaching Standards Strip */}
          <AnimatedSection className="mt-20 grid grid-cols-1 gap-6 border border-white/10 bg-charcoal p-8 md:grid-cols-3 sm:p-10">
            <div className="flex items-start gap-4">
              <Award className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Internationally Certified
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Coaches hold active CSCS, ACE, NASM, ACSM, or nutrition credentials.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-6 w-6 shrink-0 text-accent" />
              <div>
                <h3 className="font-display text-xl font-bold uppercase text-white">
                  Technique & Safety First
                </h3>
                <p className="mt-1.5 text-sm text-text-secondary">
                  Every private coaching track begins with a joint mobility and movement assessment.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-3 md:items-end">
              <Button
                href={buildWhatsAppUrl(`Hi ${brand.name}, I would like to request a personal training consultation.`)}
                external
                variant="primary"
                size="sm"
                icon={MessageCircle}
                iconPosition="left"
              >
                Book Coach Consult
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <FinalCTA />
    </PageTransition>
  );
}

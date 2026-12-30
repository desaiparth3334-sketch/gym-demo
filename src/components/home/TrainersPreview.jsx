import React from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import TrainerCard from '../ui/TrainerCard';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';

export default function TrainersPreview() {
  const featuredTrainers = siteConfig.trainers.slice(0, 4);

  return (
    <section className="section-padding bg-obsidian">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Coaching Roster"
          title="ELITE"
          highlight="TRAINERS"
          description="Experienced strength, conditioning, and mobility specialists dedicated to refining your technique and accelerating results."
          action={
            <Button to="/trainers" variant="ghost" size="sm" icon={ArrowRight}>
              Meet Full Team
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTrainers.map((trainer, idx) => (
            <AnimatedSection key={trainer.id} delay={idx * 0.08} className="h-full">
              <TrainerCard trainer={trainer} compact />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

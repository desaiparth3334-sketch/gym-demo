import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import ProgramCard from '../ui/ProgramCard';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';

export default function ProgramsPreview() {
  const featured = siteConfig.programs.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="section-padding bg-obsidian">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Training Programs"
          title="ENGINEERED TO"
          highlight="PERFORM"
          description="From heavy compound barbell work to high-output conditioning turf, choose structured programs built around measurable progress."
          action={
            <Button to="/programs" variant="ghost" size="sm" icon={ArrowRight}>
              View All 9 Programs
            </Button>
          }
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((program, idx) => (
            <AnimatedSection key={program.id} delay={idx * 0.08} className="h-full">
              <Link to={`/programs#${program.id}`} className="block h-full">
                <ProgramCard program={program} />
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

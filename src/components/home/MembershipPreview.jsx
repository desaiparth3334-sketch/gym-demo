import React from 'react';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import PricingCard from '../ui/PricingCard';
import AnimatedSection from '../ui/AnimatedSection';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';

export default function MembershipPreview() {
  return (
    <section className="section-padding border-y border-white/10 bg-charcoal">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Memberships"
          title="SIMPLE, TRANSPARENT"
          highlight="PLANS"
          description="No hidden fees or surprise tiers. Choose the commitment that matches your training goal and finalize enrollment in person or via WhatsApp."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {siteConfig.membershipPlans.map((plan, idx) => (
            <AnimatedSection key={plan.id} delay={idx * 0.1} className="h-full">
              <PricingCard plan={plan} />
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.2} className="mt-10 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
          <p className="text-xs uppercase tracking-[0.16em] text-text-secondary">
            Demo pricing shown in INR • Editable inside siteConfig.js
          </p>
          <Button to="/membership" variant="ghost" size="sm" icon={ArrowRight}>
            Compare Plan Features
          </Button>
        </AnimatedSection>
      </div>
    </section>
  );
}

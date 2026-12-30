import React from 'react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import { siteConfig } from '../config/siteConfig';

export default function TermsPage() {
  const { brand, contact } = siteConfig;

  const sections = [
    {
      title: '1. Membership Terms',
      body: `All membership prices displayed on ${brand.name} (Monthly, Quarterly, and Yearly) are demo placeholder rates in INR. Live pricing, applicable taxes, freeze policies, and cancellation rules must be finalized at the club front desk during enrollment.`,
    },
    {
      title: '2. Health & Safety Responsibility',
      body: 'Members confirm they are physically fit to participate in exercise programs and are encouraged to consult a medical professional before beginning high-intensity or heavy resistance training. Proper attire, indoor training shoes, and equipment re-racking are mandatory.',
    },
    {
      title: '3. Personal Training & Assessments',
      body: 'Complimentary assessments and consultations included in specific tiers are scheduled by appointment based on coach availability. Missed sessions may require advance rescheduling notice.',
    },
    {
      title: '4. Modifications & Contact',
      body: `Operating hours, program schedules, and club policies may be updated with reasonable notice to members. For clarification, contact ${contact.email}.`,
    },
  ];

  return (
    <PageTransition>
      <SEOHead
        title="Terms & Conditions"
        description={`Terms and conditions placeholder for ${brand.name}. Replace with legal copy prior to live deployment.`}
      />
      <PageHero
        eyebrow="Legal"
        title="TERMS &"
        highlight="CONDITIONS"
        description="Placeholder club terms — replace with final legal and membership agreement language before launch."
        breadcrumb="Terms & Conditions"
      />
      <section className="section-padding bg-obsidian">
        <div className="container-luxury max-w-3xl space-y-10">
          {sections.map((section) => (
            <div key={section.title} className="border-b border-white/10 pb-8">
              <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}

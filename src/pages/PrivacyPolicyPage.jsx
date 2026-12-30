import React from 'react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import { siteConfig } from '../config/siteConfig';

export default function PrivacyPolicyPage() {
  const { brand, contact } = siteConfig;

  const sections = [
    {
      title: '1. Information We Collect',
      body: `When you submit an inquiry or contact ${brand.name} via phone, email, or WhatsApp, we may collect personal details such as your full name, phone number, email address, and preferred training program or membership plan.`,
    },
    {
      title: '2. How We Use Information',
      body: 'Collected information is used strictly to respond to membership inquiries, schedule complimentary gym tours or assessments, coordinate personal training consultations, and communicate essential club updates.',
    },
    {
      title: '3. Demo Template Notice',
      body: 'This website currently operates as a frontend demonstration template. Contact form submissions are validated locally in the browser and are not stored on any server or shared with third parties.',
    },
    {
      title: '4. Data Protection & Contact',
      body: `If you have questions regarding privacy practices once this site is deployed for a live facility, please contact ${contact.email} or call ${contact.phoneDisplay}.`,
    },
  ];

  return (
    <PageTransition>
      <SEOHead
        title="Privacy Policy"
        description={`Privacy policy placeholder for ${brand.name}. Replace with legal copy prior to live deployment.`}
      />
      <PageHero
        eyebrow="Legal"
        title="PRIVACY"
        highlight="POLICY"
        description="Placeholder policy document — customize with your organization's legal terms before publishing live."
        breadcrumb="Privacy Policy"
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

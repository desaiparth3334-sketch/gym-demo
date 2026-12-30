import React from 'react';
import { Check, Info, Minus } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';
import SEOHead from '../components/ui/SEOHead';
import PageHero from '../components/ui/PageHero';
import SectionHeading from '../components/ui/SectionHeading';
import PricingCard from '../components/ui/PricingCard';
import FAQAccordion from '../components/ui/FAQAccordion';
import AnimatedSection from '../components/ui/AnimatedSection';
import FinalCTA from '../components/home/FinalCTA';
import { siteConfig } from '../config/siteConfig';
import { formatINR } from '../utils/whatsapp';

export default function MembershipPage() {
  const { membershipPlans, planComparison, faqs, brand } = siteConfig;

  return (
    <PageTransition>
      <SEOHead
        title="Membership Plans"
        description={`View transparent Monthly, Quarterly, and Yearly gym membership plans in INR at ${brand.name}.`}
      />

      <PageHero
        eyebrow="Memberships"
        title="INVEST IN"
        highlight="YOUR STRENGTH"
        description="Straightforward plans tailored for flexible training, 12-week transformation blocks, or committed year-round progress."
        breadcrumb="Membership"
        image="/images/facility-dumbbells.jpg"
      />

      {/* Pricing Cards */}
      <section className="section-padding bg-obsidian">
        <div className="container-luxury">
          {brand.isDemo && (
            <div className="mb-10 flex items-start gap-3 border border-white/15 bg-charcoal p-4 text-xs text-text-secondary">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p>
                <span className="font-semibold uppercase tracking-[0.14em] text-white">
                  Editable Demo Pricing:{' '}
                </span>
                INR prices ({membershipPlans.map((p) => `${p.name.replace(/\s+Plan$/i, '')} ${formatINR(p.price)}`).join(', ')}) are editable placeholders inside{' '}
                <code className="text-accent">src/config/siteConfig.js</code>. Selecting &ldquo;Choose Plan&rdquo; routes to our inquiry form — no fake online checkout or payment processing is used.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
            {membershipPlans.map((plan, idx) => (
              <AnimatedSection key={plan.id} delay={idx * 0.08} className="h-full">
                <PricingCard plan={plan} showWhatsApp />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Comparison Matrix */}
      <section className="section-padding border-y border-white/10 bg-charcoal">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Side-By-Side"
            title="COMPARE"
            highlight="PLANS"
            description="Quickly see what is included in each tier before submitting your membership inquiry."
            align="center"
          />

          <AnimatedSection className="mt-12 overflow-x-auto border border-white/10 bg-obsidian">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-elevated">
                  <th className="px-6 py-5 font-display text-lg font-bold uppercase tracking-wider text-white">
                    Benefit / Access
                  </th>
                  <th className="px-6 py-5 text-center font-display text-lg font-bold uppercase tracking-wider text-white">
                    Monthly
                  </th>
                  <th className="px-6 py-5 text-center font-display text-lg font-bold uppercase tracking-wider text-white">
                    Quarterly
                  </th>
                  <th className="px-6 py-5 text-center font-display text-lg font-bold uppercase tracking-wider text-accent">
                    Yearly
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {planComparison.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-white/[0.02]">
                    <td className="px-6 py-4 text-white/90">{row.feature}</td>
                    {['monthly', 'quarterly', 'yearly'].map((tier) => (
                      <td key={tier} className="px-6 py-4 text-center">
                        {row[tier] ? (
                          <span className="inline-flex h-6 w-6 items-center justify-center bg-accent/15 text-accent">
                            <Check className="h-4 w-4" strokeWidth={2.5} />
                          </span>
                        ) : (
                          <span className="inline-flex h-6 w-6 items-center justify-center text-white/25">
                            <Minus className="h-4 w-4" />
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-obsidian">
        <div className="container-luxury max-w-4xl">
          <SectionHeading
            eyebrow="Questions"
            title="FREQUENTLY"
            highlight="ASKED"
            align="center"
          />
          <div className="mt-12">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <FinalCTA />
    </PageTransition>
  );
}

import React from 'react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import Button from './Button';
import { buildWhatsAppUrl, formatINR } from '../../utils/whatsapp';

/**
 * Architectural membership pricing card.
 * "Choose Plan" routes directly to /contact?plan=<id> with no fake payment flow.
 */
export default function PricingCard({ plan, showWhatsApp = false }) {
  const { id, name, duration, price, priceNote, description, features, featured, badge } = plan;

  const waMessage = `Hi, I am interested in the ${name} (${formatINR(price)} / ${duration}). Please share enrollment details and trial timings.`;

  return (
    <div
      className={`relative flex h-full flex-col border p-7 transition-all duration-300 sm:p-8 ${
        featured
          ? 'border-accent bg-elevated shadow-subtle-red lg:-translate-y-2'
          : 'border-white/10 bg-charcoal hover:border-white/25'
      }`}
    >
      {/* Top accent line */}
      <div
        className={`absolute inset-x-0 top-0 h-[2px] ${
          featured ? 'bg-accent' : 'bg-white/10'
        }`}
      />

      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-text-secondary">
            {duration}
          </span>
          <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-white">
            {name}
          </h3>
        </div>
        {badge && (
          <span
            className={`shrink-0 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] ${
              featured
                ? 'bg-accent text-white'
                : 'border border-white/15 text-text-secondary'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      <div className="border-y border-white/10 py-6">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-5xl font-bold tracking-tight text-white tabular-nums sm:text-6xl">
            {formatINR(price)}
          </span>
          <span className="text-xs uppercase tracking-[0.18em] text-text-secondary">
            / {duration}
          </span>
        </div>
        {priceNote && (
          <p className="mt-2 text-xs text-text-secondary">{priceNote}</p>
        )}
      </div>

      {description && (
        <p className="mt-6 text-sm leading-relaxed text-text-secondary">{description}</p>
      )}

      <ul className="my-7 flex-1 space-y-3.5">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm text-white/90">
            <span
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center ${
                featured ? 'bg-accent text-white' : 'border border-accent/60 text-accent'
              }`}
            >
              <Check className="h-3 w-3" strokeWidth={3} />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-3 pt-2">
        <Button
          to={`/contact?plan=${encodeURIComponent(id)}`}
          variant={featured ? 'primary' : 'secondary'}
          className="w-full"
          icon={ArrowRight}
        >
          Choose Plan
        </Button>

        {showWhatsApp && (
          <Button
            href={buildWhatsAppUrl(waMessage)}
            external
            variant="ghost"
            size="sm"
            className="w-full"
            icon={MessageCircle}
            iconPosition="left"
          >
            Inquire on WhatsApp
          </Button>
        )}
      </div>
    </div>
  );
}

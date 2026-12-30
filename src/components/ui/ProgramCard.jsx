import React from 'react';
import { ArrowRight, CheckCircle2, Users, MessageCircle } from 'lucide-react';
import Button from './Button';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Reusable program display card. Supports compact (Home preview) and detailed (Programs page) modes.
 */
export default function ProgramCard({ program, detailed = false }) {
  const { title, category, image, description, benefits = [], audience, intensity } = program;

  if (!detailed) {
    return (
      <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-charcoal transition-colors duration-300 hover:border-accent/60">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-obsidian">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="img-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />
          <span className="absolute left-4 top-4 border border-white/20 bg-obsidian/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            {category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white transition-colors group-hover:text-accent">
            {title}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">
            {description}
          </p>
          <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5 text-xs uppercase tracking-[0.18em]">
            <span className="text-text-secondary">{intensity}</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors group-hover:text-accent">
              Explore
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-charcoal transition-colors duration-300 hover:border-accent/60">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-obsidian">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="img-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/30" />
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <span className="border border-white/20 bg-obsidian/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            {category}
          </span>
          {intensity && (
            <span className="bg-accent/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
              {intensity}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="font-display text-3xl font-bold uppercase tracking-wide text-white">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">{description}</p>

        {benefits.length > 0 && (
          <div className="mt-5 border-t border-white/10 pt-5">
            <h4 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Key Benefits
            </h4>
            <ul className="space-y-2">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-text-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {audience && (
          <div className="mt-5 flex items-start gap-2.5 border border-white/10 bg-obsidian/60 p-3.5 text-xs text-text-secondary">
            <Users className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <span className="font-semibold uppercase tracking-[0.16em] text-white">
                Best For:{' '}
              </span>
              {audience}
            </div>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-3 pt-2">
          <Button
            to={`/contact?program=${encodeURIComponent(program.id)}`}
            variant="primary"
            size="sm"
            className="flex-1"
            icon={ArrowRight}
          >
            Join Program
          </Button>
          <Button
            href={buildWhatsAppUrl(
              `Hi, I'd like to know more about the ${title} program and batch timings.`
            )}
            external
            variant="ghost"
            size="sm"
            aria-label={`Inquire about ${title} on WhatsApp`}
            icon={MessageCircle}
            iconPosition="left"
          >
            WhatsApp
          </Button>
        </div>
      </div>
    </article>
  );
}

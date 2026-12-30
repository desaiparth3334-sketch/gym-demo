import React from 'react';
import { Award, Instagram, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Editorial trainer card with crisp portrait framing, specialization metadata, and inquiry CTA.
 */
export default function TrainerCard({ trainer, compact = false }) {
  const { name, role, experience, specialization, bio, image, certifications = [], instagram } = trainer;

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-charcoal transition-colors duration-300 hover:border-accent/60">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-obsidian">
        <img
          src={image}
          alt={`${name} — ${role}`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
          <span className="bg-accent px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-white">
            {experience}
          </span>
          {instagram && (
            <a
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} on Instagram`}
              className="flex h-8 w-8 items-center justify-center border border-white/25 bg-obsidian/80 text-white transition-colors hover:border-accent hover:bg-accent"
            >
              <Instagram className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          {role}
        </span>
        <h3 className="mt-1 font-display text-2xl font-bold uppercase tracking-wide text-white sm:text-3xl">
          {name}
        </h3>
        <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-white/80">
          {specialization}
        </p>

        {!compact && (
          <>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">{bio}</p>

            {certifications.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-4">
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="inline-flex items-center gap-1.5 border border-white/10 bg-obsidian px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-text-secondary"
                  >
                    <Award className="h-3 w-3 text-accent" />
                    {cert}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-auto pt-5">
              <a
                href={buildWhatsAppUrl(
                  `Hi, I would like to book a personal training consultation with ${name} (${role}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-transparent px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-accent hover:bg-accent"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Book Consultation
              </a>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

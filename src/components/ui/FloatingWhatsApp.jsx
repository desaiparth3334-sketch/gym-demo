import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { siteConfig } from '../../config/siteConfig';

/**
 * Subtle floating WhatsApp quick-inquiry button pinned bottom-right.
 */
export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hi ${siteConfig.brand.name}, I'm interested in joining. Can you share plan details and a trial pass?`
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center border border-emerald-400/40 bg-[#128C4A] text-white shadow-card transition-transform duration-300 hover:scale-105 hover:bg-[#16a34a] sm:bottom-5 sm:right-5 sm:h-11 sm:w-auto sm:gap-2 sm:px-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}

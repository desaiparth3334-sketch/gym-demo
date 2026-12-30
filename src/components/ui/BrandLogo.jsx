import React from 'react';
import { siteConfig } from '../../config/siteConfig';

/**
 * Brand logo supporting either a custom image (`siteConfig.brand.logoUrl`)
 * or the default geometric monogram + wordmark derived from `siteConfig.brand`.
 */
export default function BrandLogo({ className = '', showTagline = false, size = 'md' }) {
  const { name, shortMark, tagline, logoUrl } = siteConfig.brand;
  const words = name.trim().split(/\s+/);
  const lead = words.slice(0, 2).join(' ');
  const tail = words.slice(2).join(' ');

  const iconSize = size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-9 w-9';
  const imgHeight = size === 'sm' ? 'h-8' : size === 'lg' ? 'h-12' : 'h-9';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-xl sm:text-2xl';

  if (logoUrl) {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        <img src={logoUrl} alt={name} className={`${imgHeight} w-auto object-contain`} />
        {showTagline && tagline ? (
          <span className="sr-only">{tagline}</span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`${iconSize} relative flex shrink-0 items-center justify-center border border-accent bg-obsidian`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-5/6 w-5/6" fill="none">
          <path d="M8 9H12V27H8V9ZM24 9H28V27H24V9ZM12 15.5H24V20.5H12V15.5Z" fill="#FFFFFF" />
          <rect x="4" y="13" width="4" height="10" className="fill-accent" />
          <rect x="28" y="13" width="4" height="10" className="fill-accent" />
        </svg>
        <span className="sr-only">{shortMark}</span>
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-bold uppercase tracking-[0.08em] text-white ${titleSize}`}>
          {lead}
          {tail ? <span className="ml-1.5 text-accent">{tail}</span> : null}
        </span>
        {showTagline && tagline ? (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-text-secondary">
            {tagline}
          </span>
        ) : null}
      </div>
    </div>
  );
}

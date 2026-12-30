import React from 'react';
import AnimatedSection from './AnimatedSection';

/**
 * Consistent editorial heading block with eyebrow line, uppercase display title, and optional description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'left',
  action = null,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <AnimatedSection
      className={`${
        isCenter
          ? 'mx-auto max-w-3xl text-center'
          : 'flex flex-col justify-between gap-6 md:flex-row md:items-end'
      } ${className}`}
    >
      <div className={isCenter ? 'flex flex-col items-center' : 'max-w-2xl'}>
        {eyebrow && (
          <span className={`eyebrow mb-4 ${isCenter ? 'justify-center' : ''}`}>
            {eyebrow}
          </span>
        )}
        <h2 className="display-lg">
          {title}
          {highlight ? <span className="text-accent"> {highlight}</span> : null}
        </h2>
        {description && (
          <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </AnimatedSection>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary:
    'bg-accent text-white border border-accent hover:bg-accent-dark hover:border-accent-dark shadow-subtle-red',
  secondary:
    'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white hover:text-obsidian',
  ghost:
    'bg-transparent text-white border border-white/10 hover:border-accent hover:text-accent',
  dark:
    'bg-obsidian text-white border border-white/15 hover:border-accent hover:bg-charcoal',
};

const sizes = {
  sm: 'px-4 py-2.5 text-[11px] tracking-[0.18em]',
  md: 'px-6 py-3.5 text-xs tracking-[0.18em]',
  lg: 'px-8 py-4 text-xs tracking-[0.2em]',
};

/**
 * Unified button component supporting React Router Link, external anchor, and native button.
 */
export default function Button({
  children,
  to,
  href,
  external = false,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...props
}) {
  const baseClasses =
    'group inline-flex items-center justify-center gap-2.5 rounded-[2px] font-semibold uppercase transition-all duration-300 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap';

  const classes = `${baseClasses} ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {content}
    </button>
  );
}

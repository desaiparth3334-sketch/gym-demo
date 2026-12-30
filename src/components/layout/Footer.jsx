import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
  Twitter,
} from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export default function Footer() {
  const { brand, navigation, programs, contact, socials } = siteConfig;
  const currentYear = new Date().getFullYear();

  const socialItems = [
    { name: 'Instagram', href: socials.instagram, icon: Instagram },
    { name: 'YouTube', href: socials.youtube, icon: Youtube },
    { name: 'Facebook', href: socials.facebook, icon: Facebook },
    { name: 'X / Twitter', href: socials.twitter, icon: Twitter },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="border-t border-white/10 bg-[#060606] text-text-secondary">
      {/* Main Footer Grid */}
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label={`${brand.name} Home`}>
              <BrandLogo showTagline size="md" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
              {brand.footerDescription}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {socialItems.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 bg-charcoal text-white/80 transition-colors hover:border-accent hover:bg-accent hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-10 w-10 items-center justify-center border border-white/15 bg-charcoal text-white/80 transition-colors hover:border-emerald-500 hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {navigation.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <span className="h-[1px] w-2 bg-accent/60" aria-hidden="true" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              Training Programs
            </h3>
            <ul className="space-y-3 text-sm">
              {programs.slice(0, 6).map((program) => (
                <li key={program.id}>
                  <Link
                    to={`/programs#${program.id}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <span className="h-[1px] w-2 bg-accent/60" aria-hidden="true" />
                    {program.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-display text-lg font-bold uppercase tracking-[0.12em] text-white">
              Visit & Contact
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{contact.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${contact.phoneRaw}`} className="transition-colors hover:text-white">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <div className="space-y-1 text-xs">
                  {contact.hours.map((entry) => (
                    <p key={entry.days}>
                      <span className="font-medium text-white/90">{entry.days}:</span> {entry.time}
                    </p>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-obsidian">
        <div className="container-luxury flex flex-col items-center justify-between gap-4 pb-24 pt-6 text-xs sm:flex-row sm:py-6 sm:pr-44 2xl:pr-10">
          <p className="text-center text-text-secondary sm:text-left">
            © {currentYear} <span className="font-semibold text-white">{brand.name}</span>. All rights reserved.
            {brand.isDemo ? (
              <span className="ml-2 border border-white/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-text-secondary">
                Demo Template Data
              </span>
            ) : null}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

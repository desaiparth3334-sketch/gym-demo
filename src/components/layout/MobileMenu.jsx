import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, X } from 'lucide-react';
import BrandLogo from '../ui/BrandLogo';
import Button from '../ui/Button';
import { siteConfig } from '../../config/siteConfig';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Full-height slide-over mobile navigation drawer with body scroll lock and Escape handling.
 */
export default function MobileMenu({ isOpen, onClose, links }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-white/10 bg-obsidian"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-accent hover:bg-accent"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile links">
              <ul className="divide-y divide-white/5">
                {links.map((link, idx) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-4 font-display text-2xl font-bold uppercase tracking-wider transition-colors ${
                          isActive ? 'text-accent' : 'text-white hover:text-accent'
                        }`
                      }
                    >
                      <span>
                        <span className="mr-3 font-sans text-xs font-medium text-text-secondary tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        {link.label}
                      </span>
                      <ArrowRight className="h-4 w-4 opacity-50" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-white/10 bg-charcoal/80 p-6">
              <Button
                to="/membership"
                onClick={onClose}
                variant="primary"
                className="w-full"
                icon={ArrowRight}
              >
                Join The Gym
              </Button>
              <Button
                href={buildWhatsAppUrl()}
                external
                variant="ghost"
                className="w-full"
                icon={MessageCircle}
                iconPosition="left"
              >
                WhatsApp Inquiry
              </Button>
              <a
                href={`tel:${siteConfig.contact.phoneRaw}`}
                className="flex items-center justify-center gap-2 pt-2 text-xs font-medium tracking-wider text-text-secondary hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-accent" />
                {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

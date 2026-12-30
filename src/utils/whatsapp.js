import { siteConfig } from '../config/siteConfig';

/**
 * Builds a properly encoded WhatsApp click-to-chat URL using siteConfig.contact.whatsappNumber.
 */
export function buildWhatsAppUrl(message) {
  const number = (siteConfig.contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  const text = encodeURIComponent(
    message || `Hi ${siteConfig.brand.name}, I would like to inquire about gym memberships and programs.`
  );
  return `https://wa.me/${number}?text=${text}`;
}

/**
 * Formats an INR currency value cleanly (e.g., 1499 -> ₹1,499).
 */
export function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

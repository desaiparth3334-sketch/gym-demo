import { useEffect } from 'react';
import { siteConfig } from '../../config/siteConfig';

/**
 * Updates document title and meta description per route for clean SEO.
 */
export default function SEOHead({ title, description }) {
  useEffect(() => {
    const brandName = siteConfig.brand.name;
    document.title = title ? `${title} | ${brandName}` : `${brandName} | Build Your Strongest Self`;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content =
      description || siteConfig.seo.defaultDescription;
  }, [title, description]);

  return null;
}

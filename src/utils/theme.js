/**
 * Converts a 6-digit hex color string into space-separated RGB channels
 * suitable for Tailwind CSS opacity modifiers (`rgb(var(--color) / <alpha-value>)`).
 */
function hexToRgbChannels(hex) {
  if (!hex || typeof hex !== 'string') return null;
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length !== 6) return null;
  const num = parseInt(cleaned, 16);
  if (Number.isNaN(num)) return null;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `${r} ${g} ${b}`;
}

/**
 * Applies brand theme colors from siteConfig.theme to CSS custom properties.
 * Allows white-label clients to re-skin the entire site from one config file.
 */
export function applyThemeColors(theme = {}) {
  const root = document.documentElement;
  const mapping = {
    primaryBg: '--color-bg-primary',
    secondaryBg: '--color-bg-secondary',
    elevatedBg: '--color-bg-elevated',
    accent: '--color-accent',
    accentDark: '--color-accent-dark',
    textPrimary: '--color-text-primary',
    textSecondary: '--color-text-secondary',
  };

  Object.entries(mapping).forEach(([key, cssVar]) => {
    const channels = hexToRgbChannels(theme[key]);
    if (channels) {
      root.style.setProperty(cssVar, channels);
    }
  });
}

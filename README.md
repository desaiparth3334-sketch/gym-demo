# IRON HOUSE FITNESS — Premium Gym Website Template

A modern, multi-page luxury fitness website built with **React**, **Vite**, **Tailwind CSS**, **React Router**, **Lucide React**, and **Framer Motion**.

Designed as a customizable demo template so you can easily rebrand and deploy for real gym clients.

## Features Included

- **7 Complete Pages + Legal Routes**: Home, About Us, Programs & Services (all 9 programs with category filters), Trainers, Membership Plans (with comparison matrix & FAQ accordion), Gallery (with transformation showcase & keyboard-accessible Lightbox), Contact Us (validated inquiry form with demo state & WhatsApp handoff), Privacy Policy, and Terms & Conditions.
- **Single-File Customization**: Edit `src/config/siteConfig.js` to change gym name, logo, colors, phone, WhatsApp number, email, address, map embed URL, opening hours, INR membership prices, programs, trainers, testimonials, gallery images, and FAQs.
- **Dynamic Theme Variables**: Colors inside `siteConfig.theme` are automatically injected as CSS custom properties at startup (`src/utils/theme.js`).
- **Responsive Mobile-First Design**: Slide-over mobile menu, touch-friendly controls, fluid typography, and zero horizontal overflow.
- **No Fake Checkout or Fake Backend Claims**: Membership CTAs route directly to the inquiry form or WhatsApp; the contact form honestly indicates demo mode until connected to a live backend (e.g., Formspree, EmailJS, or custom API).

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

## Replacing Demo Data Before Client Delivery

1. Open `src/config/siteConfig.js`.
2. Update `brand` (set `isDemo: false`), `theme`, `contact`, `socials`, `membershipPlans`, `trainers`, `programs`, `testimonials`, `gallery`, and `transformations`.
3. Replace the `contact.mapEmbedUrl` with the client's Google Maps Share → Embed iframe `src` URL.
4. Update placeholder legal copy in `src/pages/PrivacyPolicyPage.jsx` and `src/pages/TermsPage.jsx`.
5. Connect `handleSubmit` in `src/pages/ContactPage.jsx` to your live backend or form endpoint.

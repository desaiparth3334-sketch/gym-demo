import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scrolls window to top on route changes, or waits for AnimatePresence route
 * transitions to mount the target element before scrolling cleanly to a #hash anchor.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    const targetId = hash.replace(/^#/, '');
    let cancelled = false;
    let attempts = 0;
    const maxAttempts = 30;
    let timerId;

    const scrollToTarget = () => {
      if (cancelled) return;
      const target = document.getElementById(targetId);
      if (target) {
        // Account for fixed header height and avoid smooth-scroll races during route exit/enter
        const headerOffset = 104;
        const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'auto' });
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        timerId = window.setTimeout(scrollToTarget, 60);
      }
    };

    // Wait briefly so AnimatePresence mode="wait" exits old route before measuring layout
    timerId = window.setTimeout(scrollToTarget, 120);

    return () => {
      cancelled = true;
      if (timerId) window.clearTimeout(timerId);
    };
  }, [pathname, hash]);

  return null;
}

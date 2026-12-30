import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable scroll-reveal wrapper using Framer Motion.
 * Guarantees sections become visible both when scrolled into view AND when
 * jumped past via hash anchors, End key, or rapid programmatic scrolling.
 */
export default function AnimatedSection({
  children,
  className = '',
  delay = 0,
  y = 20,
  once = true,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if currently intersecting viewport OR already scrolled past above it
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            if (once) observer.disconnect();
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);

    const onScrollOrResize = () => {
      if (checkPosition() && once) {
        observer.disconnect();
        window.removeEventListener('scroll', onScrollOrResize);
        window.removeEventListener('resize', onScrollOrResize);
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [once]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, delay: visible ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

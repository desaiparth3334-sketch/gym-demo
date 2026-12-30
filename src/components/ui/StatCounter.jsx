import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Smooth animated statistic counter that triggers once when scrolled into view.
 */
export default function StatCounter({ value, suffix = '', prefix = '', duration = 1500 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const numeric = Number(value);
    if (Number.isNaN(numeric)) {
      setDisplayValue(value);
      return;
    }

    let start = null;
    let rafId;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * numeric));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {typeof displayValue === 'number' ? displayValue.toLocaleString('en-IN') : displayValue}
      {suffix}
    </span>
  );
}

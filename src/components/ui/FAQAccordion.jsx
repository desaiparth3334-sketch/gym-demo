import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

/**
 * Accessible FAQ accordion with smooth height animation.
 */
export default function FAQAccordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="group">
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-accent"
            >
              <span className="font-display text-xl font-semibold uppercase tracking-wide text-white transition-colors group-hover:text-white sm:text-2xl">
                <span className="mr-3 text-sm font-sans font-semibold text-accent tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {item.question}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                  isOpen
                    ? 'border-accent bg-accent text-white'
                    : 'border-white/15 text-text-secondary group-hover:border-accent group-hover:text-white'
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-0 text-sm leading-relaxed text-text-secondary sm:pl-9 sm:text-base">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

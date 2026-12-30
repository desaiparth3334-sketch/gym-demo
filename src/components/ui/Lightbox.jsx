import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

/**
 * Full-screen gallery lightbox with keyboard support (Escape, ArrowLeft, ArrowRight)
 * and previous / next image navigation.
 */
export default function Lightbox({ items, currentIndex, onClose, onNavigate }) {
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          {/* Top Bar */}
          <div
            className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-medium uppercase tracking-[0.2em] text-text-secondary tabular-nums">
              {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              <span className="mx-3 text-white/20">|</span>
              <span className="text-accent">{current.category}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-obsidian/80 text-white transition-colors hover:border-accent hover:bg-accent"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Prev Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex - 1 + items.length) % items.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-obsidian/80 text-white transition-colors hover:border-accent hover:bg-accent sm:left-6 sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Main Image */}
          <motion.figure
            key={current.id}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="flex max-h-[82vh] max-w-5xl flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.image}
              alt={current.alt || current.title}
              className="max-h-[70vh] w-auto border border-white/10 object-contain shadow-card"
            />
            <figcaption className="mt-4 max-w-2xl text-center">
              <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                {current.title}
              </h3>
              {current.caption && (
                <p className="mt-1 text-sm text-text-secondary">{current.caption}</p>
              )}
            </figcaption>
          </motion.figure>

          {/* Next Button */}
          {items.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((currentIndex + 1) % items.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-obsidian/80 text-white transition-colors hover:border-accent hover:bg-accent sm:right-6 sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

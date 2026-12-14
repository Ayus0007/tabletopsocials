import { useEffect } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { GalleryPhoto } from '../../types';

interface GalleryLightboxProps {
  photo: GalleryPhoto | null;
  onClose: () => void;
}

export function GalleryLightbox({ photo, onClose }: GalleryLightboxProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-dark-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter-md md:p-gutter-lg"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-light-surface-container-lowest rounded-xl max-w-2xl w-full overflow-hidden shadow-xl border border-light-outline-variant"
          >
            <div className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant">
              <span
                id="lightbox-caption"
                className="font-headline text-title-md text-light-on-surface"
              >
                {photo.caption}
              </span>
              <button
                type="button"
                aria-label="Close image viewer"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <img
              src={photo.src}
              alt={photo.alt}
              className="w-full max-h-[70vh] object-contain bg-light-inverse-surface"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

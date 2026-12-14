import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ParallaxLayerProps {
  children: ReactNode;
  className?: string;
  /** Vertical travel distance in px across the element's scroll range (positive = moves up slower/faster) */
  offset?: number;
}

/**
 * Lightweight GPU-accelerated scroll parallax wrapper using Framer Motion useScroll/useTransform.
 * Automatically disables movement when the user prefers reduced motion.
 */
export function ParallaxLayer({
  children,
  className = '',
  offset = 24,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }} className="will-change-transform h-full">
        {children}
      </motion.div>
    </div>
  );
}

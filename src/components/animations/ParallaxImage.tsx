import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
  scale?: number;
  loading?: 'eager' | 'lazy';
}

/**
 * Scroll-linked parallax image using GSAP ScrollTrigger with automatic cleanup
 * and prefers-reduced-motion support.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  speed = 28,
  scale = 1.08,
  loading = 'lazy',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current || !imgRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { y: -speed, scale },
        {
          y: speed,
          scale: scale + 0.03,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [speed, scale]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        className="w-full h-full object-cover will-change-transform"
      />
    </div>
  );
}

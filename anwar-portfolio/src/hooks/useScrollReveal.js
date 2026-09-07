import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';

/**
 * Fades/slides in the elements matching `selector` inside the returned ref
 * as they scroll into view, with an optional stagger.
 */
export function useScrollReveal({
  selector = '.reveal',
  x = 0,
  y = 40,
  stagger = 0.12,
  start = 'top 82%',
} = {}) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const targets = container.querySelectorAll(selector);
    if (!targets.length) return undefined;

    if (prefersReducedMotion) {
      gsap.set(targets, { opacity: 1, x: 0, y: 0 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, x, y });

      gsap.to(targets, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger,
        scrollTrigger: {
          trigger: container,
          start,
          toggleActions: 'play none none reverse',
        },
      });
    }, container);

    return () => ctx.revert();
  }, [selector, x, y, stagger, start]);

  return containerRef;
}

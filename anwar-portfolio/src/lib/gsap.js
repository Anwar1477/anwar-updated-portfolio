import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register once for the whole app. Importing this module anywhere guarantees
// ScrollTrigger is available without each consumer re-registering it.
gsap.registerPlugin(ScrollTrigger);

/**
 * True when the visitor has asked the OS to minimise motion. We read it once at
 * module load — good enough for a static portfolio — and every animation module
 * checks it before doing anything expensive.
 */
export const prefersReducedMotion =
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { gsap, ScrollTrigger };

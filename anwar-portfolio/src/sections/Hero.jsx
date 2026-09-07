import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { personal, stats } from '../data/portfolio';
import { scrollToSection } from '../utils/scrollTo';
import HeroVisual from '../components/HeroVisual';
import TypedRoles from '../components/TypedRoles';
import ScrollIndicator from '../components/ScrollIndicator';
import SocialLinks from '../components/SocialLinks';
import ResumeButton from '../components/ResumeButton';

export default function Hero() {
  const sectionRef = useRef(null);
  const eyebrowRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const socialRef = useRef(null);
  const statsRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const revealTargets = [
      eyebrowRef.current,
      nameRef.current,
      titleRef.current,
      taglineRef.current,
      ctaRef.current,
      socialRef.current,
      statsRef.current,
      visualRef.current,
    ];

    if (prefersReducedMotion) {
      gsap.set(revealTargets, { opacity: 1, y: 0, scale: 1 });
      return undefined;
    }

    const textTargets = [
      eyebrowRef.current,
      nameRef.current,
      titleRef.current,
      taglineRef.current,
      ctaRef.current,
      socialRef.current,
      ...(statsRef.current ? statsRef.current.children : []),
    ];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        // Leave the DOM clean once we're done so nothing stays mid-transform.
        onComplete: () => {
          gsap.set(textTargets, { clearProps: 'opacity,transform' });
          gsap.set(visualRef.current, { clearProps: 'opacity,scale' });
        },
      });

      tl.fromTo(
        visualRef.current,
        { opacity: 0, scale: 0.9, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.8 },
        0,
      ).fromTo(
        textTargets,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 },
        0.15,
      );

      // Failsafe: if the ticker ever stalls (background tab, throttling), make
      // sure the hero is fully visible rather than stuck at opacity 0.
      gsap.delayedCall(2.2, () =>
        gsap.set(revealTargets, { opacity: 1, y: 0, scale: 1 }),
      );

      // Gentle parallax drift on the portrait as the hero scrolls away.
      gsap.to(visualRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="surface-veil-hero relative flex min-h-screen items-start overflow-hidden text-slate-800 dark:text-slate-100 lg:items-center"
    >
      {/* The animated molecular field is a global fixed layer behind everything
          (see MolecularBackground). Here we only add a faint grid + a soft
          vignette so the hero copy keeps plenty of contrast over it. */}
      <div className="pointer-events-none absolute inset-0 bg-grid-light bg-[size:34px_34px] opacity-50 dark:bg-grid-dark dark:opacity-40" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(255,255,255,0.55)_80%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,17,32,0.55)_80%)]" />

      <div className="section-container relative z-10 grid w-full grid-cols-1 items-center gap-14 py-28 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span
            ref={eyebrowRef}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/70 px-4 py-1.5 text-sm font-medium text-slate-600 shadow-sm backdrop-blur dark:border-slate-700/70 dark:bg-white/5 dark:text-slate-300"
          >
            {personal.eyebrow}
          </span>

          <h1
            ref={nameRef}
            className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </h1>

          <p ref={titleRef} className="mt-3 font-display text-xl font-semibold sm:text-2xl">
            <TypedRoles />
          </p>

          <p
            ref={taglineRef}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {personal.tagline}
          </p>

          <div ref={ctaRef} className="mt-9 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="btn-primary w-full whitespace-nowrap sm:w-auto"
            >
              View Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="btn-secondary w-full whitespace-nowrap sm:w-auto"
            >
              Contact Me
            </button>
            <ResumeButton
              className="btn-secondary w-full whitespace-nowrap sm:w-auto"
              label="Resume"
            />
          </div>

          <div ref={socialRef} className="mt-8">
            <SocialLinks />
          </div>

          <dl
            ref={statsRef}
            className="mt-10 grid w-full max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200 pt-8 dark:border-slate-800 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <dt className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-slate-500 dark:text-slate-400">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div ref={visualRef} className="order-first lg:order-last">
          <HeroVisual />
        </div>
      </div>

      <ScrollIndicator target="about" />
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { personal } from '../data/portfolio';
import { scrollToSection } from '../utils/scrollTo';
import HeroVisual from '../components/HeroVisual';
import ScrollIndicator from '../components/ScrollIndicator';
import SocialLinks from '../components/SocialLinks';
import ResumeButton from '../components/ResumeButton';

export default function Hero() {
  const eyebrowRef = useRef(null);
  const nameRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const socialRef = useRef(null);
  const visualRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(eyebrowRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 })
        .fromTo(nameRef.current, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.35')
        .fromTo(titleRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo(taglineRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
        .fromTo(ctaRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
        .fromTo(socialRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.3')
        .fromTo(visualRef.current, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.9 }, '-=0.9');
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-white dark:bg-surface-dark bg-grid-light dark:bg-grid-dark bg-[size:32px_32px]"
    >
      <div className="section-container grid w-full grid-cols-1 items-center gap-16 py-32 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span ref={eyebrowRef} className="section-kicker mb-4">
            {personal.eyebrow}
          </span>

          <h1
            ref={nameRef}
            className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
          >
            {personal.name}
          </h1>

          <p ref={titleRef} className="text-gradient mt-3 text-xl font-semibold sm:text-2xl">
            {personal.role}
          </p>

          <p
            ref={taglineRef}
            className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400 sm:text-lg"
          >
            {personal.tagline}
          </p>

          <div ref={ctaRef} className="mt-10 flex w-full flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="btn-primary w-full whitespace-nowrap sm:w-auto sm:flex-1"
            >
              View Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="btn-secondary w-full whitespace-nowrap sm:w-auto sm:flex-1"
            >
              Contact Me
            </button>
            <ResumeButton
              className="btn-secondary w-full whitespace-nowrap sm:w-auto sm:flex-1"
              label="Resume"
            />
          </div>

          <div ref={socialRef} className="mt-10">
            <SocialLinks />
          </div>
        </div>

        <div ref={visualRef} className="order-first lg:order-last">
          <HeroVisual />
        </div>
      </div>

      <ScrollIndicator target="about" />
    </section>
  );
}

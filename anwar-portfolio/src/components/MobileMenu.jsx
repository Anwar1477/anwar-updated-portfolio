import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { navLinks } from '../data/portfolio';
import { scrollToSection } from '../utils/scrollTo';
import ThemeToggle from './ThemeToggle';
import SocialLinks from './SocialLinks';
import ResumeButton from './ResumeButton';

export default function MobileMenu({ isOpen, onClose }) {
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const linkRefs = useRef([]);

  useEffect(() => {
    if (!overlayRef.current || !panelRef.current) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.set(overlayRef.current, { display: 'flex' });
        gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, ease: 'power2.out' });
        gsap.fromTo(
          panelRef.current,
          { x: '100%' },
          { x: '0%', duration: 0.45, ease: 'power3.out' },
        );
        gsap.fromTo(
          linkRefs.current,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.06, delay: 0.15, ease: 'power2.out' },
        );
      } else {
        gsap.to(panelRef.current, { x: '100%', duration: 0.35, ease: 'power2.in' });
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            gsap.set(overlayRef.current, { display: 'none' });
          },
        });
      }
    });

    return () => ctx.revert();
  }, [isOpen]);

  const handleNavigate = (id) => {
    onClose();
    setTimeout(() => scrollToSection(id), 300);
  };

  return (
    <div
      id="mobile-menu"
      ref={overlayRef}
      style={{ display: 'none', opacity: 0 }}
      className="fixed inset-0 z-40 flex justify-end bg-slate-900/40 backdrop-blur-sm lg:hidden"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        onClick={(event) => event.stopPropagation()}
        className="flex h-full w-4/5 max-w-sm flex-col justify-between bg-white dark:bg-surface-dark-alt px-8 py-24 shadow-2xl"
      >
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <li key={link.id} ref={(el) => (linkRefs.current[index] = el)}>
                <button
                  type="button"
                  onClick={() => handleNavigate(link.id)}
                  className="text-2xl font-semibold text-slate-700 dark:text-slate-200 hover:text-accent-600 dark:hover:text-accent-400 transition-colors duration-300"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-6">
          <ResumeButton className="btn-primary w-full justify-center" label="Download CV" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Theme</span>
            <ThemeToggle />
          </div>
          <SocialLinks />
        </div>
      </div>
    </div>
  );
}

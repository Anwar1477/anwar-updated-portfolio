import { useEffect, useLayoutEffect, useRef } from 'react';
import {
  FiHome,
  FiUser,
  FiBriefcase,
  FiLayers,
  FiCode,
  FiAward,
  FiMail,
} from 'react-icons/fi';
import { LuGraduationCap } from 'react-icons/lu';
import { navLinks } from '../data/portfolio';
import { scrollToSection } from '../utils/scrollTo';
import { gsap, prefersReducedMotion } from '../lib/gsap';

const ICONS = {
  hero: FiHome,
  about: FiUser,
  experience: FiBriefcase,
  projects: FiLayers,
  education: LuGraduationCap,
  skills: FiCode,
  certifications: FiAward,
  contact: FiMail,
};

// Compact labels so the active pill's caption fits inside one item's width
// even on a 360px phone. The full label stays as the accessible name.
const SHORT_LABELS = {
  experience: 'Exp',
  education: 'Edu',
  certifications: 'Certs',
};

/**
 * Mobile / tablet primary navigation. Replaces the old hamburger + slide-out
 * menu with a fixed icon bar along the bottom edge (thumb-reachable). The
 * active section is tracked by a pill that slides between items, plus an icon
 * "pop" — both driven by GSAP. Labels are absolutely positioned so they never
 * change the width of an item (only the active one is shown).
 */
export default function BottomNav({ activeId }) {
  const pillRef = useRef(null);
  const itemRefs = useRef({});
  const iconRefs = useRef({});
  const didMount = useRef(false);

  const items = navLinks.filter((link) => ICONS[link.id]);

  const movePill = (animate) => {
    const pill = pillRef.current;
    const target = itemRefs.current[activeId];
    if (!pill || !target) return;

    const center = target.offsetLeft + target.offsetWidth / 2;
    const x = center - pill.offsetWidth / 2;

    if (animate && !prefersReducedMotion) {
      gsap.to(pill, { x, duration: 0.5, ease: 'elastic.out(1, 0.75)' });
    } else {
      gsap.set(pill, { x });
    }
  };

  useLayoutEffect(() => {
    movePill(didMount.current);

    const icon = iconRefs.current[activeId];
    if (didMount.current && icon && !prefersReducedMotion) {
      gsap.fromTo(
        icon,
        { scale: 0.55 },
        { scale: 1, duration: 0.45, ease: 'back.out(2.5)' },
      );
    }

    didMount.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  useEffect(() => {
    const onResize = () => movePill(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
      <div className="mx-auto max-w-md px-3 pb-[max(0.55rem,env(safe-area-inset-bottom))] pt-2">
        <ul className="relative flex items-stretch justify-between rounded-2xl border border-slate-200/80 bg-white/90 px-1.5 py-1 shadow-lg shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700/70 dark:bg-surface-dark-alt/90 dark:shadow-black/40">
          {/* Sliding active pill (sits behind the icon of the active item) */}
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-1.5 h-9 w-9 rounded-xl bg-accent-500/12 ring-1 ring-inset ring-accent-500/30 dark:bg-accent-400/15"
          />

          {items.map((link) => {
            const Icon = ICONS[link.id];
            const isActive = activeId === link.id;

            return (
              <li key={link.id} className="flex flex-1 justify-center">
                <button
                  type="button"
                  ref={(el) => (itemRefs.current[link.id] = el)}
                  onClick={() => scrollToSection(link.id)}
                  aria-label={link.label}
                  aria-current={isActive ? 'page' : undefined}
                  className="relative flex h-14 w-full flex-col items-center pt-2"
                >
                  <span
                    ref={(el) => (iconRefs.current[link.id] = el)}
                    className={`grid h-6 w-6 place-items-center transition-colors duration-300 ${
                      isActive
                        ? 'text-accent-600 dark:text-accent-300'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    <Icon className="h-[19px] w-[19px]" />
                  </span>
                  <span
                    className={`pointer-events-none absolute inset-x-0 bottom-1.5 whitespace-nowrap text-center text-[10px] font-semibold leading-none text-accent-600 transition-opacity duration-300 dark:text-accent-300 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {SHORT_LABELS[link.id] ?? link.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

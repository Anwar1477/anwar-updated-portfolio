import { useEffect, useState } from 'react';
import { navLinks, personal } from '../data/portfolio';
import { scrollToSection } from '../utils/scrollTo';
import { useActiveSection } from '../hooks/useActiveSection';
import ThemeToggle from './ThemeToggle';
import ResumeButton from './ResumeButton';
import BottomNav from './BottomNav';

const SECTION_IDS = navLinks.map((link) => link.id);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md shadow-sm dark:shadow-none border-b border-slate-200 dark:border-slate-800'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav className="section-container flex h-[72px] items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
          >
            Anwar<span className="text-accent-600 dark:text-accent-400">.</span>
          </button>

          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? 'text-accent-600 dark:text-accent-400'
                        : 'text-slate-600 dark:text-slate-300 hover:text-accent-600 dark:hover:text-accent-400'
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-accent-500 transition-all duration-300 ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <ThemeToggle />
            <ResumeButton className="btn-secondary py-2.5 px-5 text-sm" label="Resume" />
            <a href={`mailto:${personal.email}`} className="btn-primary py-2.5 px-5 text-sm">
              Let's Talk
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <BottomNav activeId={activeId} />
    </>
  );
}

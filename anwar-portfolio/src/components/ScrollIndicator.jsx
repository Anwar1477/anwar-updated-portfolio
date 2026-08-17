import { scrollToSection } from '../utils/scrollTo';

export default function ScrollIndicator({ target = 'about' }) {
  return (
    <button
      type="button"
      onClick={() => scrollToSection(target)}
      aria-label="Scroll to next section"
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 dark:text-slate-500 hover:text-accent-500 dark:hover:text-accent-400 transition-colors duration-300"
    >
      <span className="text-[10px] uppercase tracking-widest">Scroll</span>
      <span className="flex h-9 w-6 items-start justify-center rounded-full border-2 border-current p-1">
        <span className="h-2 w-1 animate-bounce-slow rounded-full bg-current" />
      </span>
    </button>
  );
}

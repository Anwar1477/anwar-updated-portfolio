export default function Hamburger({ isOpen, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
      className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg lg:hidden"
    >
      <span
        className={`block h-0.5 w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-transform duration-300 ${
          isOpen ? 'translate-y-2 rotate-45' : ''
        }`}
      />
      <span
        className={`block h-0.5 w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-opacity duration-300 ${
          isOpen ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <span
        className={`block h-0.5 w-6 rounded-full bg-slate-800 dark:bg-slate-100 transition-transform duration-300 ${
          isOpen ? '-translate-y-2 -rotate-45' : ''
        }`}
      />
    </button>
  );
}

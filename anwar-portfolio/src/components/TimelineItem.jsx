export default function TimelineItem({ isLast = false, icon: Icon, children }) {
  if (Icon) {
    return (
      <div className="reveal relative pl-14 sm:pl-16">
        {!isLast && (
          <span className="absolute left-[19px] sm:left-[23px] top-10 sm:top-12 bottom-[-2.5rem] w-px bg-slate-200 dark:bg-slate-800" />
        )}
        <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-accent-500 bg-accent-50 text-accent-600 dark:bg-accent-500/10 dark:text-accent-400 sm:h-12 sm:w-12">
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
        </span>
        {children}
      </div>
    );
  }

  return (
    <div className="reveal relative pl-10 sm:pl-12">
      {!isLast && (
        <span className="absolute left-[7px] sm:left-[9px] top-6 bottom-[-2.5rem] w-px bg-slate-200 dark:bg-slate-800" />
      )}
      <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-500 bg-white dark:bg-surface-dark sm:h-5 sm:w-5">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
      </span>
      {children}
    </div>
  );
}

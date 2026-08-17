import { personal } from '../data/portfolio';
import SocialLinks from '../components/SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-surface-dark-alt py-10">
      <div className="section-container flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          &copy; {year} {personal.name}. All rights reserved.
        </p>
        <SocialLinks iconClassName="h-4 w-4" />
      </div>
    </footer>
  );
}

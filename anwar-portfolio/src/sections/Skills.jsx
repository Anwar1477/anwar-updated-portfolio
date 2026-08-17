import { FiCode, FiServer, FiTool, FiCpu } from 'react-icons/fi';
import { FaWordpress } from 'react-icons/fa';
import { skills } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';

const categoryIcons = {
  'Front-End': FiCode,
  'Back-End / Languages': FiServer,
  WordPress: FaWordpress,
  Tools: FiTool,
  'AI-Assisted Development': FiCpu,
};

export default function Skills() {
  const containerRef = useScrollReveal({ selector: '.reveal', stagger: 0.1 });

  return (
    <section id="skills" className="bg-white dark:bg-surface-dark py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading kicker="Skills" title="What I work with" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => {
            const Icon = categoryIcons[group.category] ?? FiCode;

            return (
              <div
                key={group.category}
                className={`reveal card card-hover p-6 ${group.wide ? 'sm:col-span-2 lg:col-span-2' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-800 dark:text-slate-200">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-sm text-slate-700 dark:text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

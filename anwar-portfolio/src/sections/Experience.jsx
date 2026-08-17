import { experience } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';
import TimelineItem from '../components/TimelineItem';

export default function Experience() {
  const containerRef = useScrollReveal({ selector: '.reveal' });

  return (
    <section id="experience" className="bg-slate-50 dark:bg-surface-dark-alt py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading kicker="Experience" title="Where I've worked" />

        <div className="flex flex-col gap-10">
          {experience.map((job, index) => (
            <TimelineItem key={job.company} isLast={index === experience.length - 1}>
              <div className="card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h3>
                    <p className="text-sm font-medium text-accent-600 dark:text-accent-400">{job.company}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      job.current
                        ? 'bg-accent-500/10 text-accent-600 dark:text-accent-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 flex flex-col gap-3">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent-500" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TimelineItem>
          ))}
        </div>
      </div>
    </section>
  );
}

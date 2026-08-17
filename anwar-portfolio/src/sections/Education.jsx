import { LuGraduationCap } from 'react-icons/lu';
import { education } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';
import TimelineItem from '../components/TimelineItem';

export default function Education() {
  const containerRef = useScrollReveal({ selector: '.reveal' });

  return (
    <section id="education" className="bg-slate-50 dark:bg-surface-dark-alt py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading kicker="Education" title="Academic background" />

        <div className="flex flex-col gap-10">
          {education.map((item, index) => (
            <TimelineItem
              key={item.school}
              isLast={index === education.length - 1}
              icon={LuGraduationCap}
            >
              <div className="card p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.degree}</h3>
                    <p className="text-sm font-medium text-accent-600 dark:text-accent-400">{item.school}</p>
                  </div>
                  <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {item.period}
                  </span>
                </div>

                {item.detail && (
                  <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">{item.detail}</p>
                )}
                {item.thesis && (
                  <p className="mt-2 text-sm italic leading-relaxed text-slate-500 dark:text-slate-500">
                    {item.thesis}
                  </p>
                )}
              </div>
            </TimelineItem>
          ))}
        </div>
      </div>
    </section>
  );
}

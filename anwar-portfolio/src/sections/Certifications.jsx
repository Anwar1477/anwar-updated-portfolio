import { FiAward } from 'react-icons/fi';
import { certifications } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeading from '../components/SectionHeading';

export default function Certifications() {
  const containerRef = useScrollReveal({ selector: '.reveal' });

  return (
    <section id="certifications" className="bg-slate-50 dark:bg-surface-dark-alt py-24 sm:py-32">
      <div ref={containerRef} className="section-container">
        <SectionHeading kicker="Certifications" title="Courses & certificates" />

        <div className="flex flex-wrap gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="reveal card card-hover flex items-center gap-3 px-5 py-4"
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400">
                <FiAward className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{cert.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

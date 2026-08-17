import { FiUser } from 'react-icons/fi';
import { about } from '../data/portfolio';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useAssetImage } from '../hooks/useAssetImage';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  const aboutImage = useAssetImage('about');
  const imageRef = useScrollReveal({ selector: '.reveal-about-image', x: -40, y: 0 });
  const textRef = useScrollReveal({ selector: '.reveal-about-text', y: 30 });

  return (
    <section id="about" className="bg-white dark:bg-surface-dark py-24 sm:py-32">
      <div className="section-container">
        <SectionHeading kicker="About Me" title="Getting to know me" />

        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div ref={imageRef} className="order-first">
            <div className="reveal-about-image relative mx-auto max-w-sm lg:max-w-none">
              {/* Decorative accent glow behind the photo */}
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-accent-500/20 blur-2xl dark:bg-accent-500/25" />
              <div className="absolute -bottom-4 -right-4 -z-10 h-24 w-24 rounded-2xl border-2 border-accent-400/40 dark:border-accent-400/30 sm:h-28 sm:w-28" />

              <div className="aspect-[4/5] overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg shadow-slate-200/60 dark:shadow-none">
                {aboutImage ? (
                  <img
                    src={aboutImage}
                    alt="Anwar Hosen"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  // No file matched yet.
                  // Drop a photo at src/assets/about.{png,jpg,jpeg,jfif,webp,svg} to replace this placeholder.
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-500/15 dark:to-accent-700/20">
                    <FiUser className="h-16 w-16 text-accent-500/60" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <div ref={textRef} className="order-last">
            <div className="reveal-about-text flex flex-col gap-5 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

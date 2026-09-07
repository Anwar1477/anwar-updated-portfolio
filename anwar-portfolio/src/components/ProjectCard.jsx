import { useRef } from 'react';
import { FiArrowUpRight, FiImage } from 'react-icons/fi';
import { useAssetImage } from '../hooks/useAssetImage';
import { gsap, prefersReducedMotion } from '../lib/gsap';

export default function ProjectCard({ project }) {
  const { name, subtitle, description, tech, link, linkLabel, imageKey } = project;
  const image = useAssetImage(imageKey);

  const cardRef = useRef(null);
  const rotX = useRef(null);
  const rotY = useRef(null);

  const ensureQuickTo = () => {
    if (!cardRef.current) return false;
    if (!rotX.current) {
      gsap.set(cardRef.current, { transformPerspective: 900, transformOrigin: 'center' });
      rotX.current = gsap.quickTo(cardRef.current, 'rotationX', { duration: 0.5, ease: 'power2.out' });
      rotY.current = gsap.quickTo(cardRef.current, 'rotationY', { duration: 0.5, ease: 'power2.out' });
    }
    return true;
  };

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === 'touch') return;
    if (!ensureQuickTo()) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotY.current(px * 6);
    rotX.current(-py * 6);
  };

  const handlePointerLeave = () => {
    if (!rotX.current) return;
    rotX.current(0);
    rotY.current(0);
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="card card-hover reveal group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {image ? (
          <img
            src={image}
            alt={`${name} project preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          // No file matched for this project yet.
          // Drop an image at src/assets/{imageKey}.{png,jpg,jpeg,jfif,webp,svg} to replace this placeholder.
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-500/15 dark:to-accent-700/20">
            <FiImage className="h-10 w-10 text-accent-500/60" aria-hidden="true" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{name}</h3>
          <p className="mt-1 text-sm font-medium text-accent-600 dark:text-accent-400">{subtitle}</p>
        </div>

        <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>

        <div className="flex flex-wrap gap-2">
          {tech.map((item) => (
            <span
              key={item}
              className="rounded-full bg-accent-50 dark:bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-700 dark:text-accent-300"
            >
              {item}
            </span>
          ))}
        </div>

        {link ? (
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 dark:text-accent-400 hover:gap-2.5 transition-all duration-300"
          >
            {linkLabel}
            <FiArrowUpRight className="h-4 w-4" />
          </a>
        ) : (
          <span className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {linkLabel}
          </span>
        )}
      </div>
    </article>
  );
}

import { FiUser } from 'react-icons/fi';
import { useAssetImage } from '../hooks/useAssetImage';

export default function HeroVisual() {
  const photo = useAssetImage('anwar');

  return (
    <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem]">
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-accent-500/20 blur-3xl dark:bg-accent-500/25" />

      {/* Main blob */}
      <div className="absolute inset-6 animate-blob animate-float bg-gradient-to-br from-accent-400 via-accent-600 to-accent-800 opacity-90 dark:opacity-80" />

      {/* Ring */}
      <div className="absolute inset-0 animate-float-slow rounded-full border border-accent-400/40 dark:border-accent-400/30" />
      <div className="absolute inset-10 animate-float-slow rounded-full border border-dashed border-slate-400/30 dark:border-slate-500/30 [animation-delay:1.5s]" />

      {/* Floating dots */}
      <span className="absolute top-4 left-8 h-3 w-3 animate-float rounded-full bg-accent-400 [animation-delay:0.6s]" />
      <span className="absolute bottom-10 right-4 h-4 w-4 animate-float-slow rounded-full bg-accent-600 [animation-delay:1.2s]" />
      <span className="absolute bottom-0 left-1/3 h-2.5 w-2.5 animate-float rounded-full bg-accent-300 [animation-delay:2s]" />

      {/* Framed photo, layered above the blob/rings for depth */}
      <div className="relative z-10 h-44 w-44 sm:h-56 sm:w-56 lg:h-72 lg:w-72">
        <div className="absolute -inset-3 rounded-[2.25rem] bg-accent-400/30 blur-xl dark:bg-accent-400/25" aria-hidden="true" />
        <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-4 border-white/90 dark:border-slate-900/80 shadow-2xl shadow-slate-900/10 ring-1 ring-accent-500/30 dark:ring-accent-400/20">
          {photo ? (
            <img src={photo} alt="Anwar Hosen" className="h-full w-full object-cover" />
          ) : (
            // No file matched yet.
            // Drop a photo at src/assets/anwar.{png,jpg,jpeg,jfif,webp,svg} to replace this placeholder.
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent-100 to-accent-200 dark:from-accent-500/15 dark:to-accent-700/20">
              <FiUser className="h-14 w-14 text-accent-500/60" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

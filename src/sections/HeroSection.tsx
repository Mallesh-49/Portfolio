import { motion } from 'framer-motion';
import { ArrowDown, Compass, Download, FolderKanban, MapPin } from 'lucide-react';
import { portfolioConfig, SectionId } from '../config/portfolioConfig';

interface HeroSectionProps {
  webglSupported: boolean;
  onExploreWorld: () => void;
  onNavigate: (id: SectionId) => void;
}

export function HeroSection({
  webglSupported,
  onExploreWorld,
  onNavigate,
}: HeroSectionProps) {
  const { identity, hero } = portfolioConfig;

  return (
    <section
      id="home"
      className="relative z-10 flex min-h-screen flex-col justify-between px-5 pb-12 pt-28 sm:px-8 lg:px-10"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl rounded-3xl border border-violet-300/15 bg-[#070510]/45 p-6 backdrop-blur-md sm:p-9"
        >
          <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-200">
            <MapPin className="h-3.5 w-3.5 text-sky-300" />
            <span>{identity.location}</span>
            <span className="text-violet-400/60">•</span>
            <span className="text-slate-300">{identity.experienceLevel}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-gradient-aurora">{identity.greeting}</span>
          </h1>

          <p className="mt-4 font-display text-xl font-medium text-violet-100/95 sm:text-2xl">
            {identity.heroRoleLine}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            “{identity.tagline}”
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={webglSupported ? onExploreWorld : () => onNavigate('about')}
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <Compass className="h-4 w-4 transition-transform group-hover:rotate-45" />
              <span>{hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-xl border border-violet-300/25 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-300/50 hover:bg-violet-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <FolderKanban className="h-4 w-4 text-sky-300" />
              <span>{hero.secondaryCta}</span>
            </button>

            <a
              href={identity.resumeUrl}
              download="Alex-Morgan-Placeholder-Resume.txt"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-transparent px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/45 hover:bg-sky-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Download className="h-4 w-4 text-violet-300" />
              <span>{hero.resumeCta}</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between text-xs text-slate-400">
        <button
          type="button"
          onClick={() => onNavigate('about')}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#070510]/55 px-3.5 py-1.5 backdrop-blur-sm transition hover:border-violet-400/40 hover:text-slate-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-violet-300" />
          <span>{hero.scrollHint}</span>
        </button>

        <span className="hidden font-mono text-[11px] text-slate-400/80 sm:inline">
          {identity.availabilityNote}
        </span>
      </div>
    </section>
  );
}

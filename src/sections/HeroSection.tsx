import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  Code2,
  Compass,
  Download,
  FolderKanban,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { portfolioConfig, SectionId } from '../config/portfolioConfig';

interface HeroSectionProps {
  webglSupported: boolean;
  onExploreWorld: () => void;
  onNavigate: (id: SectionId) => void;
}

const ANIMATED_ROLES = [
  'Backend & Full-Stack Software Engineer',
  'Java, Spring Boot & Python Developer',
  '1,000+ LeetCode Problems (Top 11%)',
  'AI-Powered Web & Data Systems Builder',
];

export function HeroSection({
  onExploreWorld,
  onNavigate,
}: HeroSectionProps) {
  const { identity, hero } = portfolioConfig;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ANIMATED_ROLES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Left Column: Identity, Animated Role & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-[#0d081d]/75 px-3.5 py-1.5 text-xs text-violet-200 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-sky-300" />
            <span>{identity.location}</span>
            <span className="text-violet-400/60">·</span>
            <span className="text-slate-300">{identity.experienceLevel}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {identity.greeting}
          </h1>

          {/* Animated Rotating Role */}
          <div className="mt-3 h-9 overflow-hidden sm:h-10">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
                className="bg-gradient-to-r from-violet-200 via-sky-200 to-fuchsia-200 bg-clip-text font-display text-xl font-semibold text-transparent sm:text-2xl"
              >
                {ANIMATED_ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            “{identity.tagline}”
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onExploreWorld}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.02] hover:from-violet-500 hover:to-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              <Compass className="h-4 w-4 transition-transform group-hover:rotate-45" />
              <span>{hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 bg-[#0d081d]/70 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-violet-300/60 hover:bg-violet-500/15"
            >
              <FolderKanban className="h-4 w-4 text-violet-300" />
              <span>{hero.secondaryCta}</span>
            </button>

            <a
              href={identity.resumeUrl}
              download="Tandra-Malleswara-Rao-Resume.txt"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-300/45 hover:bg-white/10"
            >
              <Download className="h-4 w-4 text-sky-300" />
              <span>{hero.resumeCta}</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column: Animated Engineering Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-violet-400/25 bg-[#0d081d]/75 p-6 shadow-2xl backdrop-blur-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-violet-300">
                <Terminal className="h-4 w-4 text-sky-300" />
                <span>Engineering Snapshot</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Available
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="font-display text-2xl font-bold text-white">1,000+</div>
                <div className="mt-0.5 text-xs text-slate-400">LeetCode (Top 11%)</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="font-display text-2xl font-bold text-white">8.7</div>
                <div className="mt-0.5 text-xs text-slate-400">B.Tech CS CGPA</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="font-display text-2xl font-bold text-white">VOIS</div>
                <div className="mt-0.5 text-xs text-slate-400">Software Eng. Intern</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5">
                <div className="font-display text-2xl font-bold text-white">11th</div>
                <div className="mt-0.5 text-xs text-slate-400">Namaste SQL Hackathon</div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-violet-500/20 bg-violet-500/10 p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
                <Code2 className="h-4 w-4 text-violet-300" />
                <span>Core Stack</span>
              </div>
              <p className="mt-1.5 font-mono text-xs text-slate-300">
                Java · Spring Boot · Python · React · MySQL · PostgreSQL · Docker
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Hint */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-slate-400 backdrop-blur-md transition hover:text-slate-200 sm:inline-flex"
      >
        <Sparkles className="h-3.5 w-3.5 text-violet-300" />
        <span>Scroll to explore</span>
        <ArrowDown className="h-3.5 w-3.5 animate-bounce text-violet-300" />
      </button>
    </section>
  );
}

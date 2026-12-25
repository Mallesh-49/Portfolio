import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { ProjectPreviewVisual } from '../components/ProjectPreviewVisual';
import { useSectionReveal } from '../animations/gsapSetup';

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { projects } = portfolioConfig;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects.items[activeIndex];

  return (
    <section id="projects" ref={sectionRef} className="section-shell">
      <div data-reveal className="mb-10 max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-[0.22em] text-violet-300">
          {projects.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {projects.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {projects.description}
        </p>
      </div>

      {/* Project Selector Tabs */}
      <div data-reveal className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {projects.items.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                isSelected
                  ? 'border-violet-400/65 bg-violet-500/20 shadow-glow'
                  : 'border-white/10 bg-[#0b071b]/70 hover:border-violet-400/35 hover:bg-violet-500/10'
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>0{idx + 1}</span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.accentColor }}
                />
              </div>
              <div className="mt-2 line-clamp-1 font-display text-sm font-semibold text-white">
                {item.subtitle}
              </div>
              <div className="mt-1 line-clamp-1 text-xs text-slate-400">
                {item.technologies.slice(0, 3).join(' · ')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Spotlight Showcase Card */}
      <div data-reveal className="glass-panel overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="grid gap-8 lg:grid-cols-12 lg:items-center"
          >
            {/* Preview visual */}
            <div className="lg:col-span-6">
              <ProjectPreviewVisual
                theme={activeProject.previewTheme}
                title={activeProject.title}
              />
            </div>

            {/* Project details */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-[11px] text-sky-200">
                {activeProject.subtitle}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {activeProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {activeProject.description}
              </p>

              {/* Key Features */}
              <ul className="mt-5 space-y-2.5">
                {activeProject.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-violet-300/20 bg-violet-500/10 px-2.5 py-1 font-mono text-xs text-violet-100"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Links */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-violet-400/50 hover:bg-violet-500/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href={activeProject.liveUrl}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-sky-500 px-4 py-2.5 text-xs font-semibold text-white shadow-glow transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Live Demo Placeholder</span>
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

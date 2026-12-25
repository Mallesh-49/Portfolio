import { useRef } from 'react';
import { BookOpen, Compass, Cpu, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config/portfolioConfig';
import { useSectionReveal } from '../animations/gsapSetup';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { about, identity } = portfolioConfig;

  return (
    <section id="about" ref={sectionRef} className="section-shell">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Main narrative card */}
        <div data-reveal className="glass-panel rounded-3xl p-7 sm:p-10 lg:col-span-7">
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-violet-300">
            {about.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
            {about.headline}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            <p>{about.introduction}</p>
            <p>{about.learningJourney}</p>
          </div>

          <blockquote className="mt-7 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-5 text-sm italic leading-relaxed text-violet-100">
            “{about.philosophy}”
          </blockquote>

          <div className="mt-6 flex flex-wrap gap-3 text-xs text-slate-300">
            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              Role: {identity.role}
            </span>
            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              Status: {identity.experienceLevel}
            </span>
            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5">
              Base: {identity.location}
            </span>
          </div>
        </div>

        {/* Educational background, interests & pillars */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div data-reveal className="glass-panel rounded-3xl p-6">
            <div className="flex items-center gap-2.5 text-sky-300">
              <BookOpen className="h-4 w-4" />
              <h3 className="font-display text-base font-semibold text-white">
                Educational Background
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {about.educationSummary}
            </p>
          </div>

          <div data-reveal className="glass-panel rounded-3xl p-6">
            <div className="flex items-center gap-2.5 text-violet-300">
              <Compass className="h-4 w-4" />
              <h3 className="font-display text-base font-semibold text-white">
                Career Interests
              </h3>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {about.careerInterests}
            </p>
          </div>

          <div data-reveal className="glass-panel rounded-3xl p-6">
            <div className="mb-3.5 flex items-center gap-2.5 text-purple-300">
              <Sparkles className="h-4 w-4" />
              <h3 className="font-display text-base font-semibold text-white">
                Core Focus Pillars
              </h3>
            </div>
            <div className="space-y-3">
              {about.focusPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold text-violet-200">
                    <Cpu className="h-3.5 w-3.5 text-sky-300" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300/90">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

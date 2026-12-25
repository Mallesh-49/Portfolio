import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import { portfolioConfig, SkillItem } from '../config/portfolioConfig';
import { useSectionReveal } from '../animations/gsapSetup';

type SkillFilter = 'All' | SkillItem['category'];

const FILTER_OPTIONS: SkillFilter[] = [
  'All',
  'Programming',
  'Data & Analytics',
  'Frontend & Web',
];

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { skills } = portfolioConfig;
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>(skills.items[0].id);

  const visibleSkills = useMemo(() => {
    if (activeFilter === 'All') return skills.items;
    return skills.items.filter((s) => s.category === activeFilter);
  }, [activeFilter, skills.items]);

  const selectedSkill =
    skills.items.find((s) => s.id === selectedSkillId) ?? visibleSkills[0] ?? skills.items[0];

  return (
    <section id="skills" ref={sectionRef} className="section-shell">
      <div data-reveal className="mb-10 max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-[0.22em] text-violet-300">
          {skills.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {skills.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {skills.description}
        </p>
      </div>

      {/* Category Filter */}
      <div data-reveal className="mb-8 flex flex-wrap gap-2">
        {FILTER_OPTIONS.map((filter) => {
          const isSelected = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => {
                setActiveFilter(filter);
                const firstMatch =
                  filter === 'All'
                    ? skills.items[0]
                    : skills.items.find((s) => s.category === filter);
                if (firstMatch) setSelectedSkillId(firstMatch.id);
              }}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                isSelected
                  ? 'border-violet-400/60 bg-violet-500/25 text-white shadow-glow'
                  : 'border-white/10 bg-[#0b071b]/70 text-slate-300 hover:border-violet-400/35 hover:text-white'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Interactive Spatial Skill Constellation */}
        <div
          data-reveal
          className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          {/* Decorative orbital rings */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/15"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-400/10"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {skills.items.map((skill, idx) => {
              const isHighlighted =
                activeFilter === 'All' || skill.category === activeFilter;
              const isSelected = selectedSkill.id === skill.id;

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => setSelectedSkillId(skill.id)}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`group relative flex flex-col justify-between rounded-2xl border p-4 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isSelected
                      ? 'border-violet-300/70 bg-violet-500/20 shadow-[0_0_30px_-8px_rgba(139,92,246,0.65)]'
                      : isHighlighted
                        ? 'border-white/15 bg-white/[0.04] hover:border-violet-400/45 hover:bg-violet-500/10'
                        : 'border-white/5 bg-white/[0.015] opacity-40 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-125"
                      style={{
                        backgroundColor: skill.color,
                        boxShadow: `0 0 12px ${skill.color}`,
                      }}
                    />
                    <span className="font-mono text-[10px] text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <div className="mt-5">
                    <div className="font-display text-base font-semibold text-white">
                      {skill.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {skill.category}
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Selected Skill Detail Stage */}
        <div data-reveal className="glass-panel rounded-3xl p-7 sm:p-8 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSkill.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/15 px-3 py-1 font-mono text-[11px] text-violet-200">
                  <Layers className="h-3 w-3 text-sky-300" />
                  {selectedSkill.category}
                </span>

                <span
                  className="h-3 w-3 rounded-full"
                  style={{
                    backgroundColor: selectedSkill.color,
                    boxShadow: `0 0 16px ${selectedSkill.color}`,
                  }}
                />
              </div>

              <h3 className="mt-5 font-display text-3xl font-bold text-white">
                {selectedSkill.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedSkill.summary}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                  <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                  <span>Applied Capabilities</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

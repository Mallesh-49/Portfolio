import { useMemo, useRef, useState } from 'react';
import { Award, Briefcase, Compass, GraduationCap } from 'lucide-react';
import { JourneyItem, portfolioConfig } from '../config/portfolioConfig';
import { useSectionReveal } from '../animations/gsapSetup';

type JourneyFilter = 'All' | JourneyItem['category'];

const JOURNEY_FILTERS: JourneyFilter[] = [
  'All',
  'Education',
  'Internship',
  'Certification',
  'Milestone',
];

function getCategoryIcon(category: JourneyItem['category']) {
  switch (category) {
    case 'Education':
      return <GraduationCap className="h-4 w-4 text-sky-300" />;
    case 'Internship':
      return <Briefcase className="h-4 w-4 text-violet-300" />;
    case 'Certification':
      return <Award className="h-4 w-4 text-purple-300" />;
    case 'Milestone':
      return <Compass className="h-4 w-4 text-indigo-300" />;
  }
}

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionReveal(sectionRef);

  const { journey } = portfolioConfig;
  const [filter, setFilter] = useState<JourneyFilter>('All');

  const items = useMemo(() => {
    if (filter === 'All') return journey.items;
    return journey.items.filter((item) => item.category === filter);
  }, [filter, journey.items]);

  return (
    <section id="journey" ref={sectionRef} className="section-shell">
      <div data-reveal className="mb-10 max-w-2xl">
        <span className="font-mono text-xs font-medium tracking-[0.22em] text-violet-300">
          {journey.eyebrow}
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
          {journey.headline}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {journey.description}
        </p>
      </div>

      {/* Category Filter */}
      <div data-reveal className="mb-10 flex flex-wrap gap-2">
        {JOURNEY_FILTERS.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full border px-4 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
              filter === cat
                ? 'border-violet-400/60 bg-violet-500/25 text-white shadow-glow'
                : 'border-white/10 bg-[#0b071b]/70 text-slate-300 hover:border-violet-400/35 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vertical Timeline */}
      <div data-reveal className="relative pl-6 sm:pl-9">
        <div
          className="absolute bottom-2 left-2.5 top-2 w-px bg-gradient-to-b from-violet-400/70 via-indigo-400/45 to-sky-400/20 sm:left-4"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {items.map((item) => (
            <article
              key={item.id}
              className="glass-panel relative rounded-3xl p-6 transition hover:border-violet-300/35 sm:p-7"
            >
              {/* Timeline dot */}
              <span
                className="absolute -left-[22px] top-7 flex h-4 w-4 items-center justify-center rounded-full border border-violet-300/60 bg-[#0b071b] shadow-[0_0_16px_rgba(139,92,246,0.75)] sm:-left-[29px]"
                aria-hidden="true"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-violet-200">
                  {getCategoryIcon(item.category)}
                  <span>{item.category}</span>
                </div>
                <span className="font-mono text-xs text-slate-400">{item.period}</span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-sky-300/90 sm:text-sm">
                {item.organization}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>

              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((note) => (
                  <li
                    key={note}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs text-slate-300"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

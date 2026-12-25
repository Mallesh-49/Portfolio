import { ProjectItem } from '../config/portfolioConfig';

interface ProjectPreviewVisualProps {
  theme: ProjectItem['previewTheme'];
  title: string;
}

export function ProjectPreviewVisual({ theme, title }: ProjectPreviewVisualProps) {
  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-violet-400/20 bg-[#0b071b]"
      aria-label={`Visual preview placeholder for ${title}`}
    >
      {/* Subtle atmospheric glow */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            theme === 'webgl'
              ? 'radial-gradient(circle at 68% 28%, rgba(56, 189, 248, 0.28), transparent 55%), radial-gradient(circle at 22% 80%, rgba(139, 92, 246, 0.3), transparent 60%)'
              : 'radial-gradient(circle at 25% 25%, rgba(139, 92, 246, 0.28), transparent 55%), radial-gradient(circle at 80% 78%, rgba(56, 189, 248, 0.2), transparent 60%)',
        }}
      />

      {/* Mock window chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-3.5 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-violet-400/70" />
          <span className="h-2 w-2 rounded-full bg-indigo-400/60" />
          <span className="h-2 w-2 rounded-full bg-sky-400/60" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          {theme === 'webgl' ? '3D Viewport Preview' : 'Dashboard Preview'}
        </span>
      </div>

      {/* Theme-specific vector layout */}
      <div className="relative z-10 flex h-[calc(100%-30px)] flex-col justify-between p-4">
        {theme === 'analytics' && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {['Metric A', 'Metric B', 'Metric C'].map((label, i) => (
                <div
                  key={label}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5"
                >
                  <div className="text-[10px] text-slate-400">{label}</div>
                  <div className="mt-1 h-2 w-10 rounded-full bg-violet-400/60" style={{ opacity: 0.9 - i * 0.15 }} />
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-1 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              {[42, 68, 54, 86, 62, 94, 73, 82].map((h, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600/80 to-sky-400/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </>
        )}

        {theme === 'webgl' && (
          <div className="relative flex flex-1 items-center justify-center">
            <svg viewBox="0 0 300 150" className="h-full w-full">
              <defs>
                <linearGradient id="polyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.45" />
                </linearGradient>
              </defs>
              <ellipse cx="150" cy="78" rx="88" ry="34" fill="none" stroke="#8b5cf6" strokeOpacity="0.45" strokeDasharray="4 4" />
              <ellipse cx="150" cy="78" rx="58" ry="52" fill="none" stroke="#38bdf8" strokeOpacity="0.35" />
              <polygon points="150,24 202,78 150,126 98,78" fill="url(#polyGrad)" stroke="#ddd6fe" strokeWidth="1.2" />
              <line x1="150" y1="24" x2="150" y2="126" stroke="#e0e7ff" strokeOpacity="0.45" />
              <line x1="98" y1="78" x2="202" y2="78" stroke="#e0e7ff" strokeOpacity="0.35" />
            </svg>
          </div>
        )}

        {theme === 'pipeline' && (
          <div className="flex flex-1 flex-col justify-center gap-3">
            <div className="flex items-center justify-between gap-2">
              {['Ingest', 'SQL Model', 'Tableau View'].map((stage, idx) => (
                <div key={stage} className="flex flex-1 items-center gap-2">
                  <div className="w-full rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-2 text-center">
                    <span className="font-mono text-[10px] text-violet-200">{stage}</span>
                  </div>
                  {idx < 2 && <span className="text-sky-400">→</span>}
                </div>
              ))}
            </div>
            <svg viewBox="0 0 320 70" className="h-16 w-full">
              <path
                d="M0,55 Q50,20 100,40 T200,22 T320,14"
                fill="none"
                stroke="#c084fc"
                strokeWidth="2.5"
              />
              <path
                d="M0,60 Q65,45 120,48 T240,32 T320,28"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeOpacity="0.7"
              />
            </svg>
          </div>
        )}

        {theme === 'dashboard' && (
          <div className="grid flex-1 grid-cols-12 gap-2.5">
            <div className="col-span-5 flex flex-col justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="h-2 w-3/4 rounded-full bg-indigo-400/60" />
              <div className="h-2 w-1/2 rounded-full bg-violet-400/40" />
              <div className="mt-2 h-14 rounded-lg border border-indigo-400/20 bg-indigo-500/10" />
            </div>
            <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-sky-300">SYSTEM VIEW</span>
                <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-10 rounded-md bg-violet-500/20" />
                <div className="h-10 rounded-md bg-sky-500/20" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

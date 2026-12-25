import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Download,
  ExternalLink,
  Github,
  Hand,
  Linkedin,
  Mail,
  Maximize2,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { portfolioConfig } from './config/portfolioConfig';
import { useWebGLSupport } from './hooks/useWebGLSupport';
import { WorldLoader } from './components/WorldLoader';
import { WebGLFallback } from './components/WebGLFallback';
import { STATION_IDS, StationId } from './three/islandMath';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { JourneySection } from './sections/JourneySection';
import { ContactSection } from './sections/ContactSection';

const WorldCanvas = lazy(() =>
  import('./three/WorldCanvas').then((mod) => ({ default: mod.WorldCanvas })),
);

const STATION_LABELS: Record<StationId, string> = {
  home: 'Home',
  about: 'About',
  skills: 'Skills',
  projects: 'Projects',
  journey: 'Journey',
  contact: 'Contact',
};

export function App() {
  const webgl = useWebGLSupport();
  const [sceneReady, setSceneReady] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [isNight, setIsNight] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedStation, setExpandedStation] = useState<StationId | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [pathProgress, setPathProgress] = useState(0);

  const isDragging = useRef(false);
  const lastPointerX = useRef(0);

  const webglActive = webgl.checked && webgl.supported && !contextLost;

  useEffect(() => {
    if (webgl.checked && !webgl.supported) {
      setSceneReady(true);
    }
    const safetyTimer = window.setTimeout(() => {
      setSceneReady(true);
    }, 2200);
    return () => window.clearTimeout(safetyTimer);
  }, [webgl.checked, webgl.supported]);

  // Clamped [0..1] journey progress from Start (0) to Destination (1)
  const clampedProgress = Math.max(0, Math.min(1, pathProgress));
  const activeStationIndex = Math.round(clampedProgress * (STATION_IDS.length - 1));
  const activeStation: StationId = STATION_IDS[activeStationIndex];

  const jumpToStation = useCallback((stationId: StationId, openOverlay = false) => {
    const targetIdx = STATION_IDS.indexOf(stationId);
    if (targetIdx === -1) return;
    setHasInteracted(true);
    setMenuOpen(false);
    setPathProgress(targetIdx / (STATION_IDS.length - 1));
    if (openOverlay && stationId !== 'home') {
      setExpandedStation(stationId);
    } else if (stationId === 'home') {
      setExpandedStation(null);
    }
  }, []);

  const stepStation = useCallback(
    (dir: 1 | -1) => {
      setHasInteracted(true);
      const nextIdx = Math.max(
        0,
        Math.min(STATION_IDS.length - 1, activeStationIndex + dir),
      );
      jumpToStation(STATION_IDS[nextIdx]);
    },
    [activeStationIndex, jumpToStation],
  );

  // Drag-to-ride pointer handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-ui-interactive="true"]')) return;
    isDragging.current = true;
    lastPointerX.current = e.clientX;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPointerX.current;
    lastPointerX.current = e.clientX;
    if (Math.abs(dx) > 1) {
      setHasInteracted(true);
      setPathProgress((prev) => Math.max(0, Math.min(1, prev - dx * 0.0014)));
    }
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  // Wheel & keyboard support
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (expandedStation) return;
      if ((e.target as HTMLElement)?.closest('[data-ui-interactive="true"]')) return;
      setHasInteracted(true);
      setPathProgress((prev) => Math.max(0, Math.min(1, prev + e.deltaY * 0.00035)));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setExpandedStation(null);
        return;
      }
      if (expandedStation) return;
      if (e.key === 'ArrowRight') stepStation(1);
      if (e.key === 'ArrowLeft') stepStation(-1);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [stepStation, expandedStation]);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative h-screen w-screen overflow-hidden cursor-grab active:cursor-grabbing ${
        isNight ? 'bg-[#070514] text-slate-100' : 'bg-[#8cb3f8] text-slate-900'
      }`}
    >
      <WorldLoader visible={!sceneReady} name={portfolioConfig.identity.name} />

      {/* 3D WebGL Low-Poly Purple Island */}
      {webglActive ? (
        <Suspense fallback={<WebGLFallback />}>
          <WorldCanvas
            pathProgress={pathProgress}
            isNight={isNight}
            isLowPower={webgl.isLowPower}
            onSceneReady={() => setSceneReady(true)}
            onContextLost={() => setContextLost(true)}
          />
        </Suspense>
      ) : (
        <WebGLFallback />
      )}

      {/* Top Navigation Bar */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
        <button
          type="button"
          data-ui-interactive="true"
          onClick={() => jumpToStation('home')}
          className={`pointer-events-auto text-left font-display text-xs font-extrabold uppercase tracking-[0.22em] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            isNight ? 'text-white' : 'text-slate-900'
          }`}
        >
          <div>{portfolioConfig.identity.name.split(' ')[0]}&apos;S</div>
          <div className="opacity-80">WORLD</div>
        </button>

        {/* Desktop Minimal Pill Navigation */}
        <nav
          data-ui-interactive="true"
          aria-label="Primary portfolio navigation"
          className={`pointer-events-auto hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-xl md:flex ${
            isNight
              ? 'border-violet-400/25 bg-[#120d29]/75 text-slate-200'
              : 'border-white/60 bg-white/75 text-slate-800'
          }`}
        >
          {STATION_IDS.map((id) => {
            const isActive = activeStation === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => jumpToStation(id, id !== 'home')}
                className={`relative rounded-full px-3.5 py-1 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isActive
                    ? 'text-white'
                    : isNight
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="island-nav-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-500 shadow-glow"
                  />
                )}
                {STATION_LABELS[id]}
              </button>
            );
          })}
        </nav>

        {/* Top-right mobile menu button */}
        <button
          type="button"
          data-ui-interactive="true"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          className={`pointer-events-auto rounded-full p-2.5 backdrop-blur-md transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            isNight
              ? 'bg-white/10 text-white hover:bg-white/20'
              : 'bg-slate-900/10 text-slate-900 hover:bg-slate-900/20'
          }`}
        >
          <Menu className="h-5 w-5" />
        </button>
      </header>

      {/* Center "DRAG TO EXPLORE" prompt */}
      <AnimatePresence>
        {!hasInteracted && sceneReady && !expandedStation && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none fixed left-1/2 top-24 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
          >
            <motion.div
              animate={{ x: [-8, 8, -8] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className={`rounded-full p-2.5 shadow-sm backdrop-blur-sm ${
                isNight ? 'bg-white/15 text-white' : 'bg-white/80 text-slate-900'
              }`}
            >
              <Hand className="h-5 w-5" />
            </motion.div>
            <span
              className={`font-mono text-[11px] font-semibold uppercase tracking-[0.22em] ${
                isNight ? 'text-white/90' : 'text-slate-900/85'
              }`}
            >
              DRAG OR SCROLL TO RIDE
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Station Card (Bottom-Left) */}
      {!expandedStation && (
        <div
          data-ui-interactive="true"
          className="fixed bottom-5 left-5 right-20 z-30 max-w-md sm:bottom-8 sm:left-8"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStation}
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              className={`rounded-2xl border p-5 shadow-2xl backdrop-blur-xl ${
                isNight
                  ? 'border-violet-400/25 bg-[#120d29]/85 text-slate-100'
                  : 'border-white/70 bg-white/88 text-slate-900'
              }`}
            >
              {/* Station Header + Stepper */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] ${
                    isNight ? 'text-violet-300' : 'text-violet-700'
                  }`}
                >
                  0{activeStationIndex + 1} / 06 · {STATION_LABELS[activeStation]}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => stepStation(-1)}
                    disabled={activeStationIndex === 0}
                    aria-label="Previous station"
                    className="rounded-lg p-1.5 transition hover:bg-violet-500/15 disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepStation(1)}
                    disabled={activeStationIndex === STATION_IDS.length - 1}
                    aria-label="Next station"
                    className="rounded-lg p-1.5 transition hover:bg-violet-500/15 disabled:opacity-35"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Station Body */}
              {activeStation === 'home' && (
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight">
                    {portfolioConfig.identity.greeting}
                  </h1>
                  <p
                    className={`mt-1 text-sm font-semibold ${
                      isNight ? 'text-violet-300' : 'text-violet-700'
                    }`}
                  >
                    {portfolioConfig.identity.heroRoleLine}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed opacity-80">
                    “{portfolioConfig.identity.tagline}”
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => stepStation(1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                    >
                      <span>{portfolioConfig.hero.primaryCta}</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToStation('projects', true)}
                      className="rounded-full border border-violet-500/40 px-3.5 py-1.5 text-xs font-semibold transition hover:bg-violet-500/15"
                    >
                      {portfolioConfig.hero.secondaryCta}
                    </button>
                    <a
                      href={portfolioConfig.identity.resumeUrl}
                      download="Alex-Morgan-Placeholder-Resume.txt"
                      className="inline-flex items-center gap-1 rounded-full border border-violet-500/30 px-3 py-1.5 text-xs font-semibold transition hover:bg-violet-500/10"
                    >
                      <Download className="h-3 w-3" />
                      <span>{portfolioConfig.hero.resumeCta}</span>
                    </a>
                  </div>
                </div>
              )}

              {activeStation === 'about' && (
                <div>
                  <h2 className="font-display text-xl font-bold">
                    {portfolioConfig.about.headline}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed opacity-85">
                    {portfolioConfig.about.introduction}
                  </p>
                  <button
                    type="button"
                    onClick={() => setExpandedStation('about')}
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Open Full About Story</span>
                  </button>
                </div>
              )}

              {activeStation === 'skills' && (
                <div>
                  <h2 className="font-display text-xl font-bold">Skills &amp; Technologies</h2>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {portfolioConfig.skills.items.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        onClick={() => setExpandedStation('skills')}
                        className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium transition hover:border-violet-400 hover:bg-violet-500/25"
                      >
                        {skill.name}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedStation('skills')}
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Open Interactive Skill Matrix</span>
                  </button>
                </div>
              )}

              {activeStation === 'projects' && (
                <div>
                  <h2 className="font-display text-xl font-bold">Projects Showcase</h2>
                  <div className="mt-2.5 max-h-40 space-y-2 overflow-y-auto pr-1">
                    {portfolioConfig.projects.items.slice(0, 3).map((proj) => (
                      <div
                        key={proj.id}
                        className="rounded-xl border border-violet-500/20 bg-violet-500/5 p-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold">{proj.subtitle}</span>
                          <div className="flex items-center gap-1.5">
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${proj.title} GitHub`}
                              className="opacity-70 hover:opacity-100"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={proj.liveUrl}
                              aria-label={`${proj.title} Live Demo`}
                              className="opacity-70 hover:opacity-100"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                        <p className="mt-1 line-clamp-2 text-[11px] opacity-75">
                          {proj.description}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedStation('projects')}
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Open Full Project Stage</span>
                  </button>
                </div>
              )}

              {activeStation === 'journey' && (
                <div>
                  <h2 className="font-display text-xl font-bold">Experience &amp; Education</h2>
                  <div className="mt-2.5 max-h-40 space-y-2 overflow-y-auto pr-1">
                    {portfolioConfig.journey.items.slice(0, 3).map((item) => (
                      <div key={item.id} className="border-l-2 border-violet-500 pl-2.5">
                        <div className="font-mono text-[10px] uppercase opacity-65">
                          {item.period} · {item.category}
                        </div>
                        <div className="text-xs font-bold">{item.title}</div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setExpandedStation('journey')}
                    className="mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-500"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Open Interactive Timeline</span>
                  </button>
                </div>
              )}

              {activeStation === 'contact' && (
                <div>
                  <div className="mb-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Destination Reached
                  </div>
                  <h2 className="font-display text-xl font-bold">Let&apos;s Connect</h2>
                  <p className="mt-1 text-xs opacity-80">
                    {portfolioConfig.identity.location} · {portfolioConfig.identity.experienceLevel}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${portfolioConfig.contact.emailAddress}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Email</span>
                    </a>
                    {portfolioConfig.contact.socialLinks
                      .filter((s) => s.id === 'linkedin' || s.id === 'github')
                      .map((social) => (
                        <a
                          key={social.id}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-violet-500/35 px-3 py-1.5 text-xs font-semibold hover:bg-violet-500/10"
                        >
                          {social.id === 'linkedin' ? (
                            <Linkedin className="h-3.5 w-3.5" />
                          ) : (
                            <Github className="h-3.5 w-3.5" />
                          )}
                          <span>{social.label}</span>
                        </a>
                      ))}
                    <button
                      type="button"
                      onClick={() => setExpandedStation('contact')}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-3.5 py-1.5 text-xs font-semibold hover:bg-sky-500/25"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>Contact Form</span>
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Full Interactive Station Stage Modal */}
      <AnimatePresence>
        {expandedStation && (
          <motion.div
            data-ui-interactive="true"
            data-station-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#070510]/82 px-3 pb-16 pt-20 backdrop-blur-xl sm:px-6"
            onClick={() => setExpandedStation(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto max-w-6xl rounded-3xl border border-violet-400/20 bg-[#090616]/90 text-slate-100 shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#090616]/90 px-6 py-4 backdrop-blur-md rounded-t-3xl">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-300">
                  <span>Station: {STATION_LABELS[expandedStation]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setExpandedStation(null)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-violet-500/20 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Back to 3D Island</span>
                </button>
              </div>

              <div className="[&>section]:py-10 sm:[&>section]:py-12">
                {expandedStation === 'about' && <AboutSection />}
                {expandedStation === 'skills' && <SkillsSection />}
                {expandedStation === 'projects' && <ProjectsSection />}
                {expandedStation === 'journey' && <JourneySection />}
                {expandedStation === 'contact' && <ContactSection />}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-right Day/Night toggle button */}
      <button
        type="button"
        data-ui-interactive="true"
        onClick={() => setIsNight((prev) => !prev)}
        aria-label="Toggle day and night atmosphere"
        className={`fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:bottom-8 sm:right-8 ${
          isNight
            ? 'bg-violet-600 text-white hover:bg-violet-500'
            : 'bg-white text-slate-900 hover:bg-slate-100'
        }`}
      >
        {isNight ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>

      {/* Slide-over Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            data-ui-interactive="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              aria-label="Drawer portfolio navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className={`flex h-full w-72 flex-col justify-between p-7 shadow-2xl ${
                isNight ? 'bg-[#120d29] text-white' : 'bg-white text-slate-900'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest opacity-60">
                    Stations
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="rounded-lg p-1.5 hover:bg-violet-500/15"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <ul className="mt-8 space-y-2">
                  {STATION_IDS.map((id, idx) => {
                    const isActive = activeStation === id;
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          onClick={() => jumpToStation(id, id !== 'home')}
                          className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold capitalize transition ${
                            isActive
                              ? 'bg-violet-600 text-white'
                              : 'hover:bg-violet-500/10'
                          }`}
                        >
                          <span>{STATION_LABELS[id]}</span>
                          <span className="font-mono text-xs opacity-60">0{idx + 1}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="text-xs opacity-60">
                Drag anywhere, scroll, or use ← / → keys to ride the island.
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Menu, X } from 'lucide-react';
import { portfolioConfig, SectionId } from '../config/portfolioConfig';

interface NavbarProps {
  activeSection: SectionId;
  freeExploreMode: boolean;
  webglSupported: boolean;
  onSelectSection: (id: SectionId) => void;
  onToggleFreeExplore: () => void;
}

export function Navbar({
  activeSection,
  freeExploreMode,
  webglSupported,
  onSelectSection,
  onToggleFreeExplore,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        if (freeExploreMode) onToggleFreeExplore();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [freeExploreMode, onToggleFreeExplore]);

  const handleNavClick = (id: SectionId) => {
    setMobileOpen(false);
    if (freeExploreMode) onToggleFreeExplore();
    onSelectSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary portfolio navigation"
        className="glass-pill mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-glass"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-sky-400 font-display text-xs font-bold text-slate-950 shadow-glow transition-transform group-hover:scale-105">
            AM
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline">
            {portfolioConfig.identity.name}
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {portfolioConfig.navigation.map((item) => {
            const isActive = activeSection === item.id && !freeExploreMode;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300/80 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-violet-400/35 bg-violet-500/20"
                    />
                  )}
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {webglSupported && (
            <button
              type="button"
              onClick={onToggleFreeExplore}
              aria-pressed={freeExploreMode}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                freeExploreMode
                  ? 'border-sky-400/60 bg-sky-500/20 text-sky-200 shadow-[0_0_24px_rgba(56,189,248,0.3)]'
                  : 'border-violet-400/25 bg-white/5 text-slate-200 hover:border-violet-400/50 hover:bg-violet-500/15'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span>{freeExploreMode ? 'Exit 3D Look' : '3D Look'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {portfolioConfig.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                        isActive
                          ? 'border border-violet-400/40 bg-violet-500/20 text-white'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

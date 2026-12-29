import { portfolioConfig } from './config/portfolioConfig';
import { useScrollSection } from './hooks/useScrollSection';
import { Navbar } from './components/Navbar';
import { SnowfallBackground } from './components/SnowfallBackground';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { JourneySection } from './sections/JourneySection';
import { ContactSection } from './sections/ContactSection';

export function App() {
  const { activeSection, scrollToSection } = useScrollSection();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070510] font-sans text-slate-100 selection:bg-violet-500/30 selection:text-violet-100">
      {/* Layered Atmospheric Gradient & Glow Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div
          className="absolute -left-1/4 -top-1/4 h-[700px] w-[700px] rounded-full opacity-30 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute -right-1/4 top-1/3 h-[650px] w-[650px] rounded-full opacity-25 blur-[140px]"
          style={{
            background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[600px] w-[600px] rounded-full opacity-20 blur-[150px]"
          style={{
            background: 'radial-gradient(circle, #c084fc 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Animated Snowfall Background */}
      <SnowfallBackground />

      {/* Persistent Minimal Navigation */}
      <Navbar
        activeSection={activeSection}
        freeExploreMode={false}
        webglSupported={false}
        onSelectSection={scrollToSection}
        onToggleFreeExplore={() => {}}
      />

      {/* Main Portfolio Sections */}
      <main className="relative z-10">
        <HeroSection
          webglSupported={false}
          onExploreWorld={() => scrollToSection('about')}
          onNavigate={scrollToSection}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center font-mono text-xs text-slate-400">
        © {new Date().getFullYear()} {portfolioConfig.identity.name} · Built with React, TypeScript &amp; Tailwind CSS
      </footer>
    </div>
  );
}

export default App;

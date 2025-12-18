import { HeroSection } from "./components/hero-section";
import { EvolutionTimeline } from "./components/evolution-timeline";
import { TechStack } from "./components/tech-stack";
import { ExperienceSection } from "./components/experience-section";
import { Footer } from "./components/footer";
import { CursorGlow } from "./components/cursor-glow";
import { ScrollNav } from "./components/scroll-nav";
import { PageLoader } from "./components/page-loader";

export default function App() {
  return (
    <>
      {/* Page loader */}
      <PageLoader />
      
      <div className="min-h-screen bg-[#0a0a0f] text-foreground overflow-x-hidden">
        {/* Cursor glow effect */}
        <CursorGlow />
        
        {/* Scroll to top navigation */}
        <ScrollNav />
        
        {/* Background texture overlay */}
        <div
          className="fixed inset-0 opacity-[0.02] pointer-events-none z-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
        />

        {/* Main content */}
        <div className="relative z-10">
          <HeroSection />
          <EvolutionTimeline />
          <TechStack />
          <ExperienceSection />
          <Footer />
        </div>
      </div>
    </>
  );
}
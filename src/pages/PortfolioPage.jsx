import { useRef } from 'react';
import { FilmLayers } from '../components/common/FilmLayers';
import { DoorLoader } from '../components/common/DoorLoader';
import { Hud } from '../components/common/Hud';
import { AgentLayer } from '../components/common/AgentLayer';
import { TickerBand } from '../components/common/TickerBand';
import { HeroSection } from '../components/portfolio/HeroSection';
import { AboutSection } from '../components/portfolio/AboutSection';
import { KnowledgeSection } from '../components/portfolio/KnowledgeSection';
import { PhilosophySection } from '../components/portfolio/PhilosophySection';
import { ExperienceSection } from '../components/portfolio/ExperienceSection';
import { LifeSection } from '../components/portfolio/LifeSection';
import { ContactSection } from '../components/portfolio/ContactSection';
import { CreditsFooter } from '../components/portfolio/CreditsFooter';
import { usePortfolioEngine } from '../hooks/usePortfolioEngine';

export function PortfolioPage() {
  const pageRef = useRef(null);
  const layerRef = useRef(null);
  const statusRef = useRef(null);
  const dotRef = useRef(null);

  usePortfolioEngine({ pageRef, layerRef, statusRef, dotRef });

  return (
    <div ref={pageRef}>
      <DoorLoader />
      <FilmLayers />
      <Hud statusRef={statusRef} dotRef={dotRef} />
      <AgentLayer ref={layerRef} />
      <main>
        <HeroSection />
        <AboutSection />
        <TickerBand />
        <KnowledgeSection />
        <PhilosophySection />
        <ExperienceSection />
        <LifeSection />
        <ContactSection />
        <CreditsFooter />
      </main>
    </div>
  );
}

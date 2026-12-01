import { useLayoutEffect, useRef } from 'react';
import { initPaperAnimations } from '../animations/paperAnimations';
import { PaperNavbar } from '../components/paper/PaperNavbar';
import { PaperHero } from '../components/paper/PaperHero';
import { PaperAbout } from '../components/paper/PaperAbout';
import { PaperTicker } from '../components/paper/PaperTicker';
import { PaperKnowledge } from '../components/paper/PaperKnowledge';
import { PaperProjects } from '../components/paper/PaperProjects';
import { PaperPhilosophy } from '../components/paper/PaperPhilosophy';
import { PaperExperience } from '../components/paper/PaperExperience';
import { PaperInsights } from '../components/paper/PaperInsights';
import { PaperWorks } from '../components/paper/PaperWorks';
import { PaperAudioPlayer } from '../components/paper/PaperAudioPlayer';
import { PaperContact } from '../components/paper/PaperContact';
import { PaperFooter } from '../components/paper/PaperFooter';

export function PaperPage() {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.remove('portfolio-theme', 'js', 'locked', 'loading');
    html.classList.add('paper-theme');
    window.scrollTo(0, 0);

    const cleanup = rootRef.current ? initPaperAnimations(rootRef.current) : () => {};
    return () => {
      cleanup();
      html.classList.remove('paper-theme');
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-background text-foreground relative">
      <div className="loading">
        <div className="spinner" />
      </div>
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />
      <div className="diagonal-lines" />

      <div className="relative z-[2]">
        <PaperNavbar />
        <PaperHero />
        <section className="_blank h-[100px]" />
        <PaperAbout />
        <PaperTicker />
        <PaperKnowledge />
        <section className="_blank" />
        <PaperProjects />
        <PaperPhilosophy />
        <PaperExperience />
        <section className="_blank" />
        <PaperInsights />
        <PaperWorks />
        <section className="_blank" />
        <PaperAudioPlayer />
        <section className="_blank" />
        <PaperContact />
        <PaperFooter />
      </div>
    </div>
  );
}

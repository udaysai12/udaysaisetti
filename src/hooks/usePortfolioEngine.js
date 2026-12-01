import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitLetters } from '../animations/textSplitter';
import { prepareBuildTargets, cleanupBuildTargets, createAgentEngine } from '../animations/agentEngine';
import { initScrollScenes } from '../animations/scrollScenes';
import { runLoaderAndOpening } from '../animations/loaderTimeline';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioEngine({ pageRef, layerRef, statusRef, dotRef }) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    const prevRestoration = 'scrollRestoration' in history ? history.scrollRestoration : null;
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    html.classList.add('portfolio-theme', 'js', 'locked');
    const unlock = () => html.classList.remove('locked');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !layerRef.current) {
      html.classList.remove('js');
      unlock();
      const loader = document.getElementById('loader');
      if (loader) loader.remove();
      document.querySelectorAll('.quote').forEach((e) => {
        e.style.opacity = 1;
      });
      return () => {
        html.classList.remove('portfolio-theme', 'js', 'locked', 'loading');
        if (prevRestoration !== null) history.scrollRestoration = prevRestoration;
      };
    }

    ScrollTrigger.config({ ignoreMobileResize: true });
    prepareBuildTargets(pageRef.current || document);

    const engine = createAgentEngine({
      layer: layerRef.current,
      statusEl: statusRef.current,
      dotEl: dotRef.current,
    });

    const nameChars = splitLetters(document.getElementById('heroName'));
    const endChars = splitLetters(document.getElementById('theEnd'));

    const cleanupLoader = runLoaderAndOpening({
      agents: engine.agents,
      idle: engine.idle,
      dispatch: engine.dispatch,
      nameChars,
      endChars,
      unlock,
      onReadyForScenes: () =>
        initScrollScenes({
          nameChars,
          endChars,
          dispatch: engine.dispatch,
          watch: engine.watch,
        }),
    });

    return () => {
      cleanupLoader();
      engine.cleanup();
      cleanupBuildTargets(pageRef.current || document);
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.globalTimeline.clear();
      html.classList.remove('portfolio-theme', 'js', 'locked', 'loading');
      if (prevRestoration !== null) history.scrollRestoration = prevRestoration;
    };
  }, [pageRef, layerRef, statusRef, dotRef]);
}

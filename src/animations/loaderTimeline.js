import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function runLoaderAndOpening({
  agents,
  idle,
  dispatch,
  nameChars,
  endChars,
  unlock,
  onReadyForScenes,
}) {
  const html = document.documentElement;
  let cancelled = false;

  gsap.set(nameChars, { yPercent: 115 });
  gsap.set(endChars, { yPercent: 115 });

  const opening = gsap.timeline({ paused: true });
  opening
    .to('.grid-bg', { opacity: 1, duration: 1.4 }, 0.2)
    .to(nameChars, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'power4.out' }, 0.3)
    .addLabel('photo', '<1.3')
    .fromTo('.hero-photo .ph', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.8, ease: 'power2.out', force3D: true }, 'photo')
    .from('.hero-side', { opacity: 0, duration: 1 }, 'photo+=.6')
    .fromTo('.hero-tag', { opacity: 0 }, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 'photo+=1.1')
    .call(
      () => {
        dispatch(document.querySelector('.hero-tag'));
        gsap.delayedCall(0.5, () => dispatch(document.querySelector('.hero-bottom .desc')));
        gsap.delayedCall(0.8, () => dispatch(document.querySelector('.ctas')));
      },
      null,
      'photo+=1.5'
    )
    .call(unlock, null, 'photo+=1.7');

  const heroPhoto = document.getElementById('heroPhoto');
  if (heroPhoto && !heroPhoto.querySelector(':scope > i.scan')) {
    const scan = document.createElement('i');
    scan.className = 'scan';
    heroPhoto._p = { scan, img: heroPhoto.querySelector('img'), keep: true };
    heroPhoto.append(scan);
  }

  const loaderEl = document.getElementById('loader');
  if (loaderEl) {
    loaderEl.style.display = '';
    gsap.set('#loader .l, #loader .r', { xPercent: 0 });
    gsap.set('#loader .ld-n', { opacity: 1 });
  }

  const ff = () => {
    if (opening.isActive()) opening.timeScale(4);
  };
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.addEventListener(ev, ff, { passive: true, once: true }));

  html.classList.add('loading');
  const spawn = gsap.timeline();
  agents.forEach((a, i) => {
    const box = { p: 0 };
    spawn
      .set(a.mq, { x: a.x - 14, y: a.y - 14, width: 0, height: 0, opacity: 1 }, 0.3 + i * 0.45)
      .to(
        box,
        {
          p: 1,
          duration: 0.35,
          ease: 'power2.out',
          onUpdate: () => {
            const s = 44 * box.p;
            gsap.set(a.mq, { width: s, height: s });
            a.lbl.textContent = `${Math.round(s)} × ${Math.round(s)}`;
          },
        },
        '<'
      )
      .to(a.cur, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2.6)', clearProps: 'opacity' }, '>-.05')
      .to(a.mq, { opacity: 0, duration: 0.3 }, '<.15');
  });

  const eager = [...document.querySelectorAll('img')].filter(
    (img) => img.loading !== 'lazy' && !img.closest('#life')
  );
  let fontsDone = false;
  const fontsReady = Promise.race([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise((r) => setTimeout(r, 2500)),
  ]).then(() => {
    fontsDone = true;
  });
  const pageLoaded = new Promise((r) =>
    document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true })
  );

  const shown = { v: 0 };
  const counter = document.querySelector('#loader .ld-n');
  const tickCounter = () => {
    if (!counter) return;
    const real = (eager.filter((img) => img.complete).length + (fontsDone ? 1 : 0)) / (eager.length + 1);
    shown.v = Math.max(shown.v, shown.v + (real - shown.v) * 0.08);
    counter.textContent = String(Math.round(shown.v * 100)).padStart(3, '0');
  };
  gsap.ticker.add(tickCounter);

  let mmCleanup = null;
  Promise.all([fontsReady, pageLoaded, spawn.then()]).then(() => {
    if (cancelled) return;
    gsap.ticker.remove(tickCounter);
    mmCleanup = onReadyForScenes();
    ScrollTrigger.refresh();
    const loader = document.getElementById('loader');
    gsap
      .timeline()
      .to(shown, {
        v: 1,
        duration: 0.4,
        ease: 'power1.out',
        onUpdate: () => {
          if (counter) counter.textContent = String(Math.round(shown.v * 100)).padStart(3, '0');
        },
      })
      .to(counter, { opacity: 0, duration: 0.25 }, '+=.15')
      .to('#loader .l', { xPercent: -101, duration: 1.2, ease: 'expo.inOut', force3D: true })
      .to('#loader .r', { xPercent: 101, duration: 1.2, ease: 'expo.inOut', force3D: true }, '<')
      .call(
        () => {
          html.classList.remove('loading');
          agents.forEach((a) => idle(a, true));
        },
        null,
        '-=.3'
      )
      .call(() => {
        if (loader) loader.style.display = 'none';
        opening.play();
      });
  });

  return () => {
    cancelled = true;
    gsap.ticker.remove(tickCounter);
    ['wheel', 'touchstart', 'keydown'].forEach((ev) => window.removeEventListener(ev, ff));
    opening.kill();
    spawn.kill();
    if (mmCleanup && typeof mmCleanup.revert === 'function') mmCleanup.revert();
  };
}

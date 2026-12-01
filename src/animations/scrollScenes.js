import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitText } from './textSplitter';

export function initScrollScenes({ nameChars, endChars, dispatch, watch }) {
  const mid = (nameChars.length - 1) / 2;
  gsap
    .timeline({
      scrollTrigger: { trigger: '#home', start: 'top top', end: '+=110%', pin: true, scrub: 1 },
    })
    .to('.hero-photo', { opacity: 0, yPercent: -6, ease: 'power1.in' }, 0)
    .to(nameChars, { x: (i) => (i - mid) * window.innerWidth * 0.025, opacity: 0.0, ease: 'power2.in' }, 0)
    .to('.hero-fade', { opacity: 1, duration: 0.35 }, 0.65)
    .to('.hero', { opacity: 0, duration: 0.35 }, 1);

  document.querySelectorAll('.ghost').forEach((g) => {
    gsap.fromTo(
      g,
      { xPercent: 8 },
      {
        xPercent: -16,
        ease: 'none',
        scrollTrigger: { trigger: g.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });

  gsap.fromTo(
    '#trk1',
    { xPercent: 0 },
    { xPercent: -33.3, ease: 'none', scrollTrigger: { trigger: '.ticker', start: 'top bottom', end: 'bottom top', scrub: true } }
  );
  gsap.fromTo(
    '#trk2',
    { xPercent: -33.3 },
    { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '.ticker', start: 'top bottom', end: 'bottom top', scrub: true } }
  );

  const slides = [...document.querySelectorAll('.kn-slide')];
  const n = slides.length;
  const knNow = document.getElementById('knNow');
  gsap.set(slides, { opacity: 0, z: -700, rotationX: 28, yPercent: 14 });
  const kn = gsap.timeline({
    scrollTrigger: {
      trigger: '#knowledge',
      start: 'top top',
      end: () => '+=' + window.innerHeight * n * 0.85,
      pin: true,
      scrub: 1,
      onUpdate: (s) => {
        if (knNow) knNow.textContent = '0' + Math.min(n, Math.floor(s.progress * n) + 1);
      },
    },
  });

  slides.forEach((s, i) => {
    kn.to(s, { opacity: 1, z: 0, rotationX: 0, yPercent: 0, duration: 1, ease: 'power3.out' }, i * 2)
      .to('.kn-bar i', { scaleY: (i + 1) / n, duration: 1, ease: 'none' }, i * 2)
      .call(() => dispatch(s.querySelector('p'), kn.scrollTrigger.direction > 0), null, i * 2 + 0.6);
    if (i < n - 1) {
      kn.to(s, { opacity: 0, z: 380, rotationX: -18, yPercent: -12, duration: 0.5, ease: 'power2.in' }, i * 2 + 1.45);
    }
  });
  kn.to({}, { duration: 0.6 });

  const quoteEl = document.getElementById('quote');
  if (quoteEl) {
    if (quoteEl._origHTML === undefined) quoteEl._origHTML = quoteEl.innerHTML;
    const qw = splitText(quoteEl, true);
    qw.forEach((w) => w.classList.add('qw'));
    const phil = gsap.timeline({
      scrollTrigger: { trigger: '#philosophy', start: 'top top', end: '+=140%', pin: true, scrub: 1 },
    });
    const down = () => phil.scrollTrigger.direction > 0;
    phil
      .to(qw, { opacity: 1, stagger: 0.1, ease: 'none', duration: 0.3 })
      .call(() => dispatch(document.querySelector('.phil-p'), down()))
      .call(() => dispatch(document.querySelector('#philosophy .chips'), down()), null, '+=.4')
      .to({}, { duration: 0.8 });
  }

  document.querySelectorAll('.life .col').forEach((c, i) => {
    gsap.fromTo(
      c,
      { y: [24, -24][i % 2] },
      {
        y: [-24, 24][i % 2],
        ease: 'none',
        scrollTrigger: { trigger: c.closest('.life-block') || '#life-grid', start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });

  ScrollTrigger.create({
    trigger: '#theEnd',
    start: 'top 85%',
    onEnter: () => gsap.to(endChars, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: 'power4.out', overwrite: true }),
    onLeaveBack: () => gsap.to(endChars, { yPercent: 115, duration: 0.5, stagger: 0.04, ease: 'power2.in', overwrite: true }),
  });

  document.querySelectorAll('[data-b]:not([data-manual])').forEach((el) => watch(el));

  const pctEl = document.getElementById('pct');
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (s) => {
      gsap.set('.progress', { scaleX: s.progress });
      if (pctEl) pctEl.textContent = s.progress > 0.995 ? 'BUILT ✓' : Math.round(s.progress * 100) + '%';
    },
  });

  return null;
}

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initPaperAnimations(rootEl) {
  const ctx = gsap.context(() => {
    const loading = rootEl.querySelector('.loading');
    if (loading) {
      gsap.to(loading, {
        duration: 0.5,
        opacity: 0,
        delay: 0.5,
        onComplete: () => {
          loading.style.display = 'none';
        },
      });
    }

    gsap.to('nav', { duration: 0.6, y: 0, opacity: 1, ease: 'power3.out', delay: 0.9 });

    const heroLetters = rootEl.querySelectorAll('.hero-letter');
    gsap.from(heroLetters, { duration: 0.8, y: 200, opacity: 0, stagger: 0.05, ease: 'back.out(1.2)', delay: 0.7 });
    gsap.from('#home .text-muted-foreground', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 1.3 });
    gsap.from('#home .hero-actions', { duration: 1, y: 30, opacity: 0, ease: 'power3.out', delay: 1.4 });
    gsap.from('#home .hero-portrait', { duration: 1.2, x: 100, opacity: 0, ease: 'power3.out', scale: 0.9, delay: 1 });
    gsap.to('#home .hero-arrow', { duration: 1.5, y: 15, repeat: -1, yoyo: true, ease: 'power1.inOut', delay: 2 });

    gsap.from('#about h2.font-heading', {
      scrollTrigger: { trigger: '#about', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, x: 100, opacity: 0,
    });
    gsap.from('#about .about-photo', {
      scrollTrigger: { trigger: '#about .about-photo', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 1, x: -80, opacity: 0, ease: 'power3.out',
    });
    gsap.from('#about .space-y-8', {
      scrollTrigger: { trigger: '#about .space-y-8', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 1, x: 80, opacity: 0, ease: 'power3.out',
    });
    gsap.from('#about .space-y-4 > div', {
      scrollTrigger: { trigger: '#about .space-y-4', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.6, x: -30, opacity: 0, stagger: 0.1, ease: 'back.out(0.8)',
    });
    gsap.from('#about .space-y-6 > div', {
      scrollTrigger: { trigger: '#about .space-y-6', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.6, x: 30, opacity: 0, stagger: 0.1, ease: 'back.out(0.8)',
    });

    const marquee = rootEl.querySelector('.paper-marquee-track');
    if (marquee) {
      const w = marquee.scrollWidth / 2;
      gsap.to(marquee, {
        duration: 25,
        x: -w,
        repeat: -1,
        ease: 'none',
        modifiers: { x: (x) => (parseFloat(x) % -w) + 'px' },
      });
    }

    gsap.from('#knowledge h2.font-heading', {
      scrollTrigger: { trigger: '#knowledge', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, x: 100, opacity: 0,
    });
    gsap.from('#knowledge .divide-y > div', {
      scrollTrigger: { trigger: '#knowledge .divide-y', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 40, opacity: 0, stagger: 0.15, ease: 'power2.out',
    });

    gsap.from('#projects h2.font-heading', {
      scrollTrigger: { trigger: '#projects', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 50, opacity: 0,
    });
    const asciiStage = rootEl.querySelector('#projects .paper-ascii-stage');
    if (asciiStage) {
      gsap.from(asciiStage, {
        scrollTrigger: { trigger: '#projects', start: 'top 80%', toggleActions: 'play none none reverse' },
        duration: 0.9,
        scale: 0.96,
        opacity: 0,
        ease: 'power3.out',
      });
    }

    gsap.from('#experience h2.font-heading', {
      scrollTrigger: { trigger: '#experience', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 50, opacity: 0,
    });
    gsap.from('#experience .paper-exp-list > div', {
      scrollTrigger: { trigger: '#experience .paper-exp-list', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.5, x: -30, opacity: 0, stagger: 0.08, ease: 'power2.out',
    });
    gsap.from('#experience .paper-soft-skills > span', {
      scrollTrigger: { trigger: '#experience .paper-soft-skills', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.4, scale: 0.9, opacity: 0, stagger: 0.03, ease: 'back.out(0.8)',
    });
    gsap.from('#experience .paper-certs-grid > div', {
      scrollTrigger: { trigger: '#experience .paper-certs-grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.6, y: 20, opacity: 0, stagger: 0.05, ease: 'power2.out',
    });

    gsap.from('#insights h2.font-heading', {
      scrollTrigger: { trigger: '#insights', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 50, opacity: 0,
    });
    gsap.from('#insights .grid > div', {
      scrollTrigger: { trigger: '#insights .grid', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 40, opacity: 0,
    });

    gsap.from('#philosophy .lg\\:col-span-5, #philosophy .lg\\:col-span-7', {
      scrollTrigger: { trigger: '#philosophy', start: 'top 50%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 40, opacity: 0, stagger: 0.2, ease: 'power2.out',
    });

    gsap.from('#my-works h2.font-heading, #my-works .subtitle', {
      scrollTrigger: { trigger: '#my-works', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 50, opacity: 0,
    });
    const workItems = rootEl.querySelectorAll('.work-item');
    if (workItems.length) {
      gsap.from(workItems, {
        scrollTrigger: { trigger: '#my-works', start: 'top 85%', toggleActions: 'play none none reverse' },
        duration: 0.8, y: 60, opacity: 0, stagger: 0.08, ease: 'power2.out',
      });
    }

    gsap.from('#contact h2.font-heading, #contact .subtitle', {
      scrollTrigger: { trigger: '#contact', start: 'top 80%', toggleActions: 'play none none reverse' },
      duration: 0.8, y: 50, opacity: 0,
    });
    gsap.from('#contact .paper-contact-links > a', {
      scrollTrigger: { trigger: '#contact .paper-contact-links', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.5, x: -30, opacity: 0, stagger: 0.08, ease: 'power2.out',
    });
    gsap.from('#contact .paper-hobbies > span', {
      scrollTrigger: { trigger: '#contact .paper-hobbies', start: 'top 75%', toggleActions: 'play none none reverse' },
      duration: 0.4, scale: 0.9, opacity: 0, stagger: 0.03, ease: 'back.out(0.8)',
    });
  }, rootEl);

  const tiltCleanups = [];
  const bindTilt = (selector, factor, easeOutDur) => {
    rootEl.querySelectorAll(selector).forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const rotateX = (e.clientY - rect.top - rect.height / 2) / factor;
        const rotateY = (rect.width / 2 - (e.clientX - rect.left)) / factor;
        gsap.to(el, { duration: 0.35, rotateX, rotateY, ease: 'power2.out', overwrite: true });
      };
      const onLeave = () => {
        gsap.to(el, { duration: easeOutDur, rotateX: 0, rotateY: 0, ease: 'elastic.out(1, 0.5)' });
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      tiltCleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });
  };
  bindTilt('.work-item', 30, 0.5);

  return () => {
    tiltCleanups.forEach((fn) => fn());
    ctx.revert();
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}

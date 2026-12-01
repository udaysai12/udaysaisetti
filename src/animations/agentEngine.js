import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { splitText } from './textSplitter';

const SHUT = {
  l: 'inset(0 100% 0 0)',
  r: 'inset(0 0 0 100%)',
  t: 'inset(0 0 100% 0)',
};
const OPEN = 'inset(0 0% 0% 0%)';
const SCAN = {
  l: ['left', '0%', '100%'],
  r: ['left', '100%', '0%'],
  t: ['top', '0%', '100%'],
};
const ROLE = { frame: 'layout', pop: 'layout', type: 'type', words: 'type', img: 'media' };
const VERB = { frame: 'drawing', pop: 'spawning', type: 'writing', words: 'writing', img: 'placing' };
const lerp = (a, b, t) => a + (b - a) * t;

export function prepareBuildTargets(root = document) {
  const targets = [...root.querySelectorAll('[data-b]')];
  targets.forEach((el) => {
    if (el._origHTML === undefined) el._origHTML = el.innerHTML;
    const type = el.dataset.b;
    const P = {};
    if (type === 'type') P.parts = splitText(el, false);
    if (type === 'words') P.parts = splitText(el, true);
    if (type === 'frame') {
      const bd = document.createElement('span');
      bd.className = 'bd';
      bd.innerHTML = '<i class="t"></i><i class="r"></i><i class="b"></i><i class="l"></i><i class="fl"></i>';
      P.kids = [...el.children];
      el.append(bd);
      P.lines = [...bd.children].slice(0, 4);
      P.flash = bd.lastChild;
      gsap.set(P.lines, { scale: 0 });
      gsap.set(P.kids, { opacity: 0, y: 14 });
    }
    if (type === 'img') {
      P.dir = el.dataset.dir || 'l';
      const s = document.createElement('i');
      s.className = P.dir === 't' ? 'scan h' : 'scan';
      el.append(s);
      P.scan = s;
      P.img = el.querySelector('img');
      P.cap = el.querySelector('figcaption');
      gsap.set(el, { clipPath: SHUT[P.dir] });
      if (P.cap) gsap.set(P.cap, { opacity: 0, y: 12 });
    }
    if (type === 'pop') {
      P.kids = [...el.children];
      gsap.set(P.kids, { opacity: 0, scale: 0.4 });
    }
    el._p = P;
    el.style.visibility = 'visible';
  });
  return targets;
}

export function cleanupBuildTargets(root = document) {
  const targets = [...root.querySelectorAll('[data-b]')];
  targets.forEach((el) => {
    if (el._origHTML !== undefined) {
      el.innerHTML = el._origHTML;
      delete el._origHTML;
    }
    delete el.dataset.splitReady;
    delete el._p;
    delete el._state;
    delete el._want;
    delete el._queued;
    delete el._active;
    el.classList.remove('built');
    el.style.visibility = '';
    el.style.clipPath = '';
  });
  const quoteEl = root.querySelector('#quote');
  if (quoteEl && quoteEl._origHTML !== undefined) {
    quoteEl.innerHTML = quoteEl._origHTML;
    delete quoteEl._origHTML;
    delete quoteEl.dataset.splitReady;
  }
}

export function createAgentEngine({ layer, statusEl, dotEl }) {
  let destroyed = false;
  const html = document.documentElement;
  const css = getComputedStyle(html);
  const mk = (cls, inner = '') => {
    const d = document.createElement('div');
    d.className = cls;
    d.innerHTML = inner;
    layer.append(d);
    return d;
  };

  const AG = [
    ['AGENT·01', 'layout', '--a1'],
    ['AGENT·02', 'type', '--a2'],
    ['AGENT·03', 'media', '--a3'],
  ].map(([name, role, v], i) => {
    const color = css.getPropertyValue(v).trim();
    const a = { name, role, color, q: [], busy: false };
    a.gh = mk('gd h');
    a.gv = mk('gd v');
    a.caret = mk('caret');
    a.mq = mk('mq', '<i></i><i></i><i></i><i></i><b></b>');
    a.lbl = a.mq.querySelector('b');
    a.cur = mk(
      'cur',
      `<svg width="22" height="22" viewBox="0 0 24 24"><path d="M3 2l7.6 19.2 2.7-8 7.9-2.8z" fill="${color}" stroke="#000" stroke-width="1.3" stroke-linejoin="round"/></svg><span>${name}</span>`
    );
    [a.gh, a.gv, a.caret, a.mq, a.cur].forEach((e) => e.style.setProperty('--c', color));
    a.cur.dataset.role = role;
    a.mq.dataset.role = role;
    a.x = window.innerWidth / 2 + (i - 1) * Math.min(110, window.innerWidth * 0.22) - 40;
    a.y = window.innerHeight / 2 - 24;
    gsap.set(a.cur, { x: a.x, y: a.y, scale: 0, opacity: 0 });
    return a;
  });

  const maxX = () => window.innerWidth - 96;
  const place = (a, x, y) => {
    a.x = Math.min(x, maxX());
    a.y = y;
    gsap.set(a.cur, { x: a.x, y: a.y });
  };
  const backlog = () => AG.reduce((n, a) => n + a.q.length, 0);
  const speed = () => Math.min(1 + backlog() * 0.45, 4);

  const drive = (dur, ease, onTick) =>
    new Promise((res) => {
      if (destroyed) return res();
      const o = { p: 0 };
      gsap.to(o, {
        p: 1,
        duration: dur / speed(),
        ease,
        onUpdate: () => { if (!destroyed) onTick(o.p); },
        onComplete: res,
      });
    });

  const travel = (a, target, dur = 0.5) => {
    const sx = a.x;
    const sy = a.y;
    return drive(dur, 'power3.inOut', (p) => {
      const t = target();
      place(a, lerp(sx, t.x, p), lerp(sy, t.y, p));
    });
  };

  const wait = (s) => new Promise((r) => gsap.delayedCall(s / speed(), r));

  const say = (a, verb, label) => {
    if (statusEl) statusEl.textContent = `${a.name} › ${verb} <${label}/>`;
    if (dotEl) dotEl.style.background = a.color;
  };

  const spark = (R, color) => {
    [[R.left, R.top], [R.right, R.top], [R.left, R.bottom], [R.right, R.bottom]].forEach(([x, y]) => {
      for (let k = 0; k < 3; k++) {
        const s = mk('spark');
        s.style.setProperty('--c', color);
        const ang = Math.random() * Math.PI * 2;
        const dist = 16 + Math.random() * 32;
        gsap.fromTo(
          s,
          { x, y, opacity: 1, scale: 1 },
          {
            x: x + Math.cos(ang) * dist,
            y: y + Math.sin(ang) * dist,
            opacity: 0,
            scale: 0,
            rotation: 180,
            duration: 0.7,
            ease: 'power3.out',
            onComplete: () => s.remove(),
          }
        );
      }
    });
  };

  const finish = (el) => {
    const P = el._p;
    el._state = 'built';
    if (P.parts) P.parts.forEach((p) => p.classList.add('on'));
    if (P.lines) {
      gsap.set(P.lines, { scale: 1 });
      gsap.set(P.kids, { opacity: 1, y: 0 });
      el.classList.add('built');
    }
    if (P.scan) gsap.set(el, { clipPath: OPEN });
    if (P.cap) gsap.set(P.cap, { opacity: 1, y: 0 });
    if (el.dataset.b === 'pop') gsap.set(P.kids, { opacity: 1, scale: 1 });
  };

  const reset = (el) => {
    const P = el._p;
    el._state = 'empty';
    if (P.parts) P.parts.forEach((p) => p.classList.remove('on'));
    if (P.lines) {
      gsap.set(P.lines, { scale: 0 });
      gsap.set(P.kids, { opacity: 0, y: 14 });
      el.classList.remove('built');
    }
    if (P.scan) gsap.set(el, { clipPath: SHUT[P.dir || 'l'] });
    if (P.cap) gsap.set(P.cap, { opacity: 0, y: 12 });
    if (el.dataset.b === 'pop') gsap.set(P.kids, { opacity: 0, scale: 0.4 });
  };

  const marquee = async (a, el) => {
    const r = () => el.getBoundingClientRect();
    await travel(a, () => ({ x: r().left, y: r().top }));
    if (destroyed) return () => {};
    gsap.set(a.mq, { opacity: 1 });
    gsap.set([a.gh, a.gv], { opacity: 0.45 });
    const tick = (p) => {
      const R = r();
      const w = R.width * p;
      const h = R.height * p;
      gsap.set(a.mq, { x: R.left, y: R.top, width: w, height: h });
      gsap.set(a.gh, { y: R.top });
      gsap.set(a.gv, { x: R.left });
      a.lbl.textContent = `${Math.round(w)} × ${Math.round(h)}`;
      place(a, R.left + w, R.top + h);
    };
    await drive(0.45, 'power2.out', tick);
    return () => {
      const hold = { p: 0 };
      gsap.to(hold, { p: 1, duration: 0.45, onUpdate: () => { if (!destroyed) tick(1); } });
      gsap.to([a.mq, a.gh, a.gv], { opacity: 0, duration: 0.35, delay: 0.2 });
    };
  };

  const JOBS = {
    async frame(a, el) {
      const release = await marquee(a, el);
      if (destroyed) return;
      const P = el._p;
      gsap.to(P.lines, { scale: 1, duration: 0.45, stagger: 0.06, ease: 'power2.inOut' });
      gsap.fromTo(P.flash, { opacity: 0.16 }, { opacity: 0, duration: 0.7 });
      gsap.to(P.kids, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out', delay: 0.1 });
      el.classList.add('built');
      spark(el.getBoundingClientRect(), a.color);
      release();
      await wait(0.25);
    },
    async img(a, el) {
      const release = await marquee(a, el);
      if (destroyed) return;
      const P = el._p;
      const [axis, from, to] = SCAN[P.dir || 'l'];
      if (!P.keep) gsap.fromTo(el, { clipPath: SHUT[P.dir || 'l'] }, { clipPath: OPEN, duration: 0.8, ease: 'power3.inOut' });
      gsap.fromTo(P.scan, { [axis]: from, opacity: 1 }, { [axis]: to, duration: 0.8, ease: 'power3.inOut', onComplete: () => gsap.set(P.scan, { opacity: 0 }) });
      if (!P.keep) gsap.fromTo(P.img, { scale: 1.3 }, { scale: 1, duration: 1.2, ease: 'power2.out' });
      if (P.cap) gsap.to(P.cap, { opacity: 1, y: 0, duration: 0.5, delay: 0.55, ease: 'power3.out' });
      spark(el.getBoundingClientRect(), a.color);
      release();
      await wait(0.35);
    },
    async pop(a, el) {
      const kids = el._p.kids;
      if (!kids.length) return;
      await travel(a, () => { const R = kids[0].getBoundingClientRect(); return { x: R.left, y: R.top }; });
      for (const k of kids) {
        if (destroyed) return;
        const R = () => k.getBoundingClientRect();
        await travel(a, () => ({ x: R().left + R().width * 0.5, y: R().top + R().height * 0.6 }), 0.14);
        gsap.to(k, { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2.4)' });
      }
    },
    async type(a, el) {
      const parts = el._p.parts;
      const n = parts.length;
      if (!n) return;
      const per = el.dataset.b === 'words' ? 0.06 : 0.03;
      const at = (i) => parts[Math.max(0, Math.min(i, n - 1))].getBoundingClientRect();
      await travel(a, () => { const R = at(0); return { x: R.left, y: R.top + R.height * 0.7 }; }, 0.45);
      if (destroyed) return;
      gsap.set(a.caret, { opacity: 1 });
      let k = 0;
      await drive(n * per, 'none', (p) => {
        const target = Math.ceil(p * n);
        while (k < target) parts[k++].classList.add('on');
        const R = at(k - 1);
        gsap.set(a.caret, { x: R.right + 1, y: R.top, height: R.height });
        place(a, lerp(a.x, R.right + 8, 0.35), lerp(a.y, R.top + R.height * 0.7, 0.35));
      });
      parts.forEach((p) => p.classList.add('on'));
      await wait(0.2);
      gsap.set(a.caret, { opacity: 0 });
    },
  };
  JOBS.words = JOBS.type;

  const UNJOBS = {
    async frame(a, el) {
      const P = el._p;
      const r = () => el.getBoundingClientRect();
      await travel(a, () => ({ x: r().right, y: r().bottom }), 0.35);
      if (destroyed) return;
      el.classList.remove('built');
      gsap.to(P.kids, { opacity: 0, y: 14, duration: 0.3, stagger: { each: 0.03, from: 'end' } });
      await drive(0.35, 'power2.in', (p) => place(a, lerp(r().right, r().left, p), lerp(r().bottom, r().top, p)));
      gsap.to(P.lines, { scale: 0, duration: 0.3, stagger: { each: 0.04, from: 'end' }, ease: 'power2.in' });
    },
    async img(a, el) {
      const P = el._p;
      const r = () => el.getBoundingClientRect();
      const [axis, from, to] = SCAN[P.dir || 'l'];
      await travel(a, () => ({ x: r().right, y: r().top + r().height * 0.5 }), 0.35);
      if (destroyed) return;
      if (P.cap) gsap.to(P.cap, { opacity: 0, y: 12, duration: 0.2 });
      gsap.fromTo(P.scan, { [axis]: to, opacity: 1 }, { [axis]: from, duration: 0.5, ease: 'power2.in', onComplete: () => gsap.set(P.scan, { opacity: 0 }) });
      gsap.to(el, { clipPath: SHUT[P.dir || 'l'], duration: 0.5, ease: 'power2.in' });
      await drive(0.5, 'power2.in', (p) => place(a, lerp(r().right, r().left, p), r().top + r().height * 0.5));
    },
    async pop(a, el) {
      for (const k of [...el._p.kids].reverse()) {
        if (destroyed) return;
        const R = () => k.getBoundingClientRect();
        await travel(a, () => ({ x: R().left + R().width * 0.5, y: R().top + R().height * 0.6 }), 0.09);
        gsap.to(k, { opacity: 0, scale: 0.4, duration: 0.2, ease: 'power2.in' });
      }
    },
    async type(a, el) {
      const parts = el._p.parts;
      const n = parts.length;
      if (!n) return;
      const per = el.dataset.b === 'words' ? 0.025 : 0.012;
      const at = (i) => parts[Math.max(0, Math.min(i, n - 1))].getBoundingClientRect();
      await travel(a, () => { const R = at(n - 1); return { x: R.right + 8, y: R.top + R.height * 0.7 }; }, 0.35);
      if (destroyed) return;
      gsap.set(a.caret, { opacity: 1 });
      let k = n;
      await drive(n * per, 'none', (p) => {
        const target = n - Math.ceil(p * n);
        while (k > target) parts[--k].classList.remove('on');
        const R = at(k - 1);
        const x = k ? R.right + 1 : at(0).left;
        gsap.set(a.caret, { x, y: R.top, height: R.height });
        place(a, lerp(a.x, x + 8, 0.35), lerp(a.y, R.top + R.height * 0.7, 0.35));
      });
      parts.forEach((p) => p.classList.remove('on'));
      gsap.set(a.caret, { opacity: 0 });
    },
  };
  UNJOBS.words = UNJOBS.type;

  const idle = (a, on) => a.cur.classList.toggle('idle', on);

  const pump = async (a) => {
    if (a.busy || destroyed) return;
    a.busy = true;
    idle(a, false);
    while (a.q.length && !destroyed) {
      const el = a.q.shift();
      const want = el._want;
      const type = el.dataset.b;
      el._queued = false;
      if ((el._state || 'empty') === want) continue;
      const R = el.getBoundingClientRect();
      const slide = el.closest('.kn-slide');
      if (
        R.bottom < -40 ||
        R.top > window.innerHeight + 40 ||
        R.right < 0 ||
        R.left > window.innerWidth ||
        (slide && gsap.getProperty(slide, 'opacity') < 0.3)
      ) {
        want === 'built' ? finish(el) : reset(el);
        continue;
      }
      say(a, want === 'built' ? VERB[type] : 'removing', el.dataset.l || el.tagName.toLowerCase());
      el._active = true;
      await (want === 'built' ? JOBS : UNJOBS)[type](a, el);
      el._active = false;
      el._state = want;
      if (el._want !== want && !destroyed) {
        el._queued = true;
        a.q.push(el);
      }
    }
    a.busy = false;
    if (!destroyed) idle(a, true);
  };

  const dispatch = (el, build = true) => {
    if (!el || destroyed) return;
    el._want = build ? 'built' : 'empty';
    if (el._queued || el._active || (el._state || 'empty') === el._want) return;
    el._queued = true;
    const pref = AG.find((a) => a.role === ROLE[el.dataset.b]);
    const a =
      pref.q.length + (pref.busy ? 1 : 0) < 2
        ? pref
        : AG.reduce((m, x) => (x.q.length + x.busy < m.q.length + m.busy ? x : m));
    a.q.push(el);
    pump(a);
  };

  const watch = (el) =>
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => dispatch(el),
      onLeaveBack: () => dispatch(el, false),
      onRefresh: (self) => {
        if (self.progress > 0 && (el._state || 'empty') === 'empty') {
          dispatch(el);
        }
      },
    });

  const cleanup = () => {
    destroyed = true;
    AG.forEach((a) => {
      a.q.length = 0;
    });
    layer.innerHTML = '';
  };

  return { agents: AG, dispatch, watch, idle, cleanup };
}

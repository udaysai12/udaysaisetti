import { HERO_CTAS } from '../../data/portfolioData';

export function HeroSection() {
  return (
    <section id="home">
      <div className="hero">
        <figure className="hero-photo" id="heroPhoto">
          <div className="ph">
            <img src="/img/me1.png" alt="Uday Sai Setti" />
          </div>
        </figure>
        <p className="hero-tag mono" data-b="type" data-l="Tagline" data-manual="true">
          [ Full Stack / Mobile Developer / AI &amp; ML ]
        </p>
        <h1 className="hero-name" id="heroName" aria-label="Uday Sai Setti">
          <span className="ln hero-name-left">
            {[...'Uday'].map((ch, i) => (
              <span key={`u-${i}`} className="hc">{ch}</span>
            ))}
            <span className="hero-word-gap" aria-hidden="true" />
            <span className="hc">S</span>
          </span>
          <span className="ln hero-name-center">
            <span className="hc hc-a">A</span>
          </span>
          <span className="ln hero-name-right">
            <span className="hc">I</span>
            <span className="hero-word-gap" aria-hidden="true" />
            {[...'Setti'].map((ch, i) => (
              <span key={`s-${i}`} className="hc">{ch}</span>
            ))}
          </span>
        </h1>
        <div className="hero-bottom">
          <p className="desc" data-b="words" data-l="Intro" data-manual="true">
            Full Stack &amp; Mobile Developer and AI/ML Engineer building Next.js, NestJS, Flutter, React Native, and intelligent ML-powered products.
          </p>
          <div className="ctas" data-b="pop" data-l="Actions" data-manual="true">
            {HERO_CTAS.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                className={cta.solid ? 'btn solid' : 'btn'}
                target={cta.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={cta.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
        <span className="hero-side l mono">Scene 01 — Origin</span>
        <span className="hero-side r mono">Visakhapatnam, IN - 17.69°N 83.22°E</span>
        <div className="hero-fade" />
      </div>
    </section>
  );
}

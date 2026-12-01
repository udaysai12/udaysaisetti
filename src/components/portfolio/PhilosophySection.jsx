import { CURRENTLY_WORKING } from '../../data/portfolioData';

export function PhilosophySection() {
  return (
    <section id="philosophy">
      <div className="ghost light" aria-hidden="true">I&apos;M THE</div>
      <div className="wrap">
        <div className="s-head" style={{ marginBottom: '28px' }}>
          <span className="mono" data-b="type" data-l="Scene">
            <b>Scene 04</b> — Today and tomorrow
          </span>
        </div>
        <h2 className="quote" id="quote">
          Build with intention, <span className="q2">engineer with AI,</span> ship within deadlines.
        </h2>
        <p className="phil-p" data-b="words" data-l="Manifesto" data-manual="true">
          Every interface, every API, every ML model — is built for real-world impact. I focus on clean architecture, continuous learning, and shipping scalable web, mobile, and intelligent systems.
        </p>
        <div className="now">
          <div className="mono">Currently working</div>
          <div className="chips hot" data-b="pop" data-l="Now" data-manual="true">
            {CURRENTLY_WORKING.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

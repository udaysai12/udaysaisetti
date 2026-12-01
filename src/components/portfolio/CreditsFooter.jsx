import { Link } from 'react-router-dom';

export function CreditsFooter() {
  return (
    <footer className="credits" id="credits">
      <p className="mono acc" style={{ marginBottom: '20px' }}>
        ● Build complete
      </p>
      <p className="mono" style={{ marginBottom: '50px' }}>
        Crafted by{' '}
        <a
          href="https://github.com/udaysai12"
          className="acc"
          target="_blank"
          rel="noopener noreferrer"
        >
          @udaysai12
        </a>
      </p>
      <div className="the-end" id="theEnd" aria-label="The End">
        <span className="ln">The</span> <span className="ln o">End</span>
      </div>
      <dl>
        <div>
          <dt>Directed &amp; engineered by</dt>
          <dd>Uday Sai Setti</dd>
        </div>
        <div>
          <dt>Built live by</dt>
          <dd>
            <span style={{ color: 'var(--a1)' }}>Agent-01</span> layout -{' '}
            <span style={{ color: 'var(--a2)' }}>Agent-02</span> type -{' '}
            <span style={{ color: 'var(--a3)' }}>Agent-03</span> media
          </dd>
        </div>
        <div>
          <dt>Based in</dt>
          <dd>Visakhapatnam, India</dd>
        </div>
        <div>
          <dt>Want the full story?</dt>
          <dd>
            <Link to="/about-me" className="acc">
              Full About Me ↗
            </Link>
          </dd>
        </div>
      </dl>
      <div className="wrap">
        <div className="copy mono">
          <span>© 2026 udaysaisetti — All rights reserved</span>
          <span>Full Stack Developer / Visakhapatnam, India</span>
        </div>
      </div>
    </footer>
  );
}

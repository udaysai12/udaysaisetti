import { useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AsciiPortraitCanvas } from '../components/common/AsciiPortraitCanvas';

/**
 * Full-screen Living ASCII Portrait route (/ascii-portrait).
 */
export function AsciiPortraitPage() {
  const [replaySignal, setReplaySignal] = useState(0);

  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.remove('portfolio-theme', 'paper-theme', 'js', 'locked', 'loading');
    html.classList.add('ascii-theme');
    return () => {
      html.classList.remove('ascii-theme');
      html.style.backgroundColor = '';
      document.body.style.backgroundColor = '';
    };
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#fcfcfa' }}>
      <AsciiPortraitCanvas fullScreen replaySignal={replaySignal} />

      <div
        style={{
          position: 'fixed',
          top: 18,
          left: 18,
          right: 18,
          zIndex: 20,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10,
          pointerEvents: 'none',
        }}
      >
        <div style={{ display: 'flex', gap: 8, pointerEvents: 'auto' }}>
          <Link
            to="/about-me"
            style={{
              padding: '8px 14px',
              background: 'rgba(252, 252, 250, 0.9)',
              border: '1px solid rgba(20, 61, 148, 0.25)',
              color: '#141414',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 11,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              backdropFilter: 'blur(6px)',
            }}
          >
            ← Back to About Me
          </Link>
          <Link
            to="/"
            style={{
              padding: '8px 14px',
              background: 'rgba(252, 252, 250, 0.9)',
              border: '1px solid rgba(20, 61, 148, 0.25)',
              color: '#143d94',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: 11,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              backdropFilter: 'blur(6px)',
            }}
          >
            Portfolio ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setReplaySignal((s) => s + 1)}
          style={{
            pointerEvents: 'auto',
            padding: '8px 14px',
            background: '#143d94',
            border: '1px solid #143d94',
            color: '#ffffff',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: 11,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Replay Intro ↻
        </button>
      </div>

      <div
        style={{
          position: 'fixed',
          bottom: 16,
          left: 18,
          zIndex: 20,
          pointerEvents: 'none',
          padding: '6px 12px',
          background: 'rgba(252, 252, 250, 0.86)',
          border: '1px solid rgba(20, 20, 20, 0.12)',
          color: '#333',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: 10,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          backdropFilter: 'blur(6px)',
        }}
      >
        Living ASCII Portrait // 176×136 Grid · Move cursor &amp; click for ripples
      </div>
    </div>
  );
}

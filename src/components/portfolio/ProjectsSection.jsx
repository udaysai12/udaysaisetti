import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AsciiPortraitCanvas } from '../common/AsciiPortraitCanvas';

export function ProjectsSection() {
  const [replaySignal, setReplaySignal] = useState(0);

  return (
    <section id="projects">
      <div className="pj-stage">
        <div className="wrap">
          <div className="pj-header-row">
            <div className="s-head">
              <span className="mono" data-b="type" data-l="Scene">
                <b>Scene 04</b> — Living ASCII Profile
              </span>
              <h2 className="s-title" data-b="type" data-l="Heading">
                Self-portrait <span className="sl">/</span>
              </h2>
            </div>

            <div className="pj-actions">
              <button
                type="button"
                className="pj-action-btn"
                onClick={() => setReplaySignal((s) => s + 1)}
              >
                Replay Intro ↻
              </button>
              <Link to="/ascii-portrait" className="pj-action-btn">
                Fullscreen ↗
              </Link>
            </div>
          </div>

          <div
            className="pj-ascii-showcase"
            data-b="frame"
            data-l="Living ASCII Profile"
            data-manual="true"
          >
            <AsciiPortraitCanvas replaySignal={replaySignal} />
          </div>
        </div>
      </div>
    </section>
  );
}

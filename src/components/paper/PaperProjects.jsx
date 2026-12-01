import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AsciiPortraitCanvas } from '../common/AsciiPortraitCanvas';

export function PaperProjects() {
  const [replaySignal, setReplaySignal] = useState(0);

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      <div className="section-watermark flip">ASCII</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-4">
              SELF - PROJECTS <span className="text-primary">/</span>
            </h2>
            <p className="font-mono text-xs text-muted-foreground tracking-[0.15em]">
              LIVING ASCII PROFILE — INTERACTIVE CANVAS (MOVE CURSOR OR CLICK)
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setReplaySignal((s) => s + 1)}
              className="font-mono text-xs uppercase tracking-[0.12em] px-4 py-2.5 border border-border hover:border-primary hover:text-primary transition-colors cursor-pointer bg-background"
            >
              Replay Intro ↻
            </button>
            <Link
              to="/ascii-portrait"
              className="font-mono text-xs uppercase tracking-[0.12em] px-4 py-2.5 bg-primary text-primary-foreground hover:opacity-90 transition-opacity inline-flex items-center gap-2"
            >
              Open Fullscreen ↗
            </Link>
          </div>
        </div>

        <div className="paper-ascii-stage w-full h-[64vh] min-h-[440px] max-h-[820px] border border-border overflow-hidden relative bg-[#fcfcfa]">
          <AsciiPortraitCanvas replaySignal={replaySignal} />
        </div>
      </div>
    </section>
  );
}

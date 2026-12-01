import { PAPER_NOW_CHIPS } from '../../data/paperData';

export function PaperPhilosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-32 border-y border-border relative overflow-hidden">
      <div className="section-watermark hidden md:block">I&apos;M</div>
      <div className="section-watermark flip">THE</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs text-primary tracking-[0.2em] mb-6">
              — TODAY AND TOMORROW
            </p>
            <h2 className="font-heading text-3xl md:text-5xl font-black tracking-tight leading-[1.2]">
              Build with intention,
              <br />
              engineer with AI,
              <br />
              ship within deadlines.
            </h2>
            <p className="text-muted-foreground text-base md:text-lg mt-6 leading-relaxed max-w-md">
              Every interface, every API, every ML model — is built for real-world impact. Focused on clean architecture, continuous learning, and shipping scalable web, mobile, and intelligent systems.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-border/60 shadow-sm p-6 md:p-8">
              <p className="font-mono text-xs text-muted-foreground/60 tracking-[0.2em] mb-4">
                CURRENTLY WORKING
              </p>
              <div className="flex flex-wrap gap-3">
                {PAPER_NOW_CHIPS.map((chip) => (
                  <span
                    key={chip}
                    className="px-4 py-2 border border-border/60 font-mono text-xs tracking-wide text-foreground/80 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300 rounded-full"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

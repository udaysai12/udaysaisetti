import { PAPER_KNOWLEDGE } from '../../data/paperData';

export function PaperKnowledge() {
  return (
    <section id="knowledge" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/60 to-background" />
      <div className="section-watermark">IOT</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-16">
          <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight">
            KNOWLEDGE <span className="text-primary">/</span>
          </h2>
          <p className="font-mono text-xs text-muted-foreground tracking-[0.2em] mt-4 md:mt-0">
            / SKILLS
          </p>
        </div>

        <div className="space-y-0 divide-y divide-border/50">
          {PAPER_KNOWLEDGE.map((item) => (
            <div
              key={item.num}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 md:py-10 hover:bg-white/[0.02] transition-colors px-4 -mx-4"
            >
              <div className="md:col-span-1">
                <span className="font-mono text-4xl md:text-5xl font-light text-foreground/[0.06] group-hover:text-primary/20 transition-colors">
                  {item.num}
                </span>
              </div>
              <div className="md:col-span-3">
                <h3 className="font-heading text-xl md:text-2xl font-bold group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-8">
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-2xl">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

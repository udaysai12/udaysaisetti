import { PAPER_INSIGHTS } from '../../data/paperData';

export function PaperInsights() {
  return (
    <section id="insights" className="py-24 md:py-32 relative overflow-hidden">
      <div className="section-watermark">#</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-16 text-center">
          LATEST INSIGHTS <span className="text-primary">/</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PAPER_INSIGHTS.map((item) => (
            <div
              key={item.title}
              className="group border border-border/40 p-6 hover:border-primary/40 transition-all hover:-translate-y-1"
            >
              <p className="font-mono text-[10px] text-primary/60 tracking-widest mb-3">
                {item.category}
              </p>
              <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
              <div className="mt-4 text-right">
                <span className="text-xs font-mono text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  → read more
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

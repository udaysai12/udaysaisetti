import { PAPER_TICKER_ITEMS } from '../../data/paperData';

export function PaperTicker() {
  const repeated = [...PAPER_TICKER_ITEMS, ...PAPER_TICKER_ITEMS];
  return (
    <div className="py-12 border-y border-border overflow-hidden">
      <div className="paper-marquee-track flex items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="font-mono text-xs tracking-[0.1em] text-muted-foreground/60 uppercase flex-shrink-0"
          >
            {item}
            <span className="ml-8 text-primary/30">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

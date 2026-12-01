import { STACK_TICKER, MAKER_TICKER } from '../../data/portfolioData';

function TickerTrack({ id, items }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="trk" id={id}>
      {repeated.map((item, idx) => (
        <span key={`${id}-${idx}`}>{item} </span>
      ))}
    </div>
  );
}

export function TickerBand() {
  return (
    <div className="ticker" aria-hidden="true">
      <TickerTrack id="trk1" items={STACK_TICKER} />
      <TickerTrack id="trk2" items={MAKER_TICKER} />
    </div>
  );
}

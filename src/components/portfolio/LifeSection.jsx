import { LIFE_ITEMS } from '../../data/lifeGridData';

const BLOCKS = [
  { rev: false, cols: [[LIFE_ITEMS[0]], [LIFE_ITEMS[1], LIFE_ITEMS[2]]] },
  { rev: true, cols: [[LIFE_ITEMS[3], LIFE_ITEMS[4]], [LIFE_ITEMS[5]]] },
  { rev: false, cols: [[LIFE_ITEMS[6]], [LIFE_ITEMS[7], LIFE_ITEMS[8]]] },
  { rev: true, cols: [[LIFE_ITEMS[9], LIFE_ITEMS[10]], [LIFE_ITEMS[11]]] },
  { rev: false, cols: [[LIFE_ITEMS[12]], [LIFE_ITEMS[13], LIFE_ITEMS[14]]] },
  { rev: true, cols: [[LIFE_ITEMS[15]], [LIFE_ITEMS[16]]] },
];

const DIRS = ['l', 't', 'r'];

function LifeCard({ item, dir }) {
  return (
    <figure className="media" data-b="img" data-l={item.file} data-dir={dir}>
      <img src={`/img/mylife/${item.file}`} alt={item.title} decoding="async" />
      <figcaption>
        <b>{item.title}</b>
        <span>{item.category}</span>
      </figcaption>
    </figure>
  );
}

export function LifeSection() {
  return (
    <section id="life" className="scene">
      <div className="ghost" aria-hidden="true">LIFE</div>
      <div className="wrap">
        <div className="s-head">
          <span className="mono" data-b="type" data-l="Scene">
            <b>Scene 06</b> — Web apps, mobile products, DevOps &amp; full-stack
          </span>
          <h2 className="s-title" data-b="type" data-l="Heading">
            My life <span className="sl">/</span>
          </h2>
        </div>

        <div className="life" id="life-grid">
          {BLOCKS.map((block, bIdx) => (
            <div key={bIdx} className={block.rev ? 'life-block rev' : 'life-block'}>
              {block.cols.map((colItems, cIdx) => (
                <div key={cIdx} className="col">
                  {colItems.map((item, k) => (
                    <LifeCard key={item.file} item={item} dir={DIRS[(bIdx + cIdx + k) % 3]} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

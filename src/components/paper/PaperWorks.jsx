import { LIFE_ITEMS } from '../../data/lifeGridData';

const BLOCKS = [
  { rev: false, cols: [[LIFE_ITEMS[0]], [LIFE_ITEMS[1], LIFE_ITEMS[2]]] },
  { rev: true, cols: [[LIFE_ITEMS[3], LIFE_ITEMS[4]], [LIFE_ITEMS[5]]] },
  { rev: false, cols: [[LIFE_ITEMS[6]], [LIFE_ITEMS[7], LIFE_ITEMS[8]]] },
  { rev: true, cols: [[LIFE_ITEMS[9], LIFE_ITEMS[10]], [LIFE_ITEMS[11]]] },
  { rev: false, cols: [[LIFE_ITEMS[12]], [LIFE_ITEMS[13], LIFE_ITEMS[14]]] },
  { rev: true, cols: [[LIFE_ITEMS[15]], [LIFE_ITEMS[16]]] },
];

function WorkCard({ item }) {
  return (
    <div className="work-item">
      <img src={`/img/mylife/${item.file}`} alt={item.title} className="work-img" decoding="async" />
      <div className="work-overlay">
        <div className="work-info">
          <h3 className="work-title">{item.title}</h3>
          <p className="work-category">{item.paperCat}</p>
        </div>
      </div>
    </div>
  );
}

export function PaperWorks() {
  return (
    <section id="my-works" className="py-24 md:py-32 relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-4 text-center">
          MY LIFE <span className="text-primary">/</span>
        </h2>
        <p className="subtitle font-mono text-xs text-muted-foreground tracking-[0.15em] mb-16 text-center">
          WEB APPS, MOBILE PRODUCTS, DEVOPS &amp; FULL-STACK DELIVERIES
        </p>

        <div className="works-grid">
          {BLOCKS.map((block, bIdx) => (
            <div key={bIdx} className={block.rev ? 'works-block rev' : 'works-block'}>
              {block.cols.map((colItems, cIdx) => (
                <div key={cIdx} className="works-col">
                  {colItems.map((item) => (
                    <WorkCard key={item.file} item={item} />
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

import { KNOWLEDGE_ITEMS } from '../../data/portfolioData';

export function KnowledgeSection() {
  return (
    <section id="knowledge">
      <div className="kn-stage">
        <div className="kn-head wrap">
          <div className="s-head">
            <span className="mono" data-b="type" data-l="Scene">
              <b>Scene 03</b> — Skills
            </span>
            <h2 className="s-title" data-b="type" data-l="Heading">
              Knowledge <span className="sl">/</span>
            </h2>
          </div>
        </div>

        <div id="knSlides">
          {KNOWLEDGE_ITEMS.map((item, i) => (
            <article key={item.tag} className="kn-slide">
              <div className="kn-num" aria-hidden="true">0{i + 1}</div>
              <div className="mono">(0{i + 1}) {item.tag}</div>
              <h3>{item.title}</h3>
              <p data-b="words" data-l={item.tag} data-manual="true">
                {item.desc}
              </p>
            </article>
          ))}
        </div>

        <div className="kn-count">
          <span id="knNow">01</span>
          <small> / 07</small>
        </div>
        <div className="kn-bar">
          <i />
        </div>
      </div>
    </section>
  );
}

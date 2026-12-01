import { AREAS_OF_INTEREST, EDUCATION } from '../../data/portfolioData';

export function AboutSection() {
  return (
    <section id="about" className="scene">
      <div className="ghost" aria-hidden="true">USS</div>
      <div className="wrap">
        <div className="s-head">
          <span className="mono" data-b="type" data-l="Scene">
            <b>Scene 02</b> — About
          </span>
          <h2 className="s-title" data-b="type" data-l="Heading">
            Who am I <span className="sl">/</span>
          </h2>
        </div>

        <div className="about">
          <div>
            <figure className="media" data-b="img" data-l="Photo">
              <img src="/img/iam.png" alt="Uday Sai Setti workspace" loading="lazy" />
            </figure>
            <div className="cap mono">
              <span>Fig. 01</span>
              <span>Full Stack, Mobile &amp; AI/ML</span>
            </div>
          </div>
          <div className="bio">
            <p data-b="words" data-l="Bio">
              <span className="k">(me)</span>Full Stack Developer, Mobile Developer, and AI/ML Engineer specializing in Next.js, NestJS, MERN stack, Flutter, and React Native apps across healthcare, education, and e-commerce.
            </p>
            <p data-b="words" data-l="Bio">
              <span className="k">(about)</span>Proficient in Next.js, NestJS, Flutter, React Native, Python, PyTorch, TensorFlow, and LangChain with hands-on DevOps CI/CD pipelines. Proven track record shipping multi-platform &amp; AI products within tight deadlines.
            </p>
          </div>
        </div>

        <div className="cols2">
          <div>
            <h3 className="h3m mono" data-b="type" data-l="Label">/ Areas of Interest</h3>
            {AREAS_OF_INTEREST.map((item) => (
              <div key={item.name} className="row" data-b="frame" data-l={item.name}>
                <span>{item.name}</span>
                <span className="mono">
                  <b>{item.num}</b>
                  {item.level}
                </span>
              </div>
            ))}
          </div>
          <div>
            <h3 className="h3m mono" data-b="type" data-l="Label">/ Background</h3>
            {EDUCATION.map((edu) => (
              <div key={edu.key} className="uni" data-b="frame" data-l={edu.key}>
                {edu.logo ? (
                  <img src={edu.logo} alt={edu.alt} loading="lazy" />
                ) : (
                  <div className="uni-badge mono">{edu.badge}</div>
                )}
                <div>
                  <span className="mono">{edu.label}</span>
                  <div className="t">{edu.school}</div>
                  <div className="s">{edu.detail}</div>
                  {edu.summary && <div className="s uni-sub">{edu.summary}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

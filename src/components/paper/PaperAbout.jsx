import { AREAS_OF_INTEREST, EDUCATION } from '../../data/portfolioData';

export function PaperAbout() {
  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      <div className="section-watermark">USS</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight">
          WHO AM I <span className="text-primary">/</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12 md:mt-16">
          <div className="about-photo relative overflow-hidden aspect-[16/9]">
            <img src="/img/iam.png" alt="Technical workspace" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 to-transparent" />
          </div>

          <div className="space-y-8">
            <div>
              <p className="font-mono text-xs text-primary tracking-[0.15em] mb-3">(me)</p>
              <p className="text-foreground/90 leading-relaxed">
                Full Stack Developer, Mobile Developer, and AI/ML Engineer specializing in Next.js, NestJS, MERN stack, Flutter, and React Native mobile applications across healthcare, education, and e-commerce.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-primary tracking-[0.15em] mb-3">(about)</p>
              <p className="text-foreground/90 leading-relaxed">
                Proficient in Next.js, NestJS, Flutter, React Native, Python, PyTorch, TensorFlow, Scikit-Learn, and LangChain with hands-on DevOps and CI/CD pipelines for scalable production delivery.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs text-primary tracking-[0.15em] mb-3">(engineering &amp; impact)</p>
              <p className="text-foreground/90 leading-relaxed">
                Building web, cross-platform mobile, and AI/ML-powered systems end-to-end — shipping Errand LearnHub in 27 days, Infludot across iOS &amp; web in 48 days, and Dentoji in 53 days.
              </p>
            </div>
          </div>
        </div>

        <div className="my-16 md:my-20 h-px bg-border" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-8">/ AREAS OF INTEREST</h3>
            <div className="space-y-4">
              {AREAS_OF_INTEREST.map((item) => (
                <div key={item.name} className="flex items-baseline gap-4 group">
                  <span className="font-mono text-xs text-muted-foreground/50">({item.num})</span>
                  <span className="font-heading text-lg font-medium group-hover:text-primary transition-colors">
                    {item.name}
                  </span>
                  <span className="flex-1 border-b border-dotted border-border/50" />
                  <span className="font-mono text-xs text-muted-foreground">{item.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-8">/ BACKGROUND</h3>
            <div className="space-y-6">
              {EDUCATION.map((edu) => (
                <div key={edu.key} className="border-l border-border pl-6 py-2 hover:border-primary transition-colors">
                  <div className="flex items-start gap-4">
                    {edu.logo && (
                      <img
                        src={edu.logo}
                        alt={edu.alt}
                        className="w-12 h-12 object-contain shrink-0 mt-1"
                        loading="lazy"
                      />
                    )}
                    <div>
                      <p className="font-mono text-xs text-muted-foreground/50 mb-1">
                        {edu.label}
                      </p>
                      <p className="font-heading text-lg font-semibold">{edu.school}</p>
                      <p className="font-mono text-xs text-primary mt-1">{edu.detail}</p>
                      {edu.summary && (
                        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{edu.summary}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

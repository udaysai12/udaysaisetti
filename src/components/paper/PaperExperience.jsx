import { JOBS, CERTIFICATIONS } from '../../data/portfolioData';
import { PAPER_SOFT_SKILLS } from '../../data/paperData';

export function PaperExperience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/60 to-background" />
      <div className="section-watermark flip">TRY</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-16">
          EXPERIENCE <span className="text-primary">/</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-8">/ WORK</h3>
            <div className="paper-exp-list space-y-0 divide-y divide-border/50">
              {JOBS.map((job) => (
                <div
                  key={`${job.role}-${job.org}`}
                  className="py-6 group hover:bg-white/[0.02] px-4 -mx-4 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div>
                      <p className="font-heading text-lg md:text-xl font-semibold group-hover:text-primary transition-colors">
                        {job.role}
                      </p>
                      <p className="text-sm text-muted-foreground mt-1">{job.org}</p>
                    </div>
                    <span
                      className={`font-mono text-[11px] tracking-[0.12em] uppercase border px-2.5 py-1 whitespace-nowrap self-start shrink-0 ${
                        job.self
                          ? 'text-primary border-primary/50 bg-primary/5 font-semibold'
                          : 'text-foreground/75 border-border font-medium'
                      }`}
                    >
                      {job.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-8">/ SOFT SKILLS</h3>
            <div className="paper-soft-skills flex flex-wrap gap-3">
              {PAPER_SOFT_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="font-mono text-xs tracking-[0.05em] text-muted-foreground border border-border px-4 py-2 hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-8">/ RESPONSIBILITIES &amp; HIGHLIGHTS</h3>
          <div className="paper-certs-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-3 py-3 px-4 border-l border-border/50 hover:border-primary transition-colors group"
              >
                <span className="w-1.5 h-1.5 bg-primary/30 group-hover:bg-primary transition-colors flex-shrink-0" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

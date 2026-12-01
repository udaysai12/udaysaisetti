import { LinkedInIcon, GitHubIcon, MailIcon } from './PaperIcons';

const NAME_ROWS = ['UDAY SAI', 'SETTI'];

export function PaperHero() {
  return (
    <section id="home" className="min-h-screen relative flex flex-col justify-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0, 0, 0, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 w-full pt-28 pb-16 md:py-0 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-center">
            <p className="font-mono text-xs tracking-[0.2em] text-primary mb-5">
              [ FULL STACK / MOBILE DEVELOPER / AI &amp; ML ]
            </p>
            <div className="space-y-1">
              {NAME_ROWS.map((row) => (
                <div key={row} className="flex overflow-hidden py-[0.03em]">
                  {[...row].map((ch, idx) => (
                    <span
                      key={`${row}-${idx}`}
                      className="hero-letter font-heading text-[clamp(2.75rem,7.2vw,6.75rem)] font-black leading-[0.94] tracking-[-0.025em] text-foreground"
                    >
                      {ch === ' ' ? '\u00A0' : ch}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-7 max-w-lg">
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
                Result-oriented Full Stack &amp; Mobile Developer and AI/ML Engineer specializing in Next.js, NestJS, MERN stack, Flutter &amp; React Native mobile apps, and intelligent ML workflows.
              </p>
            </div>
            <div className="hero-actions mt-7 flex items-center gap-6">
              <a
                href="/img/setti_udaysai_reddy.pdf"
                download
                className="group flex items-center gap-3 bg-foreground text-background px-6 py-3 font-mono text-xs tracking-[0.15em] uppercase hover:bg-primary hover:text-white transition-all"
              >
                Get CV
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
              <div className="flex items-center gap-4">
                <a href="https://www.linkedin.com/in/uday-sai-setti-a24332275/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <LinkedInIcon />
                </a>
                <a href="https://github.com/udaysai12" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <GitHubIcon />
                </a>
                <a href="mailto:udaysaisetti@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  <MailIcon />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-portrait lg:col-span-5 xl:col-span-5 relative">
            <div className="relative max-w-[420px] mx-auto lg:ml-auto">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/img/me2.png"
                  alt="Uday Sai Setti"
                  className="w-full h-full object-cover object-bottom grayscale contrast-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="mt-2 text-right font-mono text-[10px] text-muted-foreground/50 tracking-widest">
                USS_2026
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-arrow absolute bottom-6 left-1/2 -translate-x-1/2">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
          <path d="M12 5v14" />
          <path d="m19 12-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

import { HOBBIES } from '../../data/portfolioData';
import { PAPER_CONTACT_LINKS } from '../../data/paperData';
import {
  GitHubIcon,
  LinkedInIcon,
  InstagramIcon,
  GlobeIcon,
  MailIcon,
  ExternalLinkIcon,
} from './PaperIcons';

const ICON_MAP = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  website: GlobeIcon,
  email: MailIcon,
};

export function PaperContact() {
  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="section-watermark flip">ME</div>
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 relative z-10">
        <h2 className="font-heading text-4xl md:text-6xl font-black tracking-tight mb-4">
          LET&apos;S CONNECT <span className="text-primary">/</span>
        </h2>
        <p className="subtitle font-mono text-xs text-muted-foreground tracking-[0.15em] mb-16">
          OPEN TO OPPORTUNITIES WORLDWIDE
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="paper-contact-links space-y-0 divide-y divide-border/50">
            {PAPER_CONTACT_LINKS.map((item) => {
              const Icon = ICON_MAP[item.key];
              return (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-5 group hover:bg-white/[0.02] px-4 -mx-4 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <Icon className="text-muted-foreground group-hover:text-primary transition-colors" />
                    <div>
                      <p className="font-heading text-sm font-semibold group-hover:text-primary transition-colors">
                        {item.label}
                      </p>
                      <p className="font-mono text-xs text-muted-foreground">{item.handle}</p>
                    </div>
                  </div>
                  <ExternalLinkIcon className="text-muted-foreground/30 group-hover:text-primary transition-colors" />
                </a>
              );
            })}
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.2em] text-muted-foreground mb-6">/ AREAS OF INTEREST</h3>
            <div className="paper-hobbies flex flex-wrap gap-3">
              {HOBBIES.map((hobby) => (
                <span
                  key={hobby}
                  className="font-mono text-xs tracking-[0.05em] text-muted-foreground border border-border px-4 py-2 hover:border-primary/40 hover:text-primary transition-colors"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

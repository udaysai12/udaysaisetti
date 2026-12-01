import { CONTACT_LINKS, HOBBIES } from '../../data/portfolioData';

export function ContactSection() {
  return (
    <section id="contact" className="scene">
      <div className="ghost" aria-hidden="true">ME</div>
      <div className="wrap">
        <div className="s-head">
          <span className="mono" data-b="type" data-l="Scene">
            <b>Scene 07</b> — Open to opportunities worldwide
          </span>
          <h2 className="s-title" data-b="type" data-l="Heading">
            Let&apos;s connect <span className="sl">/</span>
          </h2>
        </div>

        <a className="big-mail" href="mailto:udaysaisetti@gmail.com" data-b="type" data-l="Email">
          udaysaisetti@gmail.com
        </a>

        <div className="links">
          <div>
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                className="lnk"
                href={link.href}
                target={link.href.startsWith('tel:') ? undefined : '_blank'}
                rel={link.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                data-b="frame"
                data-l={link.label}
              >
                <span>{link.label}</span>
                <span className="mono">{link.handle}</span>
              </a>
            ))}
          </div>
          <div>
            <h3 className="h3m mono" data-b="type" data-l="Label">/ Areas of Interest</h3>
            <div className="chips" data-b="pop" data-l="Interests">
              {HOBBIES.map((hobby) => (
                <span key={hobby}>{hobby}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

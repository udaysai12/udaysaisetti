import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PAPER_NAV_LINKS } from '../../data/paperData';

export function PaperNavbar() {
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScroll = 0;
    const onScroll = () => {
      const curr = window.pageYOffset;
      setHidden(curr > lastScroll && curr > 40);
      lastScroll = curr;
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 opacity-0 translate-y-full z-50 transition-all duration-500 bg-background/90 backdrop-blur-xl border-b border-border shadow-sm ${
        hidden ? 'hidden-scroll' : ''
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-mono text-xs tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
        >
          FULL STACK · MOBILE · AI/ML
        </Link>

        <ul
          className={
            mobileOpen
              ? 'flex flex-col absolute top-full left-0 right-0 bg-background/90 backdrop-blur-lg p-6 gap-4 border-b border-border z-50 md:static md:flex-row md:p-0 md:border-0 md:bg-transparent md:gap-8'
              : 'hidden md:flex items-center gap-8'
          }
        >
          {PAPER_NAV_LINKS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                className="font-mono text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors duration-300 relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <Link
              to="/"
              className="font-mono text-xs tracking-[0.15em] uppercase text-primary hover:text-foreground transition-colors"
            >
              Build Mode ↗
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-foreground z-50"
          style={{ padding: '10px' }}
          aria-label="Toggle Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>
    </nav>
  );
}

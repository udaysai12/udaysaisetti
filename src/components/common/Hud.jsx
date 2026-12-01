import { Link } from 'react-router-dom';
import { NAV_LINKS } from '../../data/portfolioData';

export function Hud({ statusRef, dotRef }) {
  return (
    <>
      <div className="progress" />
      <header className="hud">
        <a href="#home" className="logo">USS/BUILD</a>
        <div className="status">
          <i ref={dotRef} />
          <span id="status" ref={statusRef}>standby</span>
        </div>
        <nav>
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <span className="pct" id="pct">0%</span>
        <Link to="/about-me" className="paper">Full About Me ↗</Link>
      </header>
    </>
  );
}

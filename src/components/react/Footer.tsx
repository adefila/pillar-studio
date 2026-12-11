import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { motion, useScroll } from 'motion/react';
import { glassImage } from '../../scripts/glass';
import './footer.css';

// Placeholder links and email: replace with the real ones.
const columns = [
  {
    title: 'Index',
    links: [
      ['Work', '/work'],
      ['Services', '/services'],
      ['Process', '/process'],
      ['Pricing', '/pricing'],
      ['About', '/about'],
      ['Insights', '/insights'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      ['LinkedIn', '#'],
      ['Instagram', '#'],
      ['X', '#'],
      ['Dribbble', '#'],
    ],
  },
];

function BackToTop() {
  const { scrollYProgress } = useScroll();
  return (
    <button
      className="ft-top-btn"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="#34302c" strokeWidth="2" />
        <motion.circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="#de542d"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength: scrollYProgress, rotate: -90, transformOrigin: '24px 24px' }}
        />
        <path d="M24 31V17M17.5 23.5 24 17l6.5 6.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

function StudioTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="ft-time">
      <i className="ft-live" />
      UK time {time || '--:--'}
    </span>
  );
}

export default function Footer({ children }: { children?: ReactNode }) {
  const year = new Date().getFullYear();
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (cv.current && host.current) glassImage(cv.current, host.current);
  }, []);
  return (
    <div className="ft" ref={host}>
      <canvas className="ft-photo" ref={cv} data-glass="/photos/footer.webp" aria-hidden="true" />
      <div className="ft-wash" aria-hidden="true" />
      {children}
      <div className="container ft-main">
        <div className="ft-lead">
          <img src="/brand/logo-white.png" alt="Pillar Studio" height="34" />
          <p className="ft-blurb">Strong foundations for the web. We design and build fast, lasting websites for studios, clinics and ambitious small businesses.</p>
        </div>

        <div className="ft-cols">
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href}>
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="container">
      </div>

      <div className="container ft-bottom">
        <span>© {year} Pillar Studio</span>
        <StudioTime />
        <BackToTop />
      </div>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import './process.css';

// Placeholder timings: edit to match the real way you run projects.
const steps: { title: string; text: string; get: string; time: string; photo: string; tint: string; bg: string; fg: string; pill: string; pillFg: string }[] = [
  { title: 'Listen', get: 'A one-page brief and a clear goal', text: 'A short call and a written brief. We learn the business, the customer and what a win looks like.', time: 'Week 1', photo: '/photos/proc-1.webp', tint: '#de542d', bg: '#e5dccb', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Design', get: 'Page layouts you approve before we build', text: 'Layouts for the key pages, reviewed with you before any code is written.', time: 'Weeks 1 to 2', photo: '/photos/proc-2.webp', tint: '#de542d', bg: '#14110f', fg: '#ffffff', pill: '#de542d', pillFg: '#14110f' },
  { title: 'Build', get: 'A working site to review every Thursday', text: 'We build it, test it on real devices and load in your content. You see progress every Thursday.', time: 'Weeks 2 to 3', photo: '/photos/proc-3.webp', tint: '#f6f2ea', bg: '#de542d', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Launch', get: 'A live site and a short editing video', text: 'Go-live checks, redirects, analytics and a handover so your team can edit with confidence.', time: 'Week 3', photo: '/photos/proc-4.webp', tint: '#e5dccb', bg: '#b9411f', fg: '#ffffff', pill: '#f6f2ea', pillFg: '#14110f' },
];

// Flutes sit on the two shaft sections (segments 1 and 2)
const flutes = (y: number, h: number) =>
  [1, 2, 3, 4, 5].map((k) => <line key={k} x1={48 + (144 * k) / 6} x2={48 + (144 * k) / 6} y1={y + 6} y2={y + h - 6} className="pb-flute" />);

// The project goes up like a pillar: each step raises the next part of it.
export default function ProcessCards() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const seg = (i: number) => (i <= active ? 'pb-seg on' : 'pb-seg');

  return (
    <div className="pb">
      <aside className="pb-pillar" aria-hidden="true">
        <svg viewBox="0 0 240 640" width="240" height="640">
          <g className={seg(0)}>
            <rect x="10" y="586" width="220" height="34" rx="4" />
            <rect x="28" y="556" width="184" height="30" rx="15" />
          </g>
          <g className={seg(1)}>
            <rect x="48" y="336" width="144" height="220" />
            {flutes(336, 220)}
          </g>
          <g className={seg(2)}>
            <rect x="48" y="136" width="144" height="200" />
            {flutes(136, 200)}
          </g>
          <g className={seg(3)}>
            <path d="M48 136 28 100h184l-20 36Z" />
            <rect x="10" y="62" width="220" height="38" rx="4" />
          </g>
        </svg>
      </aside>

      <ol className="pb-steps">
        {steps.map((s, i) => (
          <li
            key={s.title}
            ref={(el) => { refs.current[i] = el; }}
            data-i={i}
            className={`pb-step${i === active ? ' is-active' : ''}`}
            style={{ ['--bg' as string]: s.bg, ['--fg' as string]: s.fg, ['--pill' as string]: s.pill, ['--pillfg' as string]: s.pillFg }}
          >
            <div className="pb-text">
              <span className="pb-num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>
                {s.text}
                <span className="pb-get">
                  <b>You get</b> {s.get}
                </span>
              </p>
              <span className="pb-time">{s.time}</span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

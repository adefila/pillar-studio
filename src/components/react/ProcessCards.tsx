import { useEffect, useRef, useState } from 'react';
import SwipeArrows from './SwipeArrows';
import { motion, useMotionValue, useMotionValueEvent, useTransform } from 'motion/react';
import './process.css';

// Placeholder timings: edit to match the real way you run projects.
const steps: { title: string; text: string; get: string; time: string; photo: string; tint: string; bg: string; fg: string; pill: string; pillFg: string }[] = [
  { title: 'Listen', get: 'A one-page brief and a clear goal', text: 'A short call and a written brief. We learn the business, the customer and what a win looks like.', time: 'Week 1', photo: '/photos/proc-1.webp', tint: '#de542d', bg: '#e5dccb', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Design', get: 'Page layouts you approve before we build', text: 'Layouts for the key pages, reviewed with you before any code is written.', time: 'Weeks 1 to 2', photo: '/photos/proc-2.webp', tint: '#de542d', bg: '#14110f', fg: '#ffffff', pill: '#de542d', pillFg: '#14110f' },
  { title: 'Build', get: 'A working site to review every Thursday', text: 'We build it, test it on real devices and load in your content. You see progress every Thursday.', time: 'Weeks 2 to 3', photo: '/photos/proc-3.webp', tint: '#ffffff', bg: '#de542d', fg: '#14110f', pill: '#14110f', pillFg: '#ffffff' },
  { title: 'Launch', get: 'A live site and a short editing video', text: 'Go-live checks, redirects, analytics and a handover so your team can edit with confidence.', time: 'Week 3', photo: '/photos/proc-4.webp', tint: '#e5dccb', bg: '#b9411f', fg: '#ffffff', pill: '#ffffff', pillFg: '#14110f' },
];


// A horizontal timeline: scrolling down slides the project along its beam, one step at a time.
export default function ProcessCards() {
  const outer = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [max, setMax] = useState(0);
  const [wide, setWide] = useState(true);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const measure = () => {
      setWide(innerWidth > 860);
      if (view.current && track.current) setMax(Math.max(0, track.current.scrollWidth - view.current.clientWidth));
    };
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, []);

  const scrollYProgress = useMotionValue(0);
  const stick = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => {
      const o = outer.current;
      const s = stick.current;
      if (!o || !s) return;
      const top = parseFloat(getComputedStyle(s).top) || 0;
      const dist = o.offsetHeight - s.offsetHeight;
      const p = dist > 0 ? (top - o.getBoundingClientRect().top) / dist : 0;
      scrollYProgress.set(Math.min(1, Math.max(0, p)));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [scrollYProgress]);
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -max], { clamp: true });
  const beam = useTransform(scrollYProgress, [0.04, 0.96], [0, 1], { clamp: true });
  useMotionValueEvent(scrollYProgress, 'change', (v) => wide && setActive(Math.min(steps.length - 1, Math.max(0, Math.round(v * (steps.length - 1))))));

  return (
    <div className="tl" ref={outer}>
      <div className="tl-stick" ref={stick}>
        <div className="tl-count" aria-hidden="true">
          <b>0{active + 1}</b> / 0{steps.length}
        </div>
        <div
          className="tl-view"
          ref={view}
          onScroll={(e) => {
            if (wide) return;
            const el = e.currentTarget;
            const first = el.querySelector<HTMLElement>('.tl-step');
            if (!first) return;
            const i = Math.round(el.scrollLeft / (first.offsetWidth + 8));
            setActive(Math.min(steps.length - 1, Math.max(0, i)));
          }}
        >
          <div className="tl-beam" aria-hidden="true">
            <motion.i style={{ scaleX: wide ? beam : 1 }} />
          </div>
          <motion.ol className="tl-track" ref={track} style={{ x: wide ? x : 0 }}>
            {steps.map((s, i) => (
              <li key={s.title} className={`tl-step${i <= active ? ' on' : ''}${i === active ? ' now' : ''}`}>
                <span className="tl-node" aria-hidden="true" />
                <div className="tl-box">
                  <span className="tl-num">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <p className="tl-get">
                    <b>You get</b>
                    {s.get}
                  </p>
                  <span className="tl-time">{s.time}</span>
                </div>
              </li>
            ))}
          </motion.ol>
        </div>
        <SwipeArrows target={view} kind="tl" />
      </div>
    </div>
  );
}

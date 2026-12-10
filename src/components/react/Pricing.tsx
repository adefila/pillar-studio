import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'motion/react';
import GlassPhoto from './GlassPhoto';
import './pricing.css';

// Placeholder plans and prices: replace with your real offers.
// Three pillars of different heights, rising from one baseline.
const plans = [
  {
    id: 'landing',
    name: 'Landing page',
    time: '1 week',
    price: 2500,
    prefix: 'One-off',
    suffix: 'Fixed price for one page',
    blurb: 'One focused page that explains your offer and gets people to call.',
    includes: ['Copy direction and page structure', 'Custom design in your brand', 'Fast build with a simple editor', 'One round of changes'],
    bg: '#14110f',
    fg: '#ffffff',
    btn: ['#de542d', '#14110f', '#14110f', '#ffffff', '#ffffff', '#14110f'],
    photo: '/photos/plan-1.webp',
    tint: '#de542d',
    artH: 200,
  },
  {
    id: 'site',
    name: 'Full website',
    time: '3 weeks',
    price: 4000,
    prefix: 'From',
    suffix: 'Fixed after the first call',
    blurb: 'A complete site, from strategy to launch, built to be updated by your own team.',
    includes: ['Strategy, sitemap and copy direction', 'Design for every key page', 'Fast build, SEO and speed tuned', 'Two rounds of changes per stage', 'Handover and a month of check-ins'],
    bg: '#de542d',
    fg: '#14110f',
    btn: ['#14110f', '#ffffff', '#de542d', '#ffffff', '#f6f2ea', '#14110f'],
    photo: '/photos/plan-2.webp',
    tint: '#e5dccb',
    artH: 200,
    pick: true,
  },
  {
    id: 'partner',
    name: 'Monthly partner',
    time: 'Ongoing',
    price: 1800,
    prefix: 'Monthly',
    suffix: "Cancel with a month's notice",
    blurb: 'A small team on call after launch: updates, new pages and speed checks.',
    includes: ['Reserved studio days each month', 'One point of contact', 'Weekly Thursday review', 'New pages and campaign work'],
    bg: '#e5dccb',
    fg: '#14110f',
    btn: ['#de542d', '#14110f', '#14110f', '#ffffff', '#14110f', '#ffffff'],
    photo: '/photos/plan-3.webp',
    tint: '#de542d',
    artH: 200,
  },
] as const;

function Price({ value, go }: { value: number; go: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) return;
    const c = animate(0, value, { duration: 1.4, ease: [0.2, 0.8, 0.2, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [go, value]);
  return <>{n.toLocaleString('en-US')}</>;
}

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

  return (
    <div className="pricing" ref={ref}>
      {plans.map((p, i) => (
        <motion.article
          key={p.id}
          className="plan"
          style={{ background: p.bg, color: p.fg }}
          initial={{ opacity: 0, y: 70 }}
          animate={seen ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="plan-art" style={{ height: p.artH }}>
            <GlassPhoto src={p.photo} tint={p.tint} />
          </div>

          <div className="plan-body">
            <h3>{p.name}</h3>
            <div className="plan-figure">
              <span className="plan-pre">{p.prefix}</span>
              <p className="plan-price">
                <span className="cur">$</span>
                <Price value={p.price} go={seen} />
              </p>
              <span className="plan-suffix">{p.suffix}</span>
            </div>
            <p className="plan-blurb">{p.blurb}</p>

            <ul>
              {p.includes.map((item) => (
                <li key={item}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <a href="#contact" className="pricing-cta" style={{ '--cta-bg': p.btn[0], '--cta-fg': p.btn[1], '--cta-dot': p.btn[2], '--cta-arrow': p.btn[3], '--cta-flood': p.btn[4], '--cta-hover-fg': p.btn[5] } as React.CSSProperties}>
              Start with this
              <span className="pricing-arr">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  );
}

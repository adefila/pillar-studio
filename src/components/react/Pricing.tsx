import SwipeArrows from './SwipeArrows';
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
    btn: ['#efe9dc', '#14110f', '#de542d', '#14110f', '#14110f', '#ffffff'],
    photo: '/photos/plan-1.webp',
    tint: '#de542d',
    artH: 112,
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
    btn: ['#cc4a22', '#ffffff', '#14110f', '#ffffff', '#14110f', '#ffffff'],
    photo: '/photos/plan-2.webp',
    tint: '#e5dccb',
    artH: 112,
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
    bg: '#c9bda4',
    btn: ['#efe9dc', '#14110f', '#de542d', '#14110f', '#14110f', '#ffffff'],
    photo: '/photos/plan-3.webp',
    tint: '#de542d',
    artH: 112,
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

const needFor: Record<string, string> = {
  landing: 'New website',
  site: 'New website',
  partner: 'Website care',
};
const budgetFor: Record<string, string> = {
  landing: 'Landing page, from $2,500',
  site: 'Full website, from $4,000',
  partner: 'Monthly partner, $1,800 a month',
};

export default function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });

  return (
    <>
    <div className="pricing" ref={ref}>
      {plans.map((p, i) => (
        <motion.article
          key={p.id}
          className={`plan${'pick' in p && p.pick ? ' plan-pick' : ''}`}
          
          initial={{ opacity: 0 }}
          animate={seen ? { opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="plan-art" style={{ height: p.artH }}>
            <GlassPhoto src={p.photo} tint={p.tint} />
          </div>

          <div className="plan-card">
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
            <p className="plan-incl">A reply within one working day. A progress note every Thursday. Your first call is free.</p>

            <a href="#contact" data-budget={budgetFor[p.id]} data-need={needFor[p.id]} className="pricing-cta" style={{ '--cta-bg': p.btn[0], '--cta-fg': p.btn[1], '--cta-dot': p.btn[2], '--cta-arrow': p.btn[3], '--cta-flood': p.btn[4], '--cta-hover-fg': p.btn[5] } as React.CSSProperties}>
              Book a free call
              <span className="pricing-arr">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </span>
            </a>

            <ul>
              {p.includes.map((item) => (
                <li key={item}>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m4 12.5 5 5L20 6.5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.article>
      ))}
    </div>
    <SwipeArrows target={ref} kind="pr" />
    </>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Monument from './Monument';
import './services.css';

// Placeholder scope and timings: edit to the real offer.
const items = [
  {
    title: 'Website design',
    text: 'Strategy, copy direction and custom layouts built around your offer, with one clear path to a booked call.',
    time: 'Two to three weeks',
    scene: 'design',
    bg: '#de542d',
    fg: '#14110f',
    icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  },
  {
    title: 'No-code and custom builds',
    text: 'Built no-code or coded from scratch, whichever suits you. Fast, accessible, SEO-ready, and yours to edit without us.',
    time: 'Two to three weeks',
    scene: 'code',
    bg: '#ffffff',
    fg: '#14110f',
    icon: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  },
  {
    title: 'Brand identity',
    text: 'Logo, colour and type systems that make everything after it feel consistent and look expensive.',
    time: 'Three to five weeks',
    scene: 'brand',
    bg: '#b9411f',
    fg: '#ffffff',
    icon: '<circle cx="8" cy="8" r="5"/><rect x="12" y="12" width="9" height="9" rx="1.5"/>',
  },
  {
    title: 'Care and growth',
    text: 'Monthly updates, speed checks and small improvements once you are live, from the same small team.',
    time: 'Ongoing',
    scene: 'care',
    bg: '#e5dccb',
    fg: '#14110f',
    icon: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  },
] as const;

const ease = [0.2, 0.8, 0.2, 1] as const;

export default function ServicesPanels() {
  const [active, setActive] = useState(0);

  return (
    <div className="sp" onMouseLeave={() => undefined}>
      {items.map((s, i) => {
        const on = i === active;
        return (
          <motion.article
            key={s.title}
            className="sp-panel"
            tabIndex={0}
            aria-label={s.title}
            initial={false}
            animate={{ flexGrow: on ? 4.4 : 1 }}
            transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            style={{ background: s.bg, color: s.fg }}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
          >
            <motion.div
              className="sp-art"
              initial={false}
              animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 1.06 }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              <Monument name={s.scene} />
            </motion.div>

            <span className="sp-icon" style={{ background: s.fg, color: s.bg }}>
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                dangerouslySetInnerHTML={{ __html: s.icon }}
              />
            </span>

            <motion.h3
              className="sp-vert"
              aria-hidden="true"
              initial={false}
              animate={{ opacity: on ? 0 : 1 }}
              transition={{ duration: on ? 0.2 : 0.5, delay: on ? 0 : 0.35 }}
            >
              {s.title}
            </motion.h3>

            <AnimatePresence>
              {on && (
                <motion.div
                  className="sp-card"
                  initial={{ clipPath: 'polygon(24px 100%, 100% 100%, 100% 100%, 0px 100%, 0px 100%)' }}
                  animate={{ clipPath: 'polygon(24px 0%, 100% 0%, 100% 100%, 0px 100%, 0px 24px)', transition: { duration: 0.75, ease, delay: 0.45 } }}
                  exit={{ clipPath: 'polygon(24px 100%, 100% 100%, 100% 100%, 0px 100%, 0px 100%)', transition: { duration: 0.3, ease } }}
                >
                  {[<h3 key="h">{s.title}</h3>, <p key="p">{s.text}</p>, <span key="t" className="sp-time">{s.time}</span>].map((el, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 22 }}
                      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.7 + i * 0.09 } }}
                      exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    >
                      {el}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.article>
        );
      })}
    </div>
  );
}

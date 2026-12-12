import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './faq.css';
import { groups } from '../../data/faq';


const ease = [0.2, 0.8, 0.2, 1] as const;

export default function FaqTabs({ initial = 'process' }: { initial?: string }) {
  const [tab, setTab] = useState(Math.max(0, groups.findIndex((g) => g.id === initial)));
  const [open, setOpen] = useState<number | null>(0);
  const group = groups[tab];

  const pick = (i: number) => {
    setTab(i);
    setOpen(0);
  };

  return (
    <div className="faq-wrap">
      <div className="faq-tabs" role="tablist" aria-label="Question categories">
        {groups.map((g, i) => (
          <button
            key={g.id}
            role="tab"
            id={`faq-tab-${g.id}`}
            aria-selected={i === tab}
            aria-controls="faq-panel"
            className={`faq-tab${i === tab ? ' is-active' : ''}`}
            onClick={() => pick(i)}
          >
            {i === tab && (
              <motion.span
                layoutId="faq-tab-pill"
                className="faq-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="faq-tab-label">{g.label}</span>
            <span className="faq-tab-count">{g.items.length}</span>
          </button>
        ))}
      </div>

      <div id="faq-panel" role="tabpanel" aria-labelledby={`faq-tab-${group.id}`} className="faq-panel">
        <AnimatePresence mode="wait">
          <motion.ul
            key={group.id}
            className="faq-list"
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.07 } },
              exit: { opacity: 0, y: -10, transition: { duration: 0.18 } },
            }}
          >
            {group.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <motion.li
                  key={item.q}
                  className={`faq-item${isOpen ? ' is-open' : ''}`}
                  variants={{ hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0 } }}
                  transition={{ duration: 0.5, ease }}
                >
                  <button
                    className="faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <motion.span
                      className="faq-icon"
                      animate={{
                      }}
                      transition={{ duration: 0.35, ease }}
                    >
                      <motion.svg animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.35, ease }} viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </motion.svg>
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-a"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease }}
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}

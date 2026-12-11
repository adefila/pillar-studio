import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import './faq.css';

// Placeholder questions and answers: edit to the studio's real policies.
const groups = [
  {
    id: 'process',
    label: 'Process',
    items: [
      { q: 'How long does a website take?', a: 'Most sites go live in about three weeks from the first call. Custom builds with extra features take three to five.' },
      { q: 'What do you need from us to start?', a: 'A short brief, access to any existing brand files and a decision maker who can give feedback within two working days.' },
      { q: 'Will we see the design before it is built?', a: 'Always. You review layouts for the key pages first, request changes, and only then do we start building.' },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing',
    items: [
      { q: 'What does a project cost?', a: 'Landing pages start at $2,500 and full websites from $4,000. You get a fixed price after the first call, never an hourly bill.' },
      { q: 'How do payments work?', a: 'Half to book your slot and half on launch. Monthly plans are billed at the start of each month and can be cancelled with a month\'s notice.' },
      { q: 'What if it is not right for us?', a: 'You approve the design before we build, and every stage includes two rounds of changes. If we are not a fit after the first call, you owe nothing.' },
      { q: 'Are there any hidden costs?', a: 'No. Hosting, stock photography and paid plugins are listed in the proposal, so the price you see is the price you pay.' },
    ],
  },
  {
    id: 'design',
    label: 'Design and build',
    items: [
      { q: 'Can we edit the site ourselves?', a: 'Yes. We hand over a simple editor for text, images and pages, plus a short walkthrough video for your team.' },
      { q: 'Why Astro instead of WordPress?', a: 'Astro sites ship far less code, so they load faster, rank better and have fewer security holes. You still get an easy editor.' },
      { q: 'Do you write the copy?', a: 'We direct it and edit what you have, or write it for you as an add-on. Either way the words are planned before the design starts.' },
    ],
  },
  {
    id: 'after',
    label: 'After launch',
    items: [
      { q: 'What happens after launch?', a: 'You get a month of free check-ins. After that, the Partner plan keeps a small team on call for updates and new pages.' },
      { q: 'Do you work with early-stage startups?', a: 'Often. A small, focused site is the fastest way to get a young company taken seriously.' },
      { q: 'Do you sign NDAs?', a: 'Yes. We will sign yours, or send ours, before you share anything private. There is no charge for it.' },
      { q: 'Who owns the website?', a: 'You do. The code, design files and content are yours the day the final invoice is paid.' },
    ],
  },
];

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

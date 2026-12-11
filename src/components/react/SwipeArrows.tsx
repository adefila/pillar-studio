import type { RefObject } from 'react';

// Previous / next buttons for a row that swipes sideways on small screens.
export default function SwipeArrows({ target, kind }: { target: RefObject<HTMLElement | null>; kind: 'tl' | 'pr' }) {
  const go = (dir: 1 | -1) => {
    const el = target.current;
    if (!el) return;
    const first = el.querySelector<HTMLElement>('li, article');
    const step = first ? first.offsetWidth + 8 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };
  return (
    <div className={`swipe swipe-${kind}`}>
      <button type="button" aria-label="Previous" onClick={() => go(-1)}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M19 12H5M11 6l-6 6 6 6" />
        </svg>
      </button>
      <button type="button" aria-label="Next" onClick={() => go(1)}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}

/* Shared motion for the SaaS trio previews: split headings, staggered reveals,
   count-ups, accordions, billing toggles, marquees. Native scroll only. */
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.lucide) lucide.createIcons();

  // Shared polish: balanced headings, no orphan words, paused motion off screen
  const st = document.createElement('style');
  st.textContent = 'h1,h2,h3,h4{text-wrap:balance}p,.lede,li{text-wrap:pretty}' +
    '.paused,.paused *{animation-play-state:paused!important}' +
    '.lgx{display:inline-flex;align-items:center;gap:8px;white-space:nowrap;line-height:1}.lgx svg{width:26px;height:26px;flex:none}';
  document.head.appendChild(st);

  // Demo customer logos: a mark plus a wordmark set in its own style
  const M = {
    chev: '<path d="M4 9l8 6 8-6M4 15l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    leaf: '<path d="M5 19C5 10 11 4 21 4c0 10-6 16-15 16Z" fill="currentColor"/><path d="M5 19 13 11" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".6"/>',
    peak: '<path d="M2 20 9.5 6l4 7 2.5-4L22 20Z" fill="currentColor"/>',
    ring: '<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="19" cy="6" r="2.6" fill="currentColor"/>',
    wave: '<path d="M2 8c3-3 5 3 8 0s5 3 8 0 4 1 4 1M2 13c3-3 5 3 8 0s5 3 8 0 4 1 4 1M2 18c3-3 5 3 8 0s5 3 8 0 4 1 4 1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    flame: '<path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-3-1-5 0-8Z" fill="currentColor"/>',
    gem: '<path d="M12 2 21 9 12 22 3 9Z" fill="currentColor"/><path d="M3 9h18M12 2 8 9l4 13 4-13Z" fill="none" stroke="#fff" stroke-width="1.2" opacity=".55"/>',
    swoosh: '<path d="M3 15c6 0 9-9 18-10-3 3-4 6-7 9s-8 4-11 1Z" fill="currentColor"/>',
    grid: '<rect x="3" y="3" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="4" fill="currentColor"/><rect x="3" y="13" width="8" height="8" rx="4" fill="currentColor"/><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor" opacity=".45"/>',
    sun: '<circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    form: '<circle cx="9" cy="12" r="7" fill="currentColor"/><rect x="11" y="5" width="11" height="14" rx="2" fill="currentColor" opacity=".5"/>',
    reel: '<circle cx="12" cy="12" r="10" fill="currentColor"/><g fill="#fff"><circle cx="12" cy="6.5" r="2.2"/><circle cx="12" cy="17.5" r="2.2"/><circle cx="6.5" cy="12" r="2.2"/><circle cx="17.5" cy="12" r="2.2"/></g>',
    star: '<path d="M12 1 14.5 9.5 23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5Z" fill="currentColor"/>',
    paw: '<ellipse cx="12" cy="15.5" rx="5" ry="4.3" fill="currentColor"/><g fill="currentColor"><circle cx="5.6" cy="10" r="2.3"/><circle cx="9.6" cy="5.8" r="2.3"/><circle cx="14.4" cy="5.8" r="2.3"/><circle cx="18.4" cy="10" r="2.3"/></g>',
    heart: '<path d="M12 21C5 16 2 12.5 2 8.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.5C22 12.5 19 16 12 21Z" fill="currentColor"/>',
    oak: '<circle cx="12" cy="10" r="8" fill="currentColor"/><rect x="11" y="14" width="2" height="8" rx="1" fill="currentColor"/>',
    anchor: '<circle cx="12" cy="5" r="2.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 8v13M5 14a7 7 0 0 0 14 0M8 11h8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    bird: '<path d="M2 12c4-1 6-6 11-6 4 0 6 3 9 2-2 2-3 3-3 6a8 8 0 0 1-15 1c3 0 4-1 5-2-3 0-5 0-7-1Z" fill="currentColor"/>'
  };
  const L = {
    northwind: ['chev', 'northwind', 'font-weight:700;letter-spacing:-.04em'],
    greenleaf: ['leaf', 'Greenleaf', 'font-weight:600;letter-spacing:-.02em'],
    summit: ['peak', 'SUMMIT', 'font-weight:800;letter-spacing:.14em;font-size:.82em'],
    orbital: ['ring', 'orbital', 'font-weight:500;letter-spacing:-.03em'],
    tidepool: ['wave', 'Tidepool', 'font-weight:600;font-style:italic'],
    kindling: ['flame', 'kindling', 'font-weight:800;letter-spacing:-.05em'],
    facet: ['gem', 'Facet', 'font-family:Georgia,serif;font-weight:600'],
    swiftly: ['swoosh', 'Swiftly', 'font-weight:800;font-style:italic;letter-spacing:-.03em'],
    fieldwork: ['grid', 'FIELDWORK', 'font-weight:700;letter-spacing:.12em;font-size:.8em'],
    lumen: ['sun', 'Lumen&amp;Co', 'font-weight:500'],
    formhaus: ['form', 'formhaus', 'font-weight:800;letter-spacing:-.05em'],
    reelhouse: ['reel', 'Reelhouse', 'font-family:Georgia,serif;font-style:italic'],
    truenorth: ['star', 'TrueNorth', 'font-weight:700;letter-spacing:-.02em'],
    maplepaws: ['paw', 'Maple Paws', 'font-weight:700;letter-spacing:-.03em'],
    kindred: ['heart', 'Kindred Care', 'font-family:Georgia,serif;font-weight:600'],
    oakfield: ['oak', 'OAKFIELD', 'font-weight:700;letter-spacing:.14em;font-size:.8em'],
    sunnyside: ['sun', 'sunnyside', 'font-weight:800;letter-spacing:-.04em'],
    harbor: ['anchor', 'Harbor Vets', 'font-weight:600'],
    bluebird: ['bird', 'bluebird', 'font-weight:700;letter-spacing:-.03em']
  };
  document.querySelectorAll('[data-logos]').forEach((el) => {
    const html = el.dataset.logos.split(',').map((k) => { const [m, w, s] = L[k.trim()];
      return `<span class="lgx"><svg viewBox="0 0 24 24" aria-hidden="true">${M[m]}</svg><span style="${s}">${w}</span></span>`; }).join('');
    el.innerHTML = el.hasAttribute('data-twice') ? html + html : html;
  });

  // Split headings into words that rise in
  document.querySelectorAll('[data-split]').forEach((el) => {
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const o = document.createElement('span'); o.className = 'w';
            const i = document.createElement('span'); i.className = 'wi'; i.textContent = w;
            o.appendChild(i); frag.appendChild(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('keep')) walk(n);
        else if (n.nodeType === 1) { const o = document.createElement('span'); o.className = 'w'; n.replaceWith(o); o.appendChild(n); n.classList.add('wi'); }
      });
    };
    walk(el);
    el.querySelectorAll('.wi').forEach((w, k) => (w.style.transitionDelay = (k * 0.045 + (+el.dataset.split || 0)) + 's'));
  });

  // Reveal on scroll, children stagger with data-stagger
  document.querySelectorAll('[data-stagger]').forEach((p) => {
    [...p.children].forEach((c, k) => { c.setAttribute('data-reveal', ''); c.style.transitionDelay = (k * (+p.dataset.stagger || 0.08)) + 's'; });
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    e.target.dispatchEvent(new CustomEvent('reveal'));
  }), { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('[data-reveal],[data-split],[data-count],[data-play]').forEach((el) => reduce ? el.classList.add('in') : io.observe(el));

  // Fallback: reveal anything already on screen at load
  // (runs right away too, so the hero never waits on slow images)
  const revealVisible = () => document.querySelectorAll('[data-reveal],[data-split],[data-count],[data-play]').forEach((el) => {
    if (el.classList.contains('in')) return; const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) { el.classList.add('in'); io.unobserve(el); el.dispatchEvent(new CustomEvent('reveal')); }
  });
  setTimeout(revealVisible, 120);
  addEventListener('load', () => setTimeout(revealVisible, 200));

  // Count-ups
  const fmt = (v, d) => v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  document.querySelectorAll('[data-count]').forEach((el) => {
    const end = parseFloat(el.dataset.count), d = (el.dataset.count.split('.')[1] || '').length;
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    el.textContent = pre + fmt(reduce ? end : 0, d) + suf;
    el.addEventListener('reveal', () => {
      if (reduce) return;
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => { const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(end * e, d) + suf; if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  });

  // Accordions
  document.querySelectorAll('[data-acc] .acc-q').forEach((q) => q.addEventListener('click', () => {
    const item = q.parentElement, open = item.classList.contains('open');
    item.parentElement.querySelectorAll('.open').forEach((o) => o.classList.remove('open'));
    if (!open) item.classList.add('open');
  }));

  // Billing toggle: [data-billing] holds buttons with data-period, prices use data-m / data-y
  document.querySelectorAll('[data-billing]').forEach((t) => t.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
    t.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
    const y = b.dataset.period === 'y';
    document.querySelectorAll('[data-m]').forEach((p) => {
      p.classList.add('flip');
      setTimeout(() => { p.textContent = y ? p.dataset.y : p.dataset.m; p.classList.remove('flip'); }, 160);
    });
  })));

  // Header shadow after scroll
  const hd = document.querySelector('[data-header]');
  if (hd) addEventListener('scroll', () => hd.classList.toggle('scrolled', scrollY > 12), { passive: true });

  // Pause looping animations in blocks that are off screen (keeps scrolling smooth)
  const po = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('paused', !e.isIntersecting)), { rootMargin: '120px 0px' });
  document.querySelectorAll('body > section, body > div, footer, [data-pausable]').forEach((el) => po.observe(el));

  // Mobile menu
  document.querySelectorAll('[data-menu]').forEach((b) => b.addEventListener('click', () => document.body.classList.toggle('menu-open')));
})();

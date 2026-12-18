/* Inner page behaviour: filter tabs, demo forms, copy link. */
(function () {
  document.querySelectorAll('[data-filter]').forEach((t) => {
    const g = document.getElementById(t.dataset.filter);
    t.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b || !g) return;
      t.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      g.querySelectorAll('[data-item]').forEach((it) => it.classList.toggle('hide', f !== '*' && it.dataset.item !== f));
    });
  });
  document.querySelectorAll('form[data-form]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    f.classList.add('sent');
    f.querySelectorAll('input:not([type=checkbox]),textarea').forEach((i) => { i.value = ''; });
    const ok = f.querySelector('.x-ok'); if (ok) ok.focus && ok.setAttribute('tabindex', '-1');
  }));
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); b.lastChild.textContent = 'Link copied'; } catch (e) { /* ignore */ }
  }));
  // Footer newsletter boxes
  document.querySelectorAll('.news').forEach((n) => {
    const i = n.querySelector('input'), b = n.querySelector('button'); if (!i || !b) return;
    b.addEventListener('click', () => { if (i.value.includes('@')) { i.value = ''; i.placeholder = 'Thanks, you are subscribed'; } else i.focus(); });
  });
})();
/* Feature switcher and scroll-linked showcase */
(function () {
  const replay = (pn) => pn.querySelectorAll('[data-reveal]').forEach((el) => { el.classList.remove('in'); void el.offsetWidth; el.classList.add('in'); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-tabs]').forEach((box) => {
    const tabs = [...box.querySelectorAll('.xt')], pns = [...box.querySelectorAll('.pn')];
    let cur = 0, timer = null, seen = false;
    const DUR = 7000;
    const go = (i, user) => {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach((t, k) => { t.classList.toggle('on', k === cur); t.setAttribute('aria-selected', k === cur); });
      pns.forEach((p, k) => p.classList.toggle('on', k === cur));
      replay(pns[cur]);
      if (user) { box.classList.add('hold'); clearTimeout(timer); timer = null; } else schedule();
    };
    const schedule = () => { clearTimeout(timer); if (reduce || box.classList.contains('hold')) return; timer = setTimeout(() => go(cur + 1), DUR); };
    box.style.setProperty('--dur', DUR / 1000 + 's');
    tabs.forEach((t, k) => {
      t.addEventListener('click', () => go(k, true));
      t.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(k, true); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); tabs[(k + 1) % tabs.length].focus(); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); tabs[(k - 1 + tabs.length) % tabs.length].focus(); }
      });
    });
    new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting && !seen) { seen = true; go(cur); }
      else if (!e.isIntersecting) { clearTimeout(timer); timer = null; }
      else if (!timer) schedule();
    }), { threshold: 0.35 }).observe(box);
    const h = location.hash.slice(1), at = tabs.findIndex((t) => t.id === h);
    if (at > 0) go(at, true);
  });
  document.querySelectorAll('[data-sticky]').forEach((box) => {
    const sbs = [...box.querySelectorAll('.sb')], pns = [...box.querySelectorAll('.sr .pn')], dots = [...box.querySelectorAll('.dots i')];
    let cur = -1;
    const set = (i) => {
      if (i === cur) return; cur = i;
      sbs.forEach((s, k) => s.classList.toggle('on', k === i));
      pns.forEach((p, k) => p.classList.toggle('on', k === i));
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
      if (pns[i]) replay(pns[i]);
    };
    const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) set(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    sbs.forEach((s) => io2.observe(s));
    set(0);
  });
})();

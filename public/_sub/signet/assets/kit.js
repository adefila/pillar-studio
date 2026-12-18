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

(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  /* ---------- 카드/목록 보기, 검색 ---------- */
  const grid = $('#edGrid'), items = [...grid.children], q = $('#edQ');
  $$('.ed-view button').forEach(b => b.addEventListener('click', () => {
    grid.classList.toggle('list', b.dataset.view === 'list');
    $$('.ed-view button').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  const search = () => {
    const k = q.value.trim().toLowerCase(); let n = 0;
    items.forEach(li => { const sel = $$('.ed-aud button[data-aud][aria-pressed="true"]').map(b => b.dataset.aud), has = li.dataset.aud.split(' ');
      const on = (!k || li.dataset.q.includes(k)) && (!sel.length || sel.some(a => has.includes(a))); li.hidden = !on; if (on) n++; });
    $('#edCount').textContent = '(' + String(n).padStart(2, '0') + ')';
    $('#edEmpty').hidden = n > 0;
  };
  q.addEventListener('input', search);
  $$('.ed-aud button').forEach(b => b.addEventListener('click', () => {
    const picks = $$('.ed-aud button[data-aud]');
    if (b.dataset.all) picks.forEach(x => x.setAttribute('aria-pressed', 'false'));
    else b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    $('.ed-aud button[data-all]').setAttribute('aria-pressed', !picks.some(x => x.getAttribute('aria-pressed') === 'true'));
    search();
  }));
  const ul = $('.ed-tabs ul'), fit = () => {
    const r = ul.querySelector('[aria-current="page"]').getBoundingClientRect();
    ul.style.setProperty('--dot-x', ((r.left + r.width / 2 - ul.getBoundingClientRect().left - 5) % 10) + 'px');
  };
  fit(); addEventListener('resize', fit); document.fonts.ready.then(fit);
  $('.ed-search').addEventListener('submit', e => { e.preventDefault(); search(); });

  /* ---------- 목록 ↔ 상세 (#program/번호) ---------- */
  const title = document.title;
  let listY = 0, inDetail = false;
  const route = first => {
    const m = location.hash.match(/^#program\/(\d+)$/);
    const art = m && $('.ed-detail[data-id="' + m[1] + '"]');
    if (art && !inDetail) listY = scrollY;
    $('#edList').hidden = !!art;
    $('#edDetail').hidden = !art;
    $$('.ed-detail').forEach(a => a.hidden = a !== art);
    $$('.ed-cr2').forEach(e => e.hidden = !art);
    $('#edKicker').textContent = art ? 'program / in detail' : 'learning & discovery';
    document.title = art ? art.querySelector('h2').textContent + ' | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  addEventListener('hashchange', () => route(false));
  route(true);
})();

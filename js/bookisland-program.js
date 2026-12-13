(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const grid = $('#edGrid'), items = [...grid.children], q = $('#edQ'), pager = $('#bpPager'), PER = 8;
  /* 진행 상태: 오늘 날짜로 계산 */
  const today = new Date().toLocaleDateString('sv');
  items.forEach(li => { const st = li.querySelector('.bp-st'), f = li.dataset.from, t = li.dataset.to;
    if (today < f) { st.textContent = '예정'; st.className = 'bp-st soon'; }
    else if (today <= t) { st.textContent = '진행 중'; st.className = 'bp-st on'; } });
  /* 카드/목록 보기 */
  $$('.ed-view button').forEach(b => b.addEventListener('click', () => {
    grid.classList.toggle('list', b.dataset.view === 'list');
    $$('.ed-view button').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  /* 구분·검색·페이지 */
  let page = 1, shown = items;
  const draw = () => {
    const pages = Math.max(1, Math.ceil(shown.length / PER));
    page = Math.min(page, pages);
    items.forEach(li => li.hidden = true);
    shown.forEach((li, i) => li.hidden = Math.floor(i / PER) + 1 !== page);
    const arrow = d => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + (d < 0 ? 'M14.500 6l-6 6 6 6' : 'M9.500 6l6 6-6 6') + '"/></svg>';
    let h = '<button type="button" data-p="' + (page - 1) + '" aria-label="이전 페이지"' + (page === 1 ? ' disabled' : '') + '>' + arrow(-1) + '</button>';
    for (let i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === page ? ' aria-current="page"' : '') + ' aria-label="' + i + '페이지">' + i + '</button>';
    h += '<button type="button" data-p="' + (page + 1) + '" aria-label="다음 페이지"' + (page === pages ? ' disabled' : '') + '>' + arrow(1) + '</button>';
    pager.innerHTML = h; pager.hidden = !shown.length;
  };
  pager.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    page = +b.dataset.p; draw();
    $('#edAll').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  const search = () => {
    const k = q.value.trim().toLowerCase(), sel = $('.ed-aud button[data-kind][aria-pressed="true"]');
    shown = items.filter(li => (!k || li.dataset.q.includes(k)) && (!sel || li.dataset.kind === sel.dataset.kind));
    $('#edCount').textContent = '(' + String(shown.length).padStart(2, '0') + ')';
    $('#edEmpty').hidden = shown.length > 0;
    page = 1; draw();
  };
  q.addEventListener('input', search);
  $('.ed-search').addEventListener('submit', e => { e.preventDefault(); search(); });
  $$('.ed-aud button').forEach(b => b.addEventListener('click', () => {
    $$('.ed-aud button').forEach(x => x.setAttribute('aria-pressed', x === b)); search();
  }));
  draw();
  /* 상세 이미지 고르기 */
  $$('.bp-thumbs button').forEach(b => b.addEventListener('click', () => {
    const fig = b.closest('figure'), main = fig.querySelector('.bp-main');
    main.href = b.dataset.src; main.querySelector('img').src = b.dataset.src;
    fig.querySelectorAll('.bp-thumbs button').forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  /* 목록 ↔ 상세 (#program/번호, ?id=번호 도 받음) */
  const qid = new URLSearchParams(location.search).get('id');
  if (qid && !location.hash) history.replaceState(null, '', location.pathname + '#program/' + qid.replace(/\D/g, ''));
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
    $('#edKicker').textContent = art ? 'book island / program' : 'books & archive · book island';
    document.title = art ? art.querySelector('h2').textContent + ' | 책그림섬 | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  addEventListener('hashchange', () => route(false));
  route(true);
})();

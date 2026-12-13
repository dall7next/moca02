(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cards = $$('#ntRows > li'), total = cards.length, title = document.title, all = '66';
  const form = $('#ntForm'), from = $('#ntFrom'), to = $('#ntTo'), cond = $('#ntCond'), q = $('#ntQ'), chips = $$('.pr-chips button');
  let kind = '';
  const apply = () => {
    const s = q.value.trim().toLowerCase(), c = cond.value, f = from.value, t = to.value;
    let n = 0;
    cards.forEach(li => {
      const d = li.dataset;
      let ok = (!kind || d.kind === kind) && (!f || d.date >= f) && (!t || d.date <= t);
      if (ok && s) {
        const hay = c === 'title' ? d.title : c === 'content' ? d.body : c === 'outlet' ? d.outlet : d.title + ' ' + d.body + ' ' + d.outlet;
        ok = hay.toLowerCase().includes(s);
      }
      li.hidden = !ok;
      if (ok) n++;
    });
    $('#ntCount').innerHTML = n === total ? '최근 보도 <b>' + n + '</b>건 <span>(공식 게시판 총 ' + all + '건 중)</span>' : '검색 결과 <b>' + n + '</b>건 <span>(최근 ' + total + '건 중)</span>';
    $('#ntEmpty').hidden = n > 0;
  };
  form.addEventListener('submit', e => { e.preventDefault(); apply(); });
  [from, to, cond].forEach(e => e.addEventListener('change', apply));
  q.addEventListener('input', apply);
  chips.forEach(b => b.addEventListener('click', () => {
    kind = b.dataset.k;
    chips.forEach(c => c.setAttribute('aria-pressed', c === b));
    apply();
  }));

  /* 목록 ⇄ 상세 (#p/번호 · #list) */
  let listY = 0, inDetail = false;
  const route = first => {
    const m = /^#p\/(\d+)/.exec(location.hash);
    const art = m ? $('.nt-detail[data-id="' + m[1] + '"]') : null;
    if (art && !inDetail) listY = scrollY;
    $('#ntList').hidden = !!art;
    $('#ntDetail').hidden = !art;
    $$('.nt-detail').forEach(a => { a.hidden = a !== art; });
    $$('.nt-cr2').forEach(e => { e.hidden = !art; });
    $('#edKicker').textContent = art ? 'news · press release detail' : 'news · press releases';
    document.title = art ? art.querySelector('h2').textContent + ' | 보도자료 | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  $$('.nt-print').forEach(b => b.addEventListener('click', () => window.print()));
  addEventListener('hashchange', () => route(false));
  route(true);
})();

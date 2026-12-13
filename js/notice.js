(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const rows = $$('#ntRows li'), total = rows.length, title = document.title;
  const form = $('#ntForm'), from = $('#ntFrom'), to = $('#ntTo'), cond = $('#ntCond'), q = $('#ntQ');
  const apply = () => {
    const s = q.value.trim().toLowerCase(), c = cond.value, f = from.value, t = to.value;
    let n = 0;
    rows.forEach(li => {
      const d = li.dataset;
      let ok = (!f || d.date >= f) && (!t || d.date <= t);
      if (ok && s) {
        const hay = c === 'title' ? d.title : c === 'content' ? d.body : c === 'dept' ? d.dept : c === 'author' ? d.author : d.body + ' ' + d.dept + ' ' + d.author;
        ok = hay.toLowerCase().includes(s);
      }
      li.hidden = !ok;
      if (ok) n++;
    });
    $('#ntCount').innerHTML = (n === total ? '최근 공지 <b>' + n + '</b>건' : '검색 결과 <b>' + n + '</b>건 <span>(전체 ' + total + '건 중)</span>');
    $('#ntEmpty').hidden = n > 0;
  };
  form.addEventListener('submit', e => { e.preventDefault(); apply(); });
  [from, to, cond].forEach(e => e.addEventListener('change', apply));
  q.addEventListener('input', apply);

  /* 목록 ⇄ 상세 (#n/번호 · #list) */
  let listY = 0, inDetail = false;
  const route = first => {
    const m = /^#n\/(\d+)/.exec(location.hash);
    const art = m ? $('.nt-detail[data-id="' + m[1] + '"]') : null;
    if (art && !inDetail) listY = scrollY;
    $('#ntList').hidden = !!art;
    $('#ntDetail').hidden = !art;
    $$('.nt-detail').forEach(a => { a.hidden = a !== art; });
    $$('.nt-cr2').forEach(e => { e.hidden = !art; });
    $('#edKicker').textContent = art ? 'news · notice detail' : 'news · notices';
    document.title = art ? art.querySelector('h2').textContent + ' | 공지사항 | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  $$('.nt-print').forEach(b => b.addEventListener('click', () => window.print()));
  addEventListener('hashchange', () => route(false));
  route(true);
})();

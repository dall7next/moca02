(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const items = [...$('#edGrid').children], q = $('#edQ');
  const search = () => {
    const k = q.value.trim().toLowerCase(); let n = 0;
    items.forEach(li => { const on = !k || li.dataset.q.includes(k); li.hidden = !on; if (on) n++; });
    $('#edCount').textContent = '(' + String(n).padStart(2, '0') + ')';
    $('#edEmpty').hidden = n > 0;
  };
  q.addEventListener('input', search);
  $('.ed-search').addEventListener('submit', e => { e.preventDefault(); search(); });
  /* 목록 ↔ 상세 (#news/번호, ?id=번호 도 받음) */
  const qid = new URLSearchParams(location.search).get('id');
  if (qid && !location.hash) history.replaceState(null, '', location.pathname + '#news/' + qid.replace(/\D/g, ''));
  const title = document.title;
  let listY = 0, inDetail = false;
  const route = first => {
    const m = location.hash.match(/^#news\/(\d+)$/);
    const art = m && $('.ed-detail[data-id="' + m[1] + '"]');
    if (art && !inDetail) listY = scrollY;
    $('#edList').hidden = !!art;
    $('#edDetail').hidden = !art;
    $$('.ed-detail').forEach(a => a.hidden = a !== art);
    $$('.ed-cr2').forEach(e => e.hidden = !art);
    $('#edKicker').textContent = art ? 'book island / news' : 'books & archive · book island';
    document.title = art ? art.querySelector('h2').textContent + ' | 책그림섬 소식 | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  addEventListener('hashchange', () => route(false));
  route(true);
})();

/* 캐릭터 눈동자: 마우스를 따라 움직임 */
(() => {
  const img = document.querySelector('img.bn-chars');
  if (!img || !window.fetch || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  fetch(img.getAttribute('src')).then(r => r.ok ? r.text() : Promise.reject()).then(txt => {
    const svg = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
    if (!svg || svg.nodeName !== 'svg') return;
    svg.setAttribute('class', 'bn-chars');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    img.replaceWith(svg);
    const eyes = [];
    svg.querySelectorAll('circle[fill="#111512"]').forEach(p => {
      const w = p.previousElementSibling;
      if (w && w.getAttribute('fill') === '#fff' && w.getAttribute('cx') === p.getAttribute('cx') && w.getAttribute('cy') === p.getAttribute('cy')) {
        eyes.push({ p, x: +w.getAttribute('cx'), y: +w.getAttribute('cy'), max: +w.getAttribute('r') - +p.getAttribute('r') });
      }
    });
    if (!eyes.length) return;
    let mx = 0, my = 0, raf = 0;
    const pt = svg.createSVGPoint();
    const draw = () => {
      raf = 0;
      eyes.forEach(e => {
        const m = e.p.getScreenCTM();
        if (!m) return;
        pt.x = mx; pt.y = my;
        const l = pt.matrixTransform(m.inverse());
        const dx = l.x - e.x, dy = l.y - e.y, d = Math.hypot(dx, dy) || 1;
        const k = Math.min(e.max, d / 12) / d;
        e.p.setAttribute('transform', 'translate(' + (dx * k).toFixed(2) + ' ' + (dy * k).toFixed(2) + ')');
      });
    };
    addEventListener('pointermove', ev => { mx = ev.clientX; my = ev.clientY; if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
  }).catch(() => {});
})();

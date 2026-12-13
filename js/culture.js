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
    $('#edKicker').textContent = art ? 'program / in detail' : 'art & encounters';
    document.title = art ? art.querySelector('h2').textContent + ' | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    inDetail = !!art;
  };
  /* ---------- 상세의 관심·공유·인쇄 ---------- */
  const closeShare = () => $$('.ed-acts .share-pop').forEach(p => { p.hidden = true; p.previousElementSibling.setAttribute('aria-expanded', 'false'); });
  const shareTo = (sns, art, msg) => {
    const url = location.href, u = encodeURIComponent(url), t = encodeURIComponent(art.querySelector('h2').textContent + ' | 부산현대미술관');
    const links = { band: `https://band.us/plugin/share?body=${t}%0A${u}&route=${u}`, x: `https://twitter.com/intent/tweet?text=${t}&url=${u}`, facebook: `https://www.facebook.com/sharer/sharer.php?u=${u}` };
    if (links[sns]) { window.open(links[sns], '_blank', 'noopener,width=620,height=640'); return; }
    const done = text => { msg.textContent = text; msg.hidden = false; setTimeout(() => { msg.hidden = true; }, 2200); };
    if (window.Kakao && Kakao.isInitialized && Kakao.isInitialized()) Kakao.Share.sendScrap({ requestUrl: url });
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => done('주소를 복사했습니다. 카카오톡에 붙여넣어 주세요.'), () => done('주소 복사에 실패했습니다.'));
    else done('주소를 복사할 수 없습니다.');
  };
  document.addEventListener('click', ev => {
    const b = ev.target.closest('.ed-acts button');
    if (!b) { if (!ev.target.closest('.share-wrap')) closeShare(); return; }
    if (b.dataset.act === 'like') { closeShare(); b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }
    else if (b.dataset.act === 'print') { closeShare(); window.print(); }
    else if (b.dataset.act === 'share') { const p = b.nextElementSibling; p.hidden = !p.hidden; b.setAttribute('aria-expanded', String(!p.hidden)); }
    else if (b.dataset.sns) shareTo(b.dataset.sns, b.closest('.ed-detail'), b.parentElement.querySelector('.share-msg'));
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape') closeShare(); });
  addEventListener('hashchange', closeShare);

  addEventListener('hashchange', () => route(false));
  route(true);
})();

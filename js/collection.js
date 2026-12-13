(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  /* ---------- 조건 찾기 · 페이지 (15개씩) ---------- */
  const type = $('#cnType'), year = $('#cnYear'), q = $('#cnQ'), items = $$('#cnGrid li'), PER = 15;
  const ARR = { prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.500 6l-6 6 6 6"/></svg>', next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.500 6l6 6-6 6"/></svg>' };
  let page = 1;
  const apply = (keep, scroll) => {
    const t = type.value, y = year.value, s = q.value.trim().toLowerCase(), filtered = !!(t || y || s);
    const ok = items.map(li => (!t || li.dataset.type === t) && (!y || li.dataset.year === y) && (!s || li.dataset.q.includes(s)));
    const idx = ok.map((v, i) => v ? i : -1).filter(i => i >= 0), pages = Math.max(1, Math.ceil(idx.length / PER));
    page = keep ? Math.min(page, pages) : 1;
    const show = new Set(idx.slice((page - 1) * PER, page * PER));
    const hl = !filtered;
    items.forEach((li, i) => { li.hidden = !show.has(i) || (hl && i === 0); });
    $('#cnHl').hidden = !hl;
    $('#cnCount').textContent = idx.length + '점의 작품';
    $('#cnEmpty').hidden = idx.length > 0;
    const pg = $('#cnPager');
    pg.hidden = pages < 2;
    pg.innerHTML = pages < 2 ? '' : '<button type="button" data-p="' + (page - 1) + '" aria-label="이전 페이지"' + (page === 1 ? ' disabled' : '') + '>' + ARR.prev + '</button>' +
      Array.from({ length: pages }, (_, i) => '<button type="button" data-p="' + (i + 1) + '"' + (i + 1 === page ? ' aria-current="page"' : '') + ' aria-label="' + (i + 1) + '페이지">' + (i + 1) + '</button>').join('') +
      '<button type="button" data-p="' + (page + 1) + '" aria-label="다음 페이지"' + (page === pages ? ' disabled' : '') + '>' + ARR.next + '</button>';
    if (scroll) $('#cnGrid').scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  $('#cnPager').addEventListener('click', ev => {
    const b = ev.target.closest('button[data-p]');
    if (!b || b.disabled) return;
    page = +b.dataset.p; apply(true, true);
  });
  [type, year].forEach(e => e.addEventListener('change', () => apply(false)));
  q.addEventListener('input', () => apply(false));
  $('#cnForm').addEventListener('submit', ev => { ev.preventDefault(); apply(false); });
  apply(false);

  /* ---------- 작품 확대 보기 ---------- */
  const WORKS = [{"id": 5917, "img": "images/art-5917.webp", "t": "어쩔 수 없다고?", "a": "방정아", "y": "2024"}, {"id": 5916, "img": "images/art-5916.webp", "t": "열대 이야기의 각주", "a": "이끼바위쿠르르", "y": "2022~2023"}, {"id": 5913, "img": "images/art-5913.webp", "t": "패배", "a": "카미유 앙로(Camille Henrot)", "y": "2017"}, {"id": 5912, "img": "images/art-5912.webp", "t": "체인드 브론즈 2(Chained Bronze 2)", "a": "카미유 앙로(Camille Henrot)", "y": "2017"}, {"id": 5911, "img": "images/art-5911.webp", "t": "이것이 희극이다(A.P. 1/2)", "a": "고이즈미 메이로(Meiro Koizumi)", "y": "2012"}, {"id": 5910, "img": "images/art-5910.webp", "t": "열대 이야기(ed. 2/3 (A.P. 1))", "a": "이끼바위쿠르르", "y": "2022"}, {"id": 5909, "img": "images/art-5909.webp", "t": "아미동 비석마을(ed. 1/5 (A.P. 3))", "a": "홍이현숙", "y": "2024"}, {"id": 5908, "img": "images/art-5908.webp", "t": "포엠 B(게스트 하우스)(ed. 6/7 (A.P. 2))", "a": "빌 비올라(Bill Vilola)", "y": "2006"}, {"id": 5907, "img": "images/art-5907.webp", "t": "화요일(ed. 1/9 (A.P. 4))", "a": "카미유 앙로(Camille Henrot)", "y": "2017"}, {"id": 5906, "img": "images/art-5906.webp", "t": "우리는 비를 내리게 할 수 있지만 아무도 요구하지 않았다(ed. 6/9 (A.P. 1))", "a": "왈리드 라드/아틀라스 그룹(Walid Raad/ The Atlas Group)", "y": "2003/2006"}, {"id": 5905, "img": "images/art-5905.webp", "t": "키푸 마포초(Quipu Mapocho)(ed. 5/5 (A.P. 2))", "a": "세실리아 비쿠냐(Cecilia Vicuña)", "y": "2017"}, {"id": 5903, "img": "images/art-5903.webp", "t": "인공(ed. 2/5 (A.P. 2))", "a": "로랑 그라소(Laurent Grasso)", "y": "2020"}, {"id": 5902, "img": "images/art-5902.webp", "t": "무제(랜덤 액세스)", "a": "백남준", "y": "1979"}, {"id": 5901, "img": "images/art-5901.webp", "t": "무제(랜덤 액세스)", "a": "백남준", "y": "1979"}, {"id": 5900, "img": "images/art-5900.webp", "t": "무제(랜덤 액세스)", "a": "백남준", "y": "1979"}, {"id": 5881, "img": "images/art-5881.webp", "t": "내재성 No.20210318", "a": "양자주", "y": "2021"}, {"id": 5880, "img": "images/art-5880.webp", "t": "대이주 역사의 재구성: 베트남에서 떠난 배의 궤적과 난민 캠프에서 출발한 비행 경로, 그리고 합법출국계획(ODP)의 사례", "a": "티파니 청", "y": "2020"}, {"id": 5879, "img": "images/art-5879.webp", "t": "마계 부산", "a": "이강혁", "y": "2024"}, {"id": 5878, "img": "images/art-5878.webp", "t": "시축문 불 부채질", "a": "성능경", "y": "1998 초연 / 2024 재연"}, {"id": 5877, "img": "images/art-5877.webp", "t": "신문읽기", "a": "성능경", "y": "1976 초연 / 2024 재연"}], lb = $('#cnLb'), lbImg = $('#cnLbImg');
  let lbI = 0, lbFrom = null, lbShown = -1;
  const lbFig = lbImg.parentNode;
  let lbTok = 0;
  const lbSet = (w, i) => {
    lbImg.alt = w.a + ', ' + w.t;
    $('#cnLbCap').textContent = w.a + ', ' + w.t + ' (' + w.y + ')';
    $('#cnLbNo').textContent = (i + 1) + ' of ' + WORKS.length;
  };
  let lbFold = null;
  const lbClean = () => { if (lbFold) { lbFold.remove(); lbFold = null; } };
  /* 가운데 세로선만 접히는 종이 효과. mode 'out' = 접히며 사라짐, 'in' = 접혀 있던 것이 펼쳐지며 나타남 */
  const FA = 84;
  const lbPaper = (d, mode, done) => {
    lbClean();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { lbImg.className = mode === 'in' ? '' : 'out'; done && done(); return; }
    const k = d > 0 ? 1 : -1, f = document.createElement('div');
    f.className = 'cn-fold';
    f.style.cssText = 'left:' + lbImg.offsetLeft + 'px;top:' + lbImg.offsetTop + 'px;width:' + lbImg.offsetWidth + 'px;height:' + lbImg.offsetHeight + 'px';
    const out = mode === 'out', dur = out ? 700 : 900, ease = out ? 'cubic-bezier(.55,.05,.8,.45)' : 'cubic-bezier(.16,.8,.25,1)';
    const T = { duration: dur, easing: ease, fill: 'forwards' }, fl = (a, b) => out ? [a, b] : [b, a];
    for (let i = 0; i < 2; i++) {
      const e = document.createElement('div'), sh = document.createElement('i');
      e.className = 'pp';
      e.style.cssText = 'width:50%;left:' + (i * 50) + '%;transform-origin:' + (i ? 'left' : 'right') + ' center;background-size:200% 100%;background-image:url("' + lbImg.currentSrc + '");background-position:' + (i * 100) + '% 0';
      e.appendChild(sh); f.appendChild(e);
      e.animate(fl({ transform: 'rotateY(0deg)' }, { transform: 'rotateY(' + (i ? -FA : FA) + 'deg)' }), T);
      sh.animate(fl({ opacity: 0 }, { opacity: .6 }), T);
    }
    const dx = out ? 200 : 320;
    f.animate(out
      ? [{ transform: 'translateX(0) scale(1)', opacity: 1, offset: 0 }, { opacity: 1, offset: .65 }, { transform: 'translateX(' + (-k * dx) + 'px) scale(.8)', opacity: 0, offset: 1 }]
      : [{ transform: 'translateX(' + (k * dx) + 'px) scale(.8)', opacity: 0, offset: 0 }, { opacity: 1, offset: .3 }, { transform: 'translateX(0) scale(1)', opacity: 1, offset: 1 }], T)
      .onfinish = () => { if (!out && lbFold === f) { lbImg.className = ''; lbClean(); } };
    lbFig.insertBefore(f, lbImg);
    lbFold = f;
    lbImg.className = 'out';
    done && done();
  };
  /* d: 1 = 다음(오른쪽에서 들어와 왼쪽으로 퇴장), -1 = 이전(반대), 0 = 즉시 */
  const lbDraw = (i, d) => {
    const w = WORKS[i], t = ++lbTok;
    lbI = i;
    if (!d) {
      lbClean(); lbImg.className = ''; lbFig.classList.remove('sw');
      lbImg.src = w.img; lbSet(w, i);
      return;
    }
    lbPaper(d, 'out');
    lbFig.classList.add('sw');
    setTimeout(() => {
      if (t !== lbTok) return;
      let ent = false;
      const enter = () => {
        if (t !== lbTok || ent) return;
        ent = true;
        lbSet(w, i);
        lbFig.classList.remove('sw');
        lbPaper(d, 'in');
      };
      lbImg.onload = enter; lbImg.onerror = enter;
      lbImg.src = w.img;
      if (lbImg.complete) enter();
    }, 700);
  };
  const lbOpen = id => {
    lbFrom = document.activeElement;
    lb.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    lbDraw(Math.max(0, WORKS.findIndex(w => w.id === id)));
    lbShown = lbI;
    requestAnimationFrame(() => { lb.classList.add('open'); $('#cnLbX').focus({ preventScroll: true }); });
  };
  const lbClose = () => {
    if (lb.hidden) return;
    apSet(false);
    lb.classList.remove('open');
    document.documentElement.style.overflow = '';
    setTimeout(() => { lb.hidden = true; }, 300);
    if (lbI !== lbShown) location.hash = '#work/' + WORKS[lbI].id;
    else if (lbFrom) lbFrom.focus({ preventScroll: true });
  };
  /* 자동 재생: 5초 타임라인이 차면 다음 작품 */
  const apPlay = $('#cnApPlay');
  let apOn = false, apT = 0;
  const apRun = () => { clearTimeout(apT); if (apOn) apT = setTimeout(() => lbGo(1), 5000); };
  const apSet = on => { apOn = on; apPlay.setAttribute('aria-pressed', on); apPlay.setAttribute('aria-label', on ? '정지' : '자동 재생'); apRun(); };
  apPlay.addEventListener('click', () => apSet(!apOn));
  const lbGo = d => { lbDraw((lbI + d + WORKS.length) % WORKS.length, d); if (apOn) apRun(); };
  document.addEventListener('click', ev => {
    const z = ev.target.closest('.cn-zoom');
    if (z) lbOpen(+z.closest('.cn-detail').dataset.id);
  });
  $('#cnLbX').addEventListener('click', lbClose);
  $('#cnLbP').addEventListener('click', () => lbGo(-1));
  $('#cnLbN').addEventListener('click', () => lbGo(1));
  lb.addEventListener('click', ev => { if (ev.target === lb) lbClose(); });
  document.addEventListener('keydown', ev => {
    if (lb.hidden) return;
    if (ev.key === 'Escape') lbClose();
    else if (ev.key === 'ArrowLeft') lbGo(-1);
    else if (ev.key === 'ArrowRight') lbGo(1);
    else if (ev.key === 'Tab') {
      const f = [$('#cnLbX'), $('#cnLbP'), apPlay, $('#cnLbN')], i = f.indexOf(document.activeElement);
      ev.preventDefault();
      f[(i + (ev.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  addEventListener('hashchange', () => { if (!lb.hidden) { apSet(false); lb.hidden = true; lb.classList.remove('open'); document.documentElement.style.overflow = ''; } });

  /* ---------- 목록 ↔ 상세 (#work/번호) ---------- */
  const title = document.title;
  let listY = 0, inDetail = false;
  /* 이전·다음 이동: 배경 박스가 새 이미지 크기에 맞춰 부드럽게 커지거나 작아진다 */
  const stageMorph = (art, h0) => {
    if (!h0 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const st = art.querySelector('.cn-stage'), im = st && st.querySelector('img');
    if (!im) return;
    st.style.height = h0 + 'px';
    im.style.opacity = '0';
    const go = () => {
      st.style.height = 'auto';
      const h1 = st.offsetHeight;
      st.style.height = h0 + 'px';
      im.style.transform = 'scale(.94)';
      void st.offsetHeight;
      st.style.transition = 'height .7s cubic-bezier(.22,.8,.28,1)';
      im.style.transition = 'opacity .55s ease .2s, transform .8s cubic-bezier(.22,.8,.28,1) .1s';
      st.style.height = h1 + 'px';
      im.style.opacity = '1';
      im.style.transform = 'none';
      setTimeout(() => { st.style.height = st.style.transition = ''; im.style.cssText = ''; }, 950);
    };
    if (im.complete && im.naturalWidth) go(); else { im.addEventListener('load', go, { once: true }); im.addEventListener('error', go, { once: true }); }
  };
  const route = first => {
    const m = location.hash.match(/^#work\/(\d+)$/);
    const art = m && $('.cn-detail[data-id="' + m[1] + '"]');
    const cur = inDetail && $('.cn-detail:not([hidden]) .cn-stage');
    const h0 = art && !first && cur ? cur.offsetHeight : 0;
    if (art && !inDetail) listY = scrollY;
    $('#cnList').hidden = !!art;
    $('#cnDetail').hidden = !art;
    $$('.cn-detail').forEach(a => a.hidden = a !== art);
    $$('.cn-cr2').forEach(e => e.hidden = !art);
    $('#edKicker').textContent = art ? 'collection / artwork in detail' : 'the collection / art in context';
    document.title = art ? art.querySelector('h2').textContent + ' | 부산현대미술관' : title;
    if (art) { scrollTo({ top: 0, behavior: 'instant' }); if (!first) art.querySelector('h2').focus({ preventScroll: true }); }
    else if (inDetail) scrollTo({ top: listY, behavior: 'instant' });
    if (art && h0) stageMorph(art, h0);
    inDetail = !!art;
  };
  addEventListener('hashchange', () => route(false));
  route(true);
})();

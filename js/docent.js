(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });
  const ul = $('.ed-tabs ul'), fit = () => {
    const r = ul.querySelector('[aria-current="page"]').getBoundingClientRect();
    ul.style.setProperty('--dot-x', ((r.left + r.width / 2 - ul.getBoundingClientRect().left - 5) % 10) + 'px');
  };
  fit(); addEventListener('resize', fit); document.fonts.ready.then(fit);

  /* ---------- 전시 해설 일정 ---------- */
  const EVENTS = {"2026-12-18": [["15:00", "r"]], "2026-12-19": [["13:00", "w"], ["15:00", "r"]], "2026-12-20": [["13:00", "w"], ["15:00", "r"]], "2026-12-22": [["15:00", "w"]], "2026-12-23": [["시간협의", "g"], ["15:00", "r"]], "2026-12-24": [["15:00", "w"]], "2026-12-25": [["13:00", "w"], ["15:00", "r"]], "2026-12-26": [["13:00", "w"], ["15:00", "r"]], "2026-12-27": [["13:00", "w"], ["15:00", "r"]], "2026-12-29": [["15:00", "w"]], "2026-12-30": [["시간협의", "g"], ["15:00", "r"]], "2026-12-31": [["15:00", "w"]]}, EXH = {"g": {"no": "단", "name": "단체관람", "title": "단체 도슨트", "desc": "단체 관람객을 위한 전시 해설", "place": "부산현대미술관 전시실", "period": "시간협의", "img": "", "start": "희망일자 협의", "end": "희망일자 협의", "info": ["신청: 희망일자로부터 2주 전 ~ 1주 전 신청 가능", "시간: 협의", "소요시간: 약 30분", "문의: 051-220-7341 / 7352"], "text": "단체 도슨트는 사전에 문의해 일정을 협의한 뒤 진행합니다."}, "w": {"no": "1", "name": "공생 직조", "title": "2026 부산현대미술관 플랫폼_공생 직조", "desc": "지속 가능한 미래 의복의 가능성", "place": "부산현대미술관 전시실 5 (2층)", "period": "2026.12.11–2027.03.07", "img": "images/symbiotic-couture-poster.jpg", "start": "2026. 12. 11.(금)", "end": "2027. 3. 7.(일)", "info": ["소요시간: 약 30분", "참여: 별도의 신청 없이 현장 참여", "문의: 051-220-7341 / 7352"], "text": "2023년에 시작해 4회째를 맞는 연례전 《부산현대미술관 플랫폼》은 올해 지속 가능한 소재와 윤리적 생산 방식을 결합한 미래 의복의 확장성과 가능성을 탐구합니다. 예술적 사유와 초학제적 접근으로 지속가능한 의복에 대한 새로운 감각과 실천의 가능성을 제안합니다."}, "r": {"no": "2", "name": "세상은 어떻게 읽히는가", "title": "세상은 어떻게 읽히는가", "desc": "‘관람’에서 ‘독해’로", "place": "부산현대미술관 전시실 2·3 (지하 1층), 전시실 4 (1층)", "period": "2026.12.11–2027.03.28", "img": "images/reading-world-poster.webp", "start": "2026. 12. 11.(금)", "end": "2027. 3. 28.(일)", "info": ["소요시간: 약 30분", "참여: 별도의 신청 없이 현장 참여", "문의: 051-220-7341 / 7352"], "text": "미술관이 오랫동안 전제로 삼아 온 ‘관람’이라는 수동적 응시를 잠시 멈추고, 관객이 작품과 세계를 읽는 ‘독해’의 행위로 들어서도록 제안하는 전시입니다. 의미가 지연되고 충돌하는 지점에서 해석을 만들어 가는 읽기를 통해, 예술 경험의 중심을 즉각적인 감각에서 해석과 오독의 가능성으로 옮겨 봅니다."}}, WD = '일월화수목금토', CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const pad = n => String(n).padStart(2, '0'), key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const full = k => { const d = new Date(k + 'T00:00:00'); return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.(' + WD[d.getDay()] + ')'; };
  const badge = k => '<i class="dc-no" aria-hidden="true">' + EXH[k].no + '</i>';
  let month = new Date(2026, 11, 1), view = 'cal', opener = null;
  const pop = $('#dcPop'), wrap = $('#dcWrap'), modal = $('#dcModal');

  const closePop = back => {
    if (pop.hidden) return;
    pop.hidden = true;
    $$('.dc-cell.on').forEach(c => c.classList.remove('on'));
    if (opener) { opener.setAttribute('aria-expanded', 'false'); if (back) opener.focus({ preventScroll: true }); }
    opener = null;
  };
  const openPop = btn => {
    closePop();
    const e = EXH[btn.dataset.x];
    pop.className = 'dc-pop ' + btn.dataset.x;
    pop.innerHTML = '<button type="button" class="dc-close" aria-label="팝업 닫기">' + CLOSE + '</button><h3 id="dcPopTitle">' + e.title + '</h3><p class="d">' + e.desc + '</p><p class="pl">' + e.place + '</p><p class="pr">' +
      (btn.dataset.x === 'g' ? full(btn.dataset.day) + ' · 시간협의' : e.period) + '</p>';
    pop.hidden = false;
    opener = btn; btn.setAttribute('aria-expanded', 'true');
    btn.closest('.dc-cell').classList.add('on');
    const w = wrap.getBoundingClientRect(), b = btn.getBoundingClientRect(), h = pop.offsetHeight;
    const left = Math.max(0, Math.min(b.left - w.left + b.width / 2 - 40, w.width - pop.offsetWidth));
    let top = b.bottom - w.top + 8;
    if (b.bottom + h + 16 > innerHeight && b.top - h - 8 > 80) top = b.top - w.top - h - 8;
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    pop.focus({ preventScroll: true });
  };
  const openModal = (day, i) => {
    const [time, x] = EVENTS[day][i], e = EXH[x];
    modal.className = 'dc-modal ' + x;
    modal.innerHTML = '<div class="dc-mhead"><div><h3 id="dcModalTitle">' + e.title + '</h3><p>' + full(day) + ' ' + time + ' 전시 해설</p></div><button type="button" class="dc-close" aria-label="팝업 닫기">' + CLOSE + '</button></div>' +
      '<div class="dc-mbody" tabindex="0"><dl><dt>시작일자</dt><dd>' + e.start + '</dd><dt>종료일자</dt><dd>' + e.end + '</dd><dt>장소</dt><dd class="wide">' + e.place + '</dd></dl>' +
      (e.img ? '<div class="dc-mimg"><img src="' + e.img + '" alt="' + e.title + ' 포스터"></div>' : '') +
      '<h4>도슨트 안내</h4><ul><li>해설 일시: ' + full(day) + ' ' + time + '</li>' + e.info.map(s => '<li>' + s + '</li>').join('') + '</ul>' +
      '<h4>' + (x === 'g' ? '안내' : '전시내용') + '</h4><p class="tx">' + e.text + '</p></div>';
    modal.showModal();
    modal.querySelector('.dc-mbody').scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  };
  modal.addEventListener('click', ev => { if (ev.target === modal || ev.target.closest('.dc-close')) modal.close(); });
  modal.addEventListener('close', () => { document.documentElement.style.overflow = ''; });

  const of = k => (EVENTS[k] || []).map((e, i) => [e[0], e[1], i]).filter(e => $('#dcExh').value === 'all' || e[1] === $('#dcExh').value);
  const days = () => {
    const y = month.getFullYear(), m = month.getMonth();
    return Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => new Date(y, m, i + 1)).filter(d => of(key(d)).length);
  };
  const draw = () => {
    closePop();
    const y = month.getFullYear(), m = month.getMonth(), has = days();
    $('#dcMonth').textContent = y + '년 ' + (m + 1) + '월';
    const first = new Date(y, m, 1).getDay(), last = new Date(y, m + 1, 0).getDate(), cells = Math.ceil((first + last) / 7) * 7;
    $('#dcGrid').innerHTML = Array.from({ length: cells }, (_, i) => {
      const d = new Date(y, m, i - first + 1), n = d.getDate(), k = key(d);
      if (d.getMonth() !== m) return '<div class="dc-cell out"><b>' + n + '</b></div>';
      return '<div class="dc-cell"><b>' + n + '</b>' + of(k).map(([time, x]) =>
        '<button type="button" class="dc-ev ' + x + '" data-day="' + k + '" data-x="' + x + '" aria-expanded="false" aria-haspopup="dialog" aria-label="' + (m + 1) + '월 ' + n + '일 ' + time + ' ' + EXH[x].name + '">' + badge(x) + '<span><em>' + time + '</em><small>' + EXH[x].name + '</small></span></button>').join('') + '</div>';
    }).join('');
    $('#dcRows').innerHTML = has.map(d => {
      const k = key(d), label = pad(d.getMonth() + 1) + '. ' + pad(d.getDate()) + '. (' + WD[d.getDay()] + ')';
      return of(k).map(([time, x, i]) => '<tr class="' + x + '"><td>' + label + '</td><td>' + time + '</td><td><button type="button" class="dc-name" data-day="' + k + '" data-i="' + i + '" aria-haspopup="dialog">' + badge(x) + '<span>' + (x === 'g' ? EXH[x].name : EXH[x].title) + '</span></button></td><td>' + (x === 'g' ? '사전 협의' : '현장 참여') + '</td></tr>').join('');
    }).join('');
    $('#dcCal').hidden = view !== 'cal';
    $('#dcListWrap').hidden = view !== 'list' || !has.length;
    $('#dcEmpty').hidden = has.length > 0;
  };
  $('#dcGrid').addEventListener('click', ev => {
    const b = ev.target.closest('.dc-ev');
    if (!b) return;
    if (b === opener) closePop(); else openPop(b);
  });
  $('#dcRows').addEventListener('click', ev => {
    const tr = ev.target.closest('tr');
    if (!tr) return;
    const b = tr.querySelector('.dc-name');
    openModal(b.dataset.day, +b.dataset.i);
  });
  pop.addEventListener('click', ev => { if (ev.target.closest('.dc-close')) closePop(true); });
  document.addEventListener('click', ev => { if (!ev.target.closest('.dc-pop, .dc-ev')) closePop(); });
  addEventListener('keydown', ev => { if (ev.key === 'Escape') closePop(true); });
  addEventListener('resize', () => closePop());
  $('#dcPrev').addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() - 1, 1); draw(); });
  $('#dcNext').addEventListener('click', () => { month = new Date(month.getFullYear(), month.getMonth() + 1, 1); draw(); });
  $('#dcToday').addEventListener('click', () => { const n = new Date(); month = new Date(n.getFullYear(), n.getMonth(), 1); draw(); });
  $('#dcExh').addEventListener('change', draw);
  $$('.dc-tools [data-view]').forEach(b => b.addEventListener('click', () => {
    view = b.dataset.view;
    $$('.dc-tools [data-view]').forEach(x => x.setAttribute('aria-pressed', x === b));
    draw();
  }));
  draw();
})();

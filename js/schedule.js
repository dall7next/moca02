(() => {
  /* ---------- 월별일정 데이터: 2026년 12월 일정표 기준 ----------
     RANGES(기간 행사): 리스트에는 한 번만 보이고, 달력에는 열린 날마다 표시됩니다.
     DAYS(날짜별 일정): 그 날에만 표시됩니다.
     휴관(임시휴관 기간, 매주 월요일, 1월 1일)은 자동으로 계산합니다.
     시간과 장소는 담당자 확인이 필요합니다. */
  const RANGES = [
    { from: '2026-12-11', to: '2027-03-07', cat: 'exh', tag: '전시', title: '2026 부산현대미술관 플랫폼_공생 직조', short: '플랫폼_공생 직조', time: '', place: '전시실 5 (2층)', ex: 'moca-1714074' },
    { from: '2026-12-11', to: '2027-03-28', cat: 'exh', tag: '전시', title: '세상은 어떻게 읽히는가', short: '세상은 어떻게 읽히는가', time: '', place: '전시실 2·3 (지하 1층), 전시실 4 (1층)', ex: 'moca-1714075' },
    { from: '2026-12-11', to: '2027-03-07', cat: 'prog', tag: '전시연계', title: '관람객 자율 참여 프로그램', short: '관람객 자율 참여', time: '10:00–18:00', place: '' },
    { from: '2026-12-11', to: '2027-03-28', cat: 'book', tag: '책그림섬', title: '2026 하반기 전시 기획서가 《순서대로 엉망진창》', short: '기획서가', time: '', place: '책그림섬 기획서가' },
    { from: '2026-12-19', to: '2027-03-28', cat: 'book', tag: '책그림섬', title: '2026–2027 우리 동그리미 《나무를 보면 어때서》', short: '우리 동그리미', time: '', place: '책그림섬 생태도서코너' },
    { from: '2024-07-05', to: '2099-12-31', cat: 'culture', tag: '문화행사', title: '부산현대미술관 선택', short: '부산현대미술관 선택', time: '', place: '' },
    { from: '2026-11-02', to: '2026-12-10', cat: 'closed', tag: '임시휴관', title: '임시휴관', short: '임시휴관', time: '', place: '' }
  ];
  const DAYS = [
    { d: '2026-12-11', time: '14:00–17:30', cat: 'edu', tag: '교육', title: '2026 부산현대미술관 전문인 대상 교육 《미술작품의 보존과 복원》', short: '전문인 대상 교육', place: '' },
    { d: '2026-12-11', time: '14:00–15:00', cat: 'prog', tag: '전시연계', title: '아티스트 토크 : 노드 트리 코퍼스', short: '아티스트 토크', place: '' },
    { d: '2026-12-11', time: '15:30–16:00', cat: 'prog', tag: '전시연계', title: '라이브 퍼포먼스 : 노드 트리 코퍼스', short: '라이브 퍼포먼스', place: '' },
    { d: '2026-12-15', time: '15:00–16:00', cat: 'prog', tag: '전시연계', title: '아티스트 토크 : ▽그레디언트', short: '아티스트 토크', place: '' },
    { d: '2026-12-16', time: '15:00–16:00', cat: 'prog', tag: '전시연계', title: '아티스트 토크 : 어나더선데이', short: '아티스트 토크', place: '' },
    { d: '2026-12-17', time: '15:00–16:00', cat: 'prog', tag: '전시연계', title: '아티스트 토크 : 탐엑시스트', short: '아티스트 토크', place: '' },
    { d: '2026-12-18', time: '14:00–15:00', cat: 'prog', tag: '전시연계', title: '초청 강연 : 문보리', short: '초청 강연', place: '' },
    { d: '2026-12-18', time: '15:30–16:30', cat: 'prog', tag: '전시연계', title: '아티스트 토크 : 사위', short: '아티스트 토크', place: '' },
    { d: '2026-12-19', time: '10:00–11:00', cat: 'culture', tag: '문화행사', title: '2026 부산현대미술관 연말 친환경 문화행사 《조금 더 푸른 크리스마스》 프로그램 ①', short: '연말 친환경 문화행사 ①', place: '' },
    { d: '2026-12-19', time: '13:00–14:00', cat: 'culture', tag: '문화행사', title: '2026 부산현대미술관 연말 친환경 문화행사 《조금 더 푸른 크리스마스》 프로그램 ②', short: '연말 친환경 문화행사 ②', place: '' },
    { d: '2026-12-19', time: '14:30–15:30', cat: 'culture', tag: '문화행사', title: '2026 부산현대미술관 연말 친환경 문화행사 《조금 더 푸른 크리스마스》 프로그램 ③', short: '연말 친환경 문화행사 ③', place: '' },
    { d: '2026-12-20', time: '10:00–11:00', cat: 'culture', tag: '문화행사', title: '2026 부산현대미술관 연말 친환경 문화행사 《조금 더 푸른 크리스마스》 프로그램 ①', short: '연말 친환경 문화행사 ①', place: '' },
    { d: '2026-12-20', time: '13:00–14:00', cat: 'culture', tag: '문화행사', title: '2026 부산현대미술관 연말 친환경 문화행사 《조금 더 푸른 크리스마스》 프로그램 ②', short: '연말 친환경 문화행사 ②', place: '' },
    { d: '2026-12-25', time: '', cat: 'holiday', tag: '공휴일', title: '성탄절', short: '성탄절', place: '' }
  ];
  const TODAY = { y: 2026, m: 12, d: 4 };
  const WK = ['일', '월', '화', '수', '목', '금', '토'];
  const ORDER = { exh: 0, prog: 1, book: 2, culture: 3, edu: 4, holiday: 5, closed: 6 };
  let cy = TODAY.y, cm = TODAY.m, view = 'list', q = '';

  const $ = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const dow = (y, m, d) => new Date(y, m - 1, d).getDay();
  const dstr = (y, m, d) => y + '-' + pad(m) + '-' + pad(d);
  const fmt = s => s.slice(2).replace(/-/g, '.');
  const byTime = (a, b) => (a.time || '') < (b.time || '') ? -1 : (a.time || '') > (b.time || '') ? 1 : 0;
  const hit = x => !q || [x.title, x.short, x.place, x.tag].some(v => String(v || '').replace(/\s/g, '').toLowerCase().includes(q));

  /* 휴관 사유: 임시휴관 기간이 먼저, 그다음 1월 1일, 매주 월요일 */
  function closure(y, m, d) {
    const s = dstr(y, m, d);
    if (RANGES.some(r => r.cat === 'closed' && s >= r.from && s <= r.to)) return '임시휴관';
    if (m === 1 && d === 1) return '휴관';
    if (dow(y, m, d) === 1) return '휴관';
    return '';
  }

  function monthData(y, m) {
    const last = new Date(y, m, 0).getDate();
    const first = dstr(y, m, 1), end = dstr(y, m, last);
    const ranges = RANGES.filter(r => r.from <= end && r.to >= first && hit(r))
      .sort((a, b) => ORDER[a.cat] - ORDER[b.cat] || (a.from < b.from ? -1 : a.from > b.from ? 1 : 0));
    const rows = [];
    for (let d = 1; d <= last; d++) {
      const s = dstr(y, m, d), c = closure(y, m, d);
      if (c === '임시휴관') continue;
      const cr = c ? { d: s, time: '', cat: 'closed', tag: '휴관', title: (m === 1 && d === 1) ? '신정 휴관' : '휴관', place: '' } : null;
      if (cr && hit(cr)) rows.push(cr);
      DAYS.filter(x => x.d === s && hit(x)).sort(byTime).forEach(x => rows.push(x));
    }
    return { ranges, rows };
  }

  function renderList(data) {
    const { ranges, rows } = data;
    const hasEvents = ranges.some(r => r.cat !== 'closed') || rows.some(r => r.cat !== 'closed');
    let html = hasEvents ? '' : '<li class="sch-empty">' + (q ? '검색 결과가 없습니다.' : '이 달에 등록된 전시·행사 일정이 없습니다.') + '</li>';
    if (ranges.length) {
      html += '<li class="sch-sec">기간 행사 · 전시</li>';
      html += ranges.map(r => '<li class="sch-row range' + (r.cat === 'closed' ? ' is-closed' : '') + '">'
        + '<div class="c-date"><b>' + fmt(r.from) + '</b><small>~ ' + (r.to.slice(0, 4) === '2099' ? '지속' : fmt(r.to)) + '</small></div>'
        + '<div class="c-time">' + esc(r.time || '-') + '</div>'
        + '<div class="c-title"><strong>' + (r.ex ? '<button type="button" class="ex-open" data-ex="' + r.ex + '">' + esc(r.title) + '</button>' : esc(r.title)) + '</strong>' + (r.place ? '<small>' + esc(r.place) + '</small>' : '') + '</div>'
        + '<div class="c-cat"><span class="sch-tag ' + r.cat + '">' + esc(r.tag) + '</span></div></li>').join('');
    }
    if (rows.length) {
      html += '<li class="sch-sec">날짜별 일정</li>';
      let prev = '';
      rows.forEach(x => {
        const [y, m, d] = x.d.split('-').map(Number), w = dow(y, m, d);
        const first = x.d !== prev; prev = x.d;
        html += '<li class="sch-row' + (x.cat === 'closed' ? ' is-closed' : '') + (first ? '' : ' same') + '">'
          + '<div class="c-date">' + (first ? '<b>' + d + '</b><span class="' + (w === 0 ? 'sun' : w === 6 ? 'sat' : '') + '">(' + WK[w] + ')</span>' : '') + '</div>'
          + '<div class="c-time">' + esc(x.time || '-') + '</div>'
          + '<div class="c-title"><strong>' + esc(x.title) + '</strong>' + (x.place ? '<small>' + esc(x.place) + '</small>' : '') + '</div>'
          + '<div class="c-cat"><span class="sch-tag ' + x.cat + '">' + esc(x.tag) + '</span></div></li>';
      });
    }
    $('#schList').innerHTML = html;
  }

  function renderCal() {
    const first = dow(cy, cm, 1), last = new Date(cy, cm, 0).getDate();
    let html = WK.map((w, i) => '<div class="wk' + (i === 0 ? ' sun' : i === 6 ? ' sat' : '') + '">' + w + '</div>').join('');
    for (let i = 0; i < first; i++) html += '<div class="blank" aria-hidden="true"></div>';
    for (let d = 1; d <= last; d++) {
      const s = dstr(cy, cm, d), w = dow(cy, cm, d), c = closure(cy, cm, d);
      const isToday = cy === TODAY.y && cm === TODAY.m && d === TODAY.d;
      let inner = '';
      if (c) {
        if (hit({ title: c, tag: c })) inner += '<span class="chip closed">' + c + '</span>';
      } else {
        RANGES.filter(r => r.cat === 'exh' && s >= r.from && s <= r.to && hit(r)).forEach(r => {
          const label = esc(r.short || r.title), tt = esc(r.title);
          inner += r.ex
            ? '<button type="button" class="chip ' + r.cat + ' ex-open" data-ex="' + r.ex + '" title="' + tt + '">' + label + '</button>'
            : '<span class="chip ' + r.cat + '" title="' + tt + '">' + label + '</span>';
        });
      }
      DAYS.filter(x => x.d === s && hit(x)).sort(byTime).forEach(x => {
        inner += '<span class="chip ' + x.cat + '" title="' + esc(x.title) + '">' + (x.time ? esc(x.time) + ' ' : '') + esc(x.short || x.title) + '</span>';
      });
      html += '<div class="day' + (isToday ? ' today' : '') + '">'
        + '<span class="dn' + (w === 0 ? ' sun' : w === 6 ? ' sat' : '') + '">' + d + '</span>' + inner + '</div>';
    }
    $('#schCal').innerHTML = html;
  }

  function render() {
    $('#schLabel').textContent = cy + '년 ' + cm + '월';
    renderList(monthData(cy, cm));
    renderCal();
    document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
    $('#schBody').classList.toggle('is-cal', view === 'cal');
  }

  $('#schPrev').onclick = () => { cm--; if (cm === 0) { cm = 12; cy--; } render(); };
  $('#schNext').onclick = () => { cm++; if (cm === 13) { cm = 1; cy++; } render(); };
  $('#schToday').onclick = () => { cy = TODAY.y; cm = TODAY.m; render(); };
  $('#schSearch').addEventListener('input', e => { q = e.target.value.replace(/\s/g, '').toLowerCase(); render(); });

  /* 전시 상세 팝업: 전시 페이지의 상세 내용(?embed=1)을 500×500 창에 띄웁니다 */
  const exPop = $('#exPop'), exFrame = $('#exPopFrame');
  function openEx(id, title) {
    $('#exPopTitle').textContent = title;
    exFrame.title = title + ' 상세 정보';
    exFrame.src = 'exhibition.html?embed=1#detail/' + id;
    exPop.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    $('#exPopClose').focus();
  }
  function closeEx() {
    exPop.hidden = true;
    exFrame.src = 'about:blank';
    document.documentElement.style.overflow = '';
  }
  const onExClick = e => {
    const b = e.target.closest('.ex-open');
    if (!b) return;
    const r = RANGES.find(x => x.ex === b.dataset.ex);
    openEx(b.dataset.ex, r ? r.title : '');
  };
  $('#schList').addEventListener('click', onExClick);
  $('#schCal').addEventListener('click', onExClick);
  $('#exPopClose').addEventListener('click', closeEx);
  exPop.addEventListener('click', e => { if (e.target === exPop) closeEx(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !exPop.hidden) closeEx(); });
  document.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { view = b.dataset.view; render(); }));

  /* 상단 메뉴 고정과 맨 위로 버튼: 다른 페이지와 같게 */
  const hd = document.querySelector('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  render();
})();

/* ==========================================================================
   부산현대미술관 AI 도슨트 (캐릭터 동작 · 말풍선 · 채팅창)
   - 캐릭터 그림은 moca-mascot.js, 모양은 moca-chat.css, 이 파일은 moca-common.js 가 불러옵니다.
   - 지금 답변은 AI가 아니라 홈페이지에 있는 안내를 낱말로 찾아 보여 주는 예시입니다.
     실제 AI를 붙일 때는 answer(질문) 함수만 서버 호출로 바꾸면 됩니다.
   ========================================================================== */
(function () {
  'use strict';
  if (window.mocaChat) return;

  var AVATAR = 'images/ai-docent.svg?v=2';
  var KEY = 'mocaChatLog';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var I = {
    help: ico('<circle cx="12" cy="12" r="9"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.7 2.5c-.7.3-1.1.9-1.1 1.6v.4"/><path d="M12 17.2h.01"/>'),
    close: ico('<path d="M6 6l12 12M18 6L6 18"/>'),
    mic: ico('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'),
    send: ico('<path d="M21 3L3 10.5l7 3.5 3.5 7z"/><path d="M10 14l11-11"/>'),
    stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/></svg>',
    crown: ico('<path d="M4 18h16M4 15l-1-8 5 3.5L12 5l4 5.5L21 7l-1 8z"/>'),
    list: ico('<path d="M3.5 6.5l1.7 1.7 3-3.2M3.5 17l1.7 1.7 3-3.2M12 6.5h9M12 12h9M12 17.5h9"/>'),
    info: ico('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
    clip: ico('<path d="M16 7.5v9a4 4 0 0 1-8 0V6a2.7 2.7 0 0 1 5.4 0v9.5a1.4 1.4 0 0 1-2.8 0V8"/>'),
    ban: ico('<circle cx="12" cy="12" r="9"/><path d="M5.7 5.7l12.6 12.6"/>')
  };

  /* ---------------- 답변 자료 (홈페이지 안내 내용) ---------------- */
  var EXHIBITS = [
    { t: 'Re: 새-새-의자', from: '2024-03-15', to: null, place: '지상 1층, 야외정원 등', id: 're-saesae-chair' },
    { t: '패트릭 블랑: 수직정원', from: '2018-06-16', to: null, place: '미술관 외벽', id: 'patrick-blanc' },
    { t: '2026 부산현대미술관 플랫폼_공생 직조', from: '2026-12-11', to: '2027-03-07', place: '전시실 5 (2층)', id: 'moca-1714074' },
    { t: '세상은 어떻게 읽히는가', from: '2026-12-11', to: '2027-03-28', place: '전시실 2·3 (지하 1층), 전시실 4 (1층)', id: 'moca-1714075' }
  ];
  var PROGRAMS = [
    { t: '전문인 대상 교육 〈미술작품의 보존과 복원〉', from: '2026-12-11', to: '2026-12-11', info: '14:00–16:00, 강의실(2층), 신청 마감 12. 10.(목) 17:00' }
  ];

  /* 임시휴관 (공지사항·일정 페이지와 같은 날짜) */
  var CLOSED = { from: '2026-11-02', to: '2026-12-10', open: '2026-12-11' };

  var SRC = {
    exh: { t: '전시', h: 'exhibition.html', q: '진행·예정 전시의 기간과 장소를 안내하는 페이지입니다.' },
    visit: { t: '관람 안내', h: 'visit.html', q: '운영시간 화~일 10:00~18:00(17:30 입장마감), 매주 월요일 휴관, 관람료 무료(일부 전시 유료).' },
    resv: { t: '온라인 예약', h: 'reservation.html', q: '관람·프로그램 예약은 부산시 통합예약시스템(reserve.busan.go.kr)에서 진행됩니다.' },
    way: { t: '오시는 길', h: 'directions.html', q: '부산광역시 사하구 낙동남로 1191. 도시철도 1호선 하단역 3번 출구에서 명지 방면 버스 환승.' },
    docent: { t: '도슨트', h: 'docent.html', q: '전시 해설은 약 30분이며, 단체 외 정규 해설은 신청 없이 현장에서 참여합니다.' },
    edu: { t: '교육', h: 'education.html', q: '어린이·가족·성인 대상 교육 프로그램 목록입니다.' },
    floor: { t: '층별안내', h: 'floors.html', q: '지하 1층부터 옥상까지 전시실과 편의시설 위치를 안내합니다.' },
    col: { t: '소장품', h: 'collection.html', q: '부산현대미술관 소장품을 살펴볼 수 있습니다.' },
    arch: { t: '모카이브', h: 'archive.html', q: '미술 도서와 아카이브를 이용하는 공간입니다.' },
    org: { t: '조직 및 운영', h: 'organization.html', q: '부서별 담당 업무와 전화번호를 안내합니다.' }
  };

  var CHIPS = ['지금 전시', '관람안내', '예약안내', '오시는길'];

  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function md(s) { return +s.slice(5, 7) + '. ' + +s.slice(8, 10) + '.'; }
  function dot(s) { return s.replace(/-/g, '. ') + '.'; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }

  function exhibitions(q) {
    var now = new Date(), a = new Date(now), b = new Date(now), label = '오늘(' + md(ymd(now)) + ')';
    if (/주말/.test(q)) {
      var w = now.getDay(), sat = addDays(now, w === 0 ? -1 : 6 - w);
      if (/다음/.test(q)) sat = addDays(sat, 7);
      a = sat; b = addDays(sat, 1); label = (/다음/.test(q) ? '다음' : '이번') + ' 주말(' + md(ymd(a)) + '~' + md(ymd(b)) + ')';
    } else if (/내일/.test(q)) {
      a = b = addDays(now, 1); label = '내일(' + md(ymd(a)) + ')';
    } else if (/(이번|다음)\s*달/.test(q)) {
      var n = /다음/.test(q) ? 1 : 0;
      a = new Date(now.getFullYear(), now.getMonth() + n, 1); b = new Date(now.getFullYear(), now.getMonth() + n + 1, 0);
      label = (a.getMonth() + 1) + '월';
    }
    var s = ymd(a), e = ymd(b), notice = [];
    /* 묻는 날짜가 모두 임시휴관이면 알리고, 다시 여는 날의 전시를 안내 */
    if (s >= CLOSED.from && e <= CLOSED.to) {
      notice = [label + '은 임시휴관 기간(' + md(CLOSED.from) + '~' + md(CLOSED.to) + ')이라 관람할 수 없습니다.'];
      s = e = CLOSED.open; label = md(CLOSED.open) + ' 다시 문을 열면';
    }
    var on = EXHIBITS.filter(function (x) { return x.from <= e && (!x.to || x.to >= s); });
    var soon = EXHIBITS.filter(function (x) { return x.from > e; });
    var lines = notice.concat(label + ' 관람할 수 있는 전시는 ' + on.length + '개입니다.');
    on.forEach(function (x) { lines.push('《' + x.t + '》 ' + x.place + (x.to ? ' · ' + (x.to.slice(0, 4) === s.slice(0, 4) ? md(x.to) : dot(x.to)) + '까지' : ' · 상설')); });
    if (soon.length) {
      lines.push('곧 열리는 전시');
      soon.forEach(function (x) { lines.push('《' + x.t + '》 ' + dot(x.from) + ' 시작'); });
    }
    return { lines: lines, links: on.concat(soon).map(function (x) { return { t: x.t, h: 'exhibition.html#detail/' + x.id }; }), src: 'exh', chips: ['관람안내', '전시해설', '오시는길'] };
  }

  function programs() {
    var today = ymd(new Date());
    var list = PROGRAMS.filter(function (p) { return p.to >= today; });
    var lines = list.length ? ['예정된 교육 프로그램입니다.'] : ['지금 안내할 수 있는 예정 프로그램이 없습니다. 교육 페이지에서 확인해 주세요.'];
    list.forEach(function (p) { lines.push(dot(p.from) + ' ' + p.t); lines.push(p.info); });
    return { lines: lines, links: [{ t: '교육 프로그램 보기', h: 'education.html' }], src: 'edu', chips: ['예약안내', '전시해설'] };
  }

  function A(lines, src, links, chips) { return { lines: lines, src: src, links: links || [], chips: chips || CHIPS }; }

  /* [낱말 규칙, 답변]. 위에 있을수록 먼저 답합니다. */
  var RULES = [
    [/해설|도슨트\s*(시간|프로그램|투어|신청)/, function () { return A(['전시 해설은 약 30분 동안 진행되며, 단체가 아니면 신청 없이 현장에서 참여합니다.', '일정은 전시에 따라 달라집니다. 단체 해설은 희망일 2주~1주 전에 문의해 주세요.', '문의 051-220-7341, 7352'], 'docent', [{ t: '해설 일정 보기', h: 'docent.html' }], ['지금 전시', '예약안내']); }],
    [/주차/, function () { return A(['주차장은 승용차 100면이며 유료입니다.', '10분당 100원, 1일 2,400원입니다.', '이용시간은 09:00~19:00이고, 승용차 요일제를 적용합니다.'], 'way', [{ t: '주차 안내 보기', h: 'directions.html' }], ['오시는길', '관람안내']); }],
    [/오시는|가는\s*(길|법|방법)|어떻게\s*(가|와)|지하철|버스|주소|위치가|교통|하단역/, function () { return A(['주소는 부산광역시 사하구 낙동남로 1191(하단동), 을숙도입니다.', '도시철도 1호선 하단역 3번 출구로 나와 하단역환승센터에서 명지 방면 버스를 타고 "부산현대미술관" 정류소에서 내리세요.'], 'way', [{ t: '지도와 길찾기', h: 'directions.html' }], ['주차', '관람안내']); }],
    [/수유|기저귀/, function () { return A(['수유실은 지하 1층에 있습니다.'], 'floor', [{ t: '지하 1층 보기', h: 'floors.html#b1' }], ['물품보관함', '휠체어']); }],
    [/보관함|락커|짐/, function () { return A(['물품보관함은 1층에 있습니다.'], 'floor', [{ t: '1층 보기', h: 'floors.html#1f' }], ['휠체어', '수유실']); }],
    [/휠체어|유아차|유모차|장애/, function () { return A(['유아차와 휠체어는 1층 안내데스크에서 이용하실 수 있습니다.', '문의 051-220-7400'], 'visit', [{ t: '편의시설 보기', h: 'visit.html' }], ['수유실', '물품보관함']); }],
    [/화장실/, function () { return A(['화장실은 지하 1층부터 옥상까지 층마다 있습니다.'], 'floor', [{ t: '층별 위치 보기', h: 'floors.html' }], ['수유실', '카페']); }],
    [/카페|레스토랑|식당|커피|밥|먹/, function () { return A(['카페는 1층에, 레스토랑은 옥상(4층)에 있습니다.'], 'floor', [{ t: '1층 보기', h: 'floors.html#1f' }, { t: '옥상 보기', h: 'floors.html#rf' }], ['뮤지엄숍', '관람안내']); }],
    [/숍|샵|기념품|굿즈/, function () { return A(['뮤지엄숍은 1층에 있습니다. 17:30 입장마감, 17:40 결제마감입니다.'], 'floor', [{ t: '1층 보기', h: 'floors.html#1f' }], ['카페', '관람안내']); }],
    [/책그림섬|어린이\s*도서관/, function () { return A(['어린이 도서관 책그림섬은 지하 1층에 있습니다.'], 'floor', [{ t: '지하 1층 보기', h: 'floors.html#b1' }], ['모카이브', '교육 프로그램']); }],
    [/모카이브|아카이브|도서|자료실/, function () { return A(['미술 도서와 자료를 보는 모카이브는 3층에 있습니다.'], 'arch', [{ t: '모카이브 보기', h: 'archive.html' }], ['책그림섬', '관람안내']); }],
    [/소장품|작품\s*수집/, function () { return A(['소장품은 홈페이지에서 살펴볼 수 있고, 전시실 1(지하 1층)은 소장품섬입니다.'], 'col', [{ t: '소장품 보기', h: 'collection.html' }], ['지금 전시', '전시해설']); }],
    [/전시실|층|어디(에)?\s*있/, function () { return A(['전시실 1·2·3은 지하 1층, 전시실 4는 1층, 전시실 5는 2층에 있습니다.'], 'floor', [{ t: '층별안내 보기', h: 'floors.html' }], ['지금 전시', '화장실']); }],
    [/교육|프로그램|강좌|체험|수업/, function () { return programs(); }],
    [/예약|신청|단체/, function () { return A(['관람·프로그램 예약은 부산시 통합예약시스템에서 진행합니다.', '유치원과 초·중·고 단체관람은 사전예약이 꼭 필요합니다.', '문의 051-220-7400'], 'resv', [{ t: '온라인 예약', h: 'reservation.html' }], ['관람안내', '전시해설']); }],
    [/요금|입장료|관람료|가격|무료|유료|얼마/, function () { return A(['관람료는 무료입니다.', '일부 기획전과 특별전은 유료로 운영할 수 있습니다.'], 'visit', [{ t: '관람 안내 보기', h: 'visit.html' }], ['예약안내', '지금 전시']); }],
    [/관람\s*안내|시간|몇\s*시|휴관|월요일|운영|열어|여나|닫|휴일|관람/, function (q) { if (/전시/.test(q) && !/시간|휴관|안내/.test(q)) return exhibitions(q); var today = ymd(new Date()), lines = ['운영시간은 화~일 10:00~18:00이며 17:30에 입장을 마감합니다.', '휴관일은 매주 월요일, 1월 1일, 설·추석 당일입니다. 월요일이 공휴일이면 다음 날 쉽니다.', '관람료는 무료(일부 전시 유료)입니다.']; if (today >= CLOSED.from && today <= CLOSED.to) lines.unshift('지금은 임시휴관 기간(' + md(CLOSED.from) + '~' + md(CLOSED.to) + ')입니다. ' + md(CLOSED.open) + '부터 관람할 수 있습니다.'); return A(lines,'visit', [{ t: '관람 안내 보기', h: 'visit.html' }], ['예약안내', '오시는길']); }],
    [/전시|작품|볼\s*만|주말|오늘|내일/, function (q) { return exhibitions(q); }],
    [/전화|문의|연락|담당/, function () { return A(['대표전화는 051-220-7400입니다.', '업무별 담당 번호는 조직 및 운영에서 찾을 수 있습니다.'], 'org', [{ t: '담당자 찾기', h: 'organization.html' }]); }],
    [/안녕|하이|hello|반가/i, function () { return A(['안녕하세요! 전시, 관람시간, 예약, 오시는 길을 물어보세요.']); }],
    [/고마|감사|좋아/, function () { return A(['도움이 되었다니 기뻐요. 즐거운 관람 되세요!']); }]
  ];

  function answer(q) {
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(q)) return RULES[i][1](q);
    return A(['아직 그 질문의 답은 준비하지 못했어요.', '아래 주제를 고르거나 대표전화 051-220-7400으로 문의해 주세요.'], null);
  }

  /* ---------------- 채팅창 ---------------- */
  var win, log, input, form, micBtn, stopBtn, sendBtn, help, status, lastFocus;
  var history = [];
  try { history = JSON.parse(sessionStorage.getItem(KEY)) || []; } catch (e) { history = []; }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(history.slice(-60))); } catch (e) {} }
  function nowText() { return new Date().toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' }); }
  function bottom() { log.scrollTop = log.scrollHeight; }

  function guide(n, icon, title, body) {
    return '<li><span class="mchat-num">' + n + '</span><div><h3>' + icon + title + '</h3>' + body + '</div></li>';
  }
  function avatar() {
    var box = el('span', 'mchat-ava'), img = el('img');
    img.src = AVATAR; img.alt = ''; img.width = 40; img.height = 40;
    box.appendChild(img);
    return box;
  }

  /* 머리의 캐릭터는 그림을 화면에 직접 넣어 눈을 움직임 (불러오지 못하면 그림 그대로) */
  function liveFace() {
    var face = win.querySelector('.mchat-face');
    if (!window.fetch) return;
    fetch(AVATAR).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var svg = t && new DOMParser().parseFromString(t, 'image/svg+xml').documentElement;
      if (!svg || svg.nodeName !== 'svg') return;
      svg.setAttribute('aria-hidden', 'true');
      face.textContent = '';
      face.appendChild(document.importNode(svg, true));
    }).catch(function () {});
  }
  /* 눈이 마우스(손가락)가 있는 쪽을 봄 */
  function look(e) {
    if (!win || win.hidden) return;
    var face = win.querySelector('.mchat-face'), eyes = face.querySelector('.eyes');
    if (!eyes) return;
    var r = face.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.42);
    var d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 90), x = dx / d * k, y = dy / d * k;
    eyes.style.transform = 'translate(' + (x * 2.2).toFixed(2) + 'px,' + (y * 1.8).toFixed(2) + 'px)';
    eyes.querySelectorAll('.pupil').forEach(function (p) { p.style.transform = 'translate(' + (x * 1.8).toFixed(2) + 'px,' + (y * 1.8).toFixed(2) + 'px)'; });
  }
  addEventListener('pointermove', look, { passive: true });
  addEventListener('pointerdown', look, { passive: true });

  function build() {
    win = el('section', 'mchat');
    win.id = 'mocaChat';
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', 'AI 도슨트 채팅');
    win.hidden = true;
    win.innerHTML =
      '<div class="mchat-head">' +
        '<div class="mchat-top">' +
          '<span class="mchat-face"><img src="' + AVATAR + '" alt="" width="70" height="70"></span>' +
          '<div><p class="mchat-kicker">ai docent</p><h2 class="mchat-name"><b>bMoCA</b> 도슨트<i aria-hidden="true"></i></h2></div>' +
          '<div class="mchat-tools"><button type="button" class="mchat-helpbtn" aria-expanded="false">' + I.help + '<span>이용안내</span></button>' +
          '<button type="button" class="mchat-x" aria-label="채팅창 닫기">' + I.close + '</button></div>' +
        '</div>' +
        '<p class="mchat-lead">부산현대미술관이 궁금하다면?</p>' +
        '<p class="mchat-note">' + I.info + 'AI 도슨트는 계속 공부 중이라 답변에 실수가 있을 수 있습니다.</p>' +
      '</div>' +
      '<div class="mchat-rule" aria-hidden="true"></div>' +
      '<div class="mchat-body">' +
        '<div class="mchat-log" role="log" aria-live="polite" tabindex="0"></div>' +
        '<div class="mchat-help" hidden><div class="mchat-sheet" role="dialog" aria-labelledby="mchatHelpT">' +
          '<div class="mchat-sheet-h"><h2 id="mchatHelpT">' + I.help + '이용안내</h2><button type="button" class="mchat-help-x">' + I.close + '<span>닫기</span></button></div>' +
          '<hr>' +
          '<ol>' +
            guide(1, I.mic, '말로 물어보세요', '<p>아래 마이크 버튼을 누른 후 대화하듯 질문할 수 있습니다. 말이 끝나면 자동으로 전송됩니다. 음성으로 물으면 답변 내용을 요약해서 읽어 드립니다.</p>') +
            guide(2, I.crown, '이렇게 물으면 잘 찾아요', '<p>한 번에 하나씩, 구체적으로 물어보세요. 기간·장소를 함께 적으면 훨씬 정확해집니다.</p><p class="ex"><b class="good">좋아요</b> : “이번 달 전시 작품 알려줘”<br><b class="bad">아쉬워요</b> : “전시”</p>') +
            guide(3, I.list, '답변의 근거를 볼 수 있어요', '<p>답변 끝의 출처 표시에 마우스를 올리면 참고한 내용이 나타납니다. 휴대전화에서는 가볍게 누르면 같은 내용이 나옵니다.</p>') +
            guide(4, I.clip, '이전 대화도 볼 수 있어요', '<p>대화창을 위로 밀어 올리면 지난 대화가 이어서 나옵니다.</p>') +
            guide(5, I.ban, '답이 길면 멈출 수 있어요', '<p>답변이 나오는 동안 정지 버튼을 누르면 거기서 멈춥니다. 그때까지 나온 내용은 그대로 남습니다.</p>') +
          '</ol>' +
        '</div></div>' +
      '</div>' +
      '<div class="mchat-foot">' +
        '<p class="mchat-status" role="status"></p>' +
        '<form class="mchat-form">' +
          '<textarea rows="1" maxlength="200" aria-label="질문 입력" placeholder="질문을 입력하고 엔터키를 누르세요" enterkeyhint="send"></textarea>' +
          '<button type="button" class="mchat-mic" aria-label="말로 질문하기" aria-pressed="false">' + I.mic + '</button>' +
          '<button type="submit" class="mchat-send" aria-label="보내기" disabled>' + I.send + '</button>' +
          '<button type="button" class="mchat-stop" aria-label="답변 멈추기" disabled>' + I.stop + '</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(win);
    liveFace();

    log = win.querySelector('.mchat-log');
    input = win.querySelector('textarea');
    form = win.querySelector('.mchat-form');
    micBtn = win.querySelector('.mchat-mic');
    stopBtn = win.querySelector('.mchat-stop');
    sendBtn = win.querySelector('.mchat-send');
    help = win.querySelector('.mchat-help');
    status = win.querySelector('.mchat-status');

    win.querySelector('.mchat-x').addEventListener('click', close);
    win.querySelector('.mchat-helpbtn').addEventListener('click', function () { toggleHelp(help.hidden); });
    win.querySelector('.mchat-help-x').addEventListener('click', function () { toggleHelp(false); });
    help.addEventListener('click', function (e) { if (e.target === help) toggleHelp(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
    input.addEventListener('input', grow);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); ask(input.value); } });
    stopBtn.addEventListener('click', stop);
    micBtn.addEventListener('click', listen);
    win.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (!help.hidden) toggleHelp(false); else close();
    });
    /* 출처: 마우스가 없는 기기에서는 눌러서 열고 닫음 */
    log.addEventListener('click', function (e) {
      var b = e.target.closest('.mchat-src > button');
      log.querySelectorAll('.mchat-src.open').forEach(function (s) { if (!b || s !== b.parentNode) s.classList.remove('open'); });
      if (b) { b.parentNode.classList.toggle('open'); b.setAttribute('aria-expanded', b.parentNode.classList.contains('open')); if (b.parentNode.classList.contains('open')) b.parentNode.scrollIntoView({ block: 'nearest' }); }
    });

    if (history.length) history.forEach(function (m) { if (m.r === 'u') userRow(m); else botRow(m, true); });
    else botRow({ a: { lines: ['안녕하세요! 부산현대미술관 AI 도슨트입니다. 무엇을 도와드릴까요?'], chips: CHIPS, links: [] }, t: nowText() }, true);
  }

  function grow() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 96) + 'px';
    sendBtn.disabled = !input.value.trim();
  }

  function toggleHelp(on) {
    help.hidden = !on;
    win.querySelector('.mchat-helpbtn').setAttribute('aria-expanded', on);
    (on ? win.querySelector('.mchat-help-x') : win.querySelector('.mchat-helpbtn')).focus();
  }

  function userRow(m) {
    var row = el('div', 'mchat-row me');
    row.appendChild(el('div', 'mchat-bubble', m.q));
    row.appendChild(el('time', null, m.t));
    log.appendChild(row);
  }

  /* 답변 한 칸을 만들고, 한 글자씩 보여 줄 조각 목록을 돌려줌 */
  function botRow(m, instant) {
    var a = m.a, row = el('div', 'mchat-row bot'), col = el('div', 'mchat-col'), bubble = el('div', 'mchat-bubble'), extra = el('div', 'mchat-extra'), parts = [];
    a.lines.forEach(function (line) {
      var p = el('p', line.charAt(0) === '《' ? 'item' : null, instant ? line : '');
      bubble.appendChild(p); parts.push({ n: p, s: line });
    });
    if (a.links.length) {
      var ls = el('div', 'mchat-links');
      a.links.forEach(function (l) { var x = el('a', null, l.t); x.href = l.h; ls.appendChild(x); });
      extra.appendChild(ls);
    }
    if (a.src && SRC[a.src]) {
      var s = SRC[a.src], box = el('div', 'mchat-src'), b = el('button', null, s.t), pop = el('div', 'mchat-pop'), go = el('a', null, s.t + ' 화면 보기 ↗');
      b.type = 'button'; b.setAttribute('aria-expanded', 'false'); go.href = s.h;
      pop.appendChild(el('p', 'ref', 'reference')); pop.appendChild(el('strong', null, s.t)); pop.appendChild(el('hr'));
      pop.appendChild(el('p', 'txt', s.q)); pop.appendChild(go);
      box.appendChild(el('span', null, '출처')); box.appendChild(b); box.appendChild(pop); extra.appendChild(box);
    }
    var meta = el('div', 'mchat-meta');
    meta.appendChild(el('time', null, m.t));
    if (a.chips && a.chips.length) {
      var cs = el('div', 'mchat-chips');
      a.chips.forEach(function (c) { var x = el('button', null, c); x.type = 'button'; x.addEventListener('click', function () { ask(c); }); cs.appendChild(x); });
      meta.appendChild(cs);
    }
    col.appendChild(bubble); col.appendChild(extra); col.appendChild(meta);
    row.appendChild(avatar()); row.appendChild(col); log.appendChild(row);
    return { row: row, col: col, parts: parts };
  }

  var job = null;
  function ask(q, byVoice) {
    q = (q || '').trim();
    if (!q) return;
    stop();
    input.value = ''; grow();
    var mine = { r: 'u', q: q, t: nowText() };
    history.push(mine); userRow(mine);
    var a = answer(q), m = { r: 'b', a: a, t: nowText() };
    var wait = el('div', 'mchat-row bot typing');
    wait.innerHTML = '<div class="mchat-bubble" aria-label="답변을 찾는 중"><i></i><i></i><i></i></div>';
    wait.insertBefore(avatar(), wait.firstChild);
    log.appendChild(wait); bottom();
    stopBtn.disabled = false;
    job = { wait: wait, m: m };
    job.timer = setTimeout(function () {
      wait.remove();
      var r = botRow(m, reduce);
      job.view = r; job.wait = null;
      if (byVoice) speak(a.lines.slice(0, 3).join(' '));
      if (reduce) return finish();
      r.col.classList.add('writing');
      var i = 0, j = 0;
      job.timer = setInterval(function () {
        var p = r.parts[i];
        if (!p) return finish();
        j += 2;
        p.n.textContent = p.s.slice(0, j);
        if (j >= p.s.length) { i++; j = 0; }
        bottom();
      }, 22);
    }, reduce ? 0 : 550);
  }

  /* 답변이 끝났거나 멈춘 만큼만 기록 */
  function finish() {
    if (!job) return;
    clearTimeout(job.timer); clearInterval(job.timer);
    if (job.view) {
      job.view.col.classList.remove('writing');
      var shown = job.view.parts.map(function (p) { return p.n.textContent; }).filter(Boolean);
      var cut = shown.join('') !== job.m.a.lines.join('');
      if (cut) job.m.a = { lines: shown, links: [], chips: job.m.a.chips, src: job.m.a.src };
      history.push(job.m);
    }
    job = null; stopBtn.disabled = true; save(); bottom();
  }

  function stop() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (!job) return;
    if (job.wait) job.wait.remove();
    if (job.view) {
      job.view.row.querySelectorAll('p').forEach(function (p) { if (!p.textContent) p.remove(); });
      job.view.col.querySelector('.mchat-extra').remove();
    }
    finish();
  }

  function speak(text) {
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text.replace(/[《》〈〉]/g, ''));
    u.lang = 'ko-KR';
    speechSynthesis.speak(u);
  }

  var rec = null;
  function say(text) { status.textContent = text; clearTimeout(say.t); if (text) say.t = setTimeout(function () { status.textContent = ''; }, 4000); }
  function listen() {
    if (rec) { rec.stop(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!window.isSecureContext) return say('음성 질문은 보안 연결(https) 주소에서 사용할 수 있습니다.');
    if (!SR) return say('이 브라우저는 음성 질문을 지원하지 않습니다.');
    rec = new SR();
    rec.lang = 'ko-KR'; rec.interimResults = true;
    var heard = '';
    rec.onresult = function (e) { heard = Array.prototype.map.call(e.results, function (r) { return r[0].transcript; }).join(''); input.value = heard; grow(); };
    rec.onerror = function (e) { heard = ''; say(e.error === 'not-allowed' ? '마이크 사용을 허용해 주세요.' : '잘 듣지 못했어요. 다시 말씀해 주세요.'); };
    rec.onend = function () { rec = null; micBtn.classList.remove('on'); micBtn.setAttribute('aria-pressed', 'false'); if (heard) ask(heard, true); };
    micBtn.classList.add('on'); micBtn.setAttribute('aria-pressed', 'true');
    say('듣고 있어요. 질문을 말씀해 주세요.');
    rec.start();
  }

  /* 휴대전화 키보드가 올라오면 보이는 높이에 맞춤 */
  function fit() {
    var v = window.visualViewport;
    if (!win || !v) return;
    win.style.setProperty('--vh', v.height + 'px');
    win.style.setProperty('--vt', v.offsetTop + 'px');
  }
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }

  function open() {
    if (!win) build();
    hideBubble();
    lastFocus = document.getElementById('aiBtn');
    win.hidden = false;
    document.documentElement.classList.add('mchat-open');
    fit(); bottom();
    if (matchMedia('(pointer:fine)').matches) input.focus(); else win.querySelector('.mchat-x').focus();
  }
  function close() {
    stop();
    if (rec) rec.abort();
    help.hidden = true;
    win.hidden = true;
    document.documentElement.classList.remove('mchat-open');
    if (btn) schedule();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------------- 캐릭터: 제자리 동작, 쳐다보기, 폴짝, 말풍선 ---------------- */
  var btn, bubble, bubbleTimer, typeTimer, moveTimer, jumpTimer, cycleTimer, near = false, turn = 0;
  var REST = 10000, SWAP = 2000, STAY = 3000;   /* 다시 부르기까지 · 문장 바꾸기까지 · 반응을 기다리는 시간 */

  function lean(deg) { btn.style.setProperty('--lean', deg + 'deg'); }
  function halt() {
    clearTimeout(moveTimer);
    btn.classList.remove('walking');
  }
  /* 자리는 그대로 두고 '제자리걸음 → 갸웃 → 폴짝'을 번갈아 함 */
  function idle(delay) {
    clearTimeout(moveTimer);
    if (reduce) return;
    moveTimer = setTimeout(function () {
      if (near || bubble || document.hidden || document.documentElement.classList.contains('mchat-open')) return idle(1500);
      var kind = turn++ % 3;
      var rest = function () { btn.classList.remove('walking'); lean(0); idle(1200 + Math.random() * 1800); };
      if (kind === 0) {
        btn.classList.add('walking'); lean(-6);
        moveTimer = setTimeout(function () { lean(6); moveTimer = setTimeout(rest, 850); }, 850);
      } else if (kind === 1) {
        lean(-10);
        moveTimer = setTimeout(function () { lean(10); moveTimer = setTimeout(rest, 700); }, 700);
      } else {
        jump(); moveTimer = setTimeout(rest, 800);
      }
    }, delay);
  }
  function watch(e) {
    if (bubble) return;
    var r = btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    var now = Math.hypot(dx, dy) < 160;
    if (now) {
      if (!near) halt();
      lean(Math.max(-12, Math.min(12, dx / 8)).toFixed(1));
    } else if (near) {
      lean(0);
      idle(700);
    }
    near = now;
    btn.classList.toggle('looking', now);
  }

  function jump() {
    clearTimeout(jumpTimer);
    btn.classList.remove('jump');
    void btn.offsetWidth;
    btn.classList.add('jump');
    jumpTimer = setTimeout(function () { btn.classList.remove('jump'); }, 780);
  }
  /* 말풍선의 가운데를 캐릭터 가운데에 맞춤 */
  function place() {
    if (!bubble) return;
    var r = btn.getBoundingClientRect(), w = document.documentElement.clientWidth;
    var middle = w - (r.left + r.width / 2) - bubble.offsetWidth / 2, right = Math.max(8, middle);   /* 잘리면 왼쪽으로 */
    bubble.style.right = right + 'px';
    bubble.style.setProperty('--tail', (right - middle) + 'px');   /* 꼬리는 계속 캐릭터를 가리킴 */
    bubble.style.bottom = Math.max(8, window.innerHeight - r.top + 8) + 'px';
  }
  /* 2초 뒤에 다음 문장을 한 글자씩 치고, 반응이 없으면 캐릭터 속으로 */
  function typeNext(label) {
    var next = '나를\n클릭해 주세요', i = 0;
    typeTimer = setTimeout(function step() {
      if (i === 0 && bubble) bubble.classList.add('go');   /* '나를 클릭해 주세요'는 녹색 말풍선 */
      i = reduce ? next.length : i + 1;
      label.textContent = next.slice(0, i);
      if (i < next.length) typeTimer = setTimeout(step, 130);
      else bubbleTimer = setTimeout(vanish, STAY);
    }, SWAP);
  }
  /* 말풍선이 캐릭터 속으로 쏙 빨려 들어감. 마우스를 올려 두었거나 키보드로 고른 동안은 기다림 */
  function vanish() {
    if (!bubble) return;
    var held = document.activeElement === bubble || (matchMedia('(hover:hover)').matches && (bubble.matches(':hover') || btn.matches(':hover')));
    if (held) { bubbleTimer = setTimeout(vanish, STAY); return; }
    if (reduce) return hideBubble();
    var b = bubble.getBoundingClientRect(), r = btn.getBoundingClientRect();
    bubble.style.setProperty('--dx', (r.left + r.width / 2 - b.left - b.width / 2).toFixed(1) + 'px');
    bubble.style.setProperty('--dy', (r.top + r.height / 2 - b.top - b.height / 2).toFixed(1) + 'px');
    bubble.classList.add('suck');
    bubbleTimer = setTimeout(hideBubble, 560);
  }
  /* 누르지 않아도 10초마다 말을 걺 (페이지를 연 직후에는 2초 뒤 처음 말을 걺) */
  function schedule(wait) {
    clearTimeout(cycleTimer);
    cycleTimer = setTimeout(function () {
      var root = document.documentElement.classList;
      if (bubble || document.hidden || root.contains('mchat-open') || root.contains('msr-open') || getComputedStyle(btn).visibility === 'hidden' || !btn.getClientRects().length) return schedule();
      greet();
    }, wait || REST);
  }
  function hideBubble() {
    clearTimeout(bubbleTimer);
    clearTimeout(typeTimer);
    if (!bubble) return;
    bubble.remove(); bubble = null;
    if (btn) { near = false; btn.classList.remove('looking'); lean(0); idle(1200); schedule(); }
  }
  function greet(e) {
    clearTimeout(cycleTimer);
    halt(); jump();
    lean(0);
    if (!bubble) {
      bubble = el('button', 'mchat-hello');
      bubble.type = 'button';
      bubble.setAttribute('aria-label', 'AI 도슨트 채팅창 열기');
      bubble.appendChild(el('span'));
      bubble.addEventListener('click', open);
      btn.insertAdjacentElement('afterend', bubble);
    }
    var label = bubble.firstChild;
    bubble.classList.remove('suck', 'go');
    clearTimeout(typeTimer);
    bubble.style.minWidth = '';
    label.textContent = '나를\n클릭해 주세요';
    var wide = bubble.offsetWidth;
    label.textContent = '무엇이든\n물어보세요';
    bubble.style.minWidth = Math.max(wide, bubble.offsetWidth) + 'px';   /* 글자가 바뀌어도 크기와 위치 유지 */
    place();
    clearTimeout(bubbleTimer);
    typeNext(label);
    if (e && e.detail === 0) bubble.focus();   /* 키보드로 눌렀을 때 */
  }

  function init() {
    btn = document.getElementById('aiBtn');
    if (!btn) return;
    btn.setAttribute('aria-label', 'AI 도슨트 부르기');
    btn.addEventListener('click', open);   /* 캐릭터를 누르면 바로 채팅창 */
    addEventListener('pointermove', watch, { passive: true });
    addEventListener('resize', place);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bubble) hideBubble(); });
    idle(1800);
    schedule(2000);
  }

  window.mocaChat = { open: open };
  init();
})();

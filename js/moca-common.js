/* 부산현대미술관 공통 스크립트: 화면 설정 패널 + 설정 버튼 + 자주 찾는 페이지 바로가기
   모든 페이지에서 같은 설정이 적용되고(localStorage), 페이지를 옮겨도 유지됩니다. */
(function () {
  var root = document.documentElement;
  /* 링크 차단 기준: href가 없거나 "#"이면 아직 페이지가 없는 항목. 페이지 주소가 있으면 막지 않음 */
  function isPlaceholder(a) { var h = a.getAttribute('href'); return !h || h === '#'; }
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* 글자 크기 + 굵기(부산모카 레귤러 / 미디엄 / 볼드) */
  var SIZES = [
    { fz: '1',   fw: '400', label: '기본',     s: '15px', w: 400 },
    { fz: '1.1', fw: '500', label: '크게',     s: '19px', w: 500 },
    { fz: '1.2', fw: '500', label: '아주 크게', s: '23px', w: 500 }
  ];
  /* M.I. 상징색채 조합 */
  var MODES = [
    { id: '',      label: '기본',            sw: '#fff' },
    { id: 'k-w',   label: '흑 + 백',          sw: 'linear-gradient(90deg,#0f1612 50%,#ffffff 50%)' },
    { id: 'k-lg',  label: '흑 + 연회',        sw: 'linear-gradient(90deg,#0f1612 50%,#c9d1ce 50%)' },
    { id: 'w-dg',  label: '백 + 진회',        sw: 'linear-gradient(90deg,#ffffff 50%,#3c423f 50%)' },
    { id: 'k-ng',  label: '흑 + 네온그린',    sw: 'linear-gradient(90deg,#0f1612 50%,#ceff88 50%)' },
    { id: 'w-g',   label: '백 + 선록~그린',   sw: 'linear-gradient(90deg,#ffffff 34%,#65e200 34% 67%,#39b034 67%)' },
    { id: 'dg-g',  label: '진회~연회 + 선록·그린', sw: 'linear-gradient(90deg,#3c423f 34%,#c9d1ce 34% 67%,#65e200 67%)' }
  ];
  var LINKS = [
    { t: '현재 전시', h: 'exhibition.html#current' },
    { t: '프로그램',  h: 'education.html' },
    { t: '공지사항',  h: 'notice.html' },
    { t: '관람 안내', h: 'visit.html' },
    { t: '소장품',    h: 'collection.html' },
    { t: '뮤지엄숍',  h: 'shop.html' }
  ];
  var QUICK = [LINKS[0], LINKS[1], LINKS[2], LINKS[3]];

  var MASCOT = '<button class="ai-btn" id="aiBtn" type="button" aria-label="AI 안내"></button>';   /* 그림과 움직임은 moca-mascot.js */
  var gear = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>';

  /* 상단 언어 선택: 지구본 옆에 지금 언어(KR·EN·JP). 영문·일문 페이지가 생기면 h 에 주소만 넣으면 연결됨 */
  var LANGS = [
    { code: 'KR', lang: 'ko', name: '한국어', h: 'index.html' },
    { code: 'EN', lang: 'en', name: 'English', h: '' },
    { code: 'JP', lang: 'ja', name: '日本語', h: '' }
  ];
  function initLang(body) {
    var btn = document.querySelector('.util a.hd-ic[aria-label^="언어 선택"]');
    if (!btn) return;
    var now = LANGS.filter(function (l) { return (root.lang || 'ko').indexOf(l.lang) === 0; })[0] || LANGS[0];
    var code = document.createElement('span');
    code.className = 'lg-code'; code.textContent = now.code;
    btn.appendChild(code);
    btn.classList.add('lg-btn');
    btn.title = '언어 선택';
    btn.setAttribute('role', 'button');
    btn.setAttribute('aria-label', '언어 선택 (현재 ' + now.name + ')');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'langMenu');
    var menu = document.createElement('ul');
    menu.className = 'lg-menu'; menu.id = 'langMenu';
    menu.innerHTML = LANGS.map(function (l) {
      var inner = '<b>' + l.code + '</b><span lang="' + l.lang + '">' + l.name + '</span>';
      if (l === now) return '<li><button type="button" aria-current="true">' + inner + '</button></li>';
      if (l.h) return '<li><a href="' + l.h + '">' + inner + '</a></li>';
      return '<li><button type="button" aria-disabled="true">' + inner + '<small>준비 중</small></button></li>';
    }).join('');
    body.appendChild(menu);
    function isOpen() { return menu.classList.contains('open'); }
    function open(o) {
      if (o) {
        var r = btn.getBoundingClientRect();
        menu.style.top = (r.bottom + 10) + 'px';
        menu.style.right = Math.max(8, document.documentElement.clientWidth - r.right - 40) + 'px';
      }
      menu.classList.toggle('open', o);
      btn.setAttribute('aria-expanded', String(o));
    }
    btn.addEventListener('click', function (e) { e.preventDefault(); open(!isOpen()); });
    btn.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); open(!isOpen()); } });
    menu.addEventListener('click', function (e) { if (e.target.closest('[aria-current]')) { open(false); btn.focus({ preventScroll: true }); } });
    addEventListener('pointerdown', function (e) { if (isOpen() && !menu.contains(e.target) && !btn.contains(e.target)) open(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) { open(false); btn.focus({ preventScroll: true }); } });
    addEventListener('scroll', function () { if (isOpen()) open(false); }, { passive: true });
    addEventListener('resize', function () { if (isOpen()) open(false); });
  }

  /* 화면 전환이 끝나면 헤더의 전환 이름을 떼고(하위 메뉴 유리 흐림용), 다른 페이지로 갈 때 다시 붙임 */
  function vtDone() { setTimeout(function () { root.classList.add('vt-done'); }, 900); }
  if (document.readyState === 'complete') vtDone(); else addEventListener('load', vtDone);
  addEventListener('pageswap', function () { root.classList.remove('vt-done'); });
  addEventListener('pageshow', function (e) { if (e.persisted) vtDone(); });

  function build() {
    if (document.getElementById('setPanel')) return;
    var body = document.body;
    /* 캐릭터는 모든 페이지에서 같은 위치에 나타남 */
    if (!document.getElementById('aiBtn')) { var wrap = document.createElement('div'); wrap.innerHTML = MASCOT; body.appendChild(wrap.firstChild); }

    var fab = document.createElement('button');
    fab.className = 'set-fab' + (document.getElementById('aiBtn') ? '' : ' no-ai');
    fab.id = 'setBtn'; fab.type = 'button';
    fab.setAttribute('aria-label', '화면 설정 열기');
    fab.setAttribute('aria-expanded', 'false');
    fab.setAttribute('aria-controls', 'setPanel');
    fab.innerHTML = gear + '<span>화면설정</span>';
    body.appendChild(fab);

    var qn = document.createElement('nav');
    qn.className = 'side-quick';
    qn.setAttribute('aria-label', '자주 찾는 페이지');
/* 로고 글자 b·M·o·C·A를 항목마다 하나씩, 이름은 두 글자씩 두 줄 */
    var sqIn = function (c, t) { var k = t.replace(/\s/g, ''); return '<span><i aria-hidden="true">' + c + '</i>' + k.slice(0, 2) + '<br>' + k.slice(2) + '</span>'; };
    qn.innerHTML = '<button type="button" class="sq-all" id="sqAll" aria-label="전체메뉴 열기">' + sqIn('b', '전체보기') + '</button>' + QUICK.map(function (l, i) { return '<a href="' + (l.nolink ? '#' : l.h) + '"' + (l.nolink ? ' data-nolink="1"' : '') + ' aria-label="' + l.t + '">' + sqIn('MoCA'.charAt(i), l.t) + '</a>'; }).join('');
    /* 아직 연결 페이지가 없는 바로가기는 클릭해도 이동하지 않음 */
    qn.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a && isPlaceholder(a)) e.preventDefault(); });
    body.appendChild(qn);

    var p = document.createElement('aside');
    p.className = 'set-panel'; p.id = 'setPanel';
    p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', '화면 설정'); p.setAttribute('aria-hidden', 'true');
    p.innerHTML =
      '<button class="set-close" id="setClose" type="button" aria-label="화면 설정 닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>' +
      '<h2>안녕하세요? 부산현대미술관입니다.</h2>' +
      '<p class="set-desc">아래 옵션을 조정하여 나에게 꼭 맞는 탐색 환경을 만들어 보세요. 설정은 다른 페이지로 이동해도 그대로 유지됩니다.</p>' +
      '<div class="set-group"><h3>글자 크기 · 굵기</h3><div class="set-size" id="setSize">' +
      SIZES.map(function (z) {
        return '<button type="button" data-fz="' + z.fz + '" style="--s:' + z.s + ';--w:' + z.w + '" aria-label="글자 ' + z.label + '"><b>가</b><small>' + z.label + '</small></button>';
      }).join('') + '</div></div>' +
      '<div class="set-group"><h3>색상 조합</h3><div class="set-mode" id="setMode">' +
      MODES.map(function (m) {
        return '<button type="button" data-mode="' + m.id + '"><i style="background:' + m.sw + '"></i>' + m.label + '</button>';
      }).join('') + '</div></div>' +
      '<div class="set-group"><h3>바로가기</h3><div class="set-links">' +
      LINKS.map(function (l) { return l.nolink ? '<span aria-disabled="true">' + l.t + '</span>' : '<a href="' + l.h + '">' + l.t + '</a>'; }).join('') + '</div></div>' +
      '<button class="set-reset" id="setReset" type="button">설정 초기화</button>';
    body.appendChild(p);
    /* 푸터 메뉴와 상단 메뉴(전시 제외) 중 연결 페이지가 없는 항목은 이동하지 않음 */
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('.ft-menu a, .gnb a, .util a.hd-ic'); if (a && isPlaceholder(a)) e.preventDefault(); });
    buildSitemap(body);
    initLang(body);
    /* AI 도슨트(캐릭터 동작·말풍선·채팅창) */
    var chatCss = document.createElement('link'); chatCss.rel = 'stylesheet'; chatCss.href = 'css/moca-chat.css?v=11'; document.head.appendChild(chatCss);
    var chatJs = document.createElement('script'); chatJs.src = 'js/moca-chat.js?v=12'; body.appendChild(chatJs);
    /* 통합검색(상단 돋보기) */
    var findCss = document.createElement('link'); findCss.rel = 'stylesheet'; findCss.href = 'css/moca-search.css?v=8'; document.head.appendChild(findCss);
    var findJs = document.createElement('script'); findJs.src = 'js/moca-search.js?v=10'; body.appendChild(findJs);
    document.getElementById('sqAll').onclick = function () { window.mocaSitemap(true); };
  }

  /* 전체메뉴(사이트맵): 주 메뉴 아래 하위 메뉴를 모두 보여줌. 페이지가 없는 메뉴는 이동하지 않음 */
  var SITEMAP = [
    { t: '관람·예약 안내', h: 'visit.html', s: [{ t: '관람 안내', h: 'visit.html' }, { t: '온라인 예약', h: 'reservation.html' }, { t: '오시는 길', h: 'directions.html' }, { t: '공간 & 편의시설', h: 'facilities.html' }] },
    { t: '전시', h: 'exhibition.html', s: [{ t: '현재 전시', h: 'exhibition.html#current' }, { t: '예정 전시', h: 'exhibition.html#upcoming' }, { t: '지난 전시', h: 'exhibition.html#past' }] },
    { t: '프로그램', s: [{ t: '교육', h: 'education.html' }, { t: '문화행사', h: 'culture.html' }, { t: '도슨트', h: 'docent.html' }] },
    { t: '소장품', h: 'collection.html', s: [] },
    { t: '도서·아카이브', s: [{ t: '모카이브', h: 'archive.html' }, { t: '책그림섬', h: 'bookisland.html', s: [{ t: '소개', h: 'bookisland.html' }, { t: '이용예약', h: 'bookisland-reserve.html' }, { t: '프로그램', h: 'bookisland-program.html' }, { t: '소식', h: 'bookisland-news.html' }] }, { t: '출판', h: 'publication.html' }] },
    { t: '소식', s: [{ t: '공지사항', h: 'notice.html' }, { t: '월별일정', h: 'schedule.html' }, { t: '보도자료', h: 'press.html' }] },
    { t: '뮤지엄숍', h: 'shop.html', s: [{ t: '소개', h: 'shop.html' }, { t: '상품안내', h: 'shop-products.html' }] },
    { t: '미술관 소개', h: 'greeting.html', s: [{ t: '인사말', h: 'greeting.html' }, { t: '연혁', h: 'history.html' }, { t: 'M.I(상징 체계)', h: 'symbol.html' }, { t: '층별안내', h: 'floors.html' }, { t: '조직 및 운영', h: 'organization.html' }] }
  ];
  function smLink(l) {
    if (l.h) return '<a href="' + l.h.replace(/&/g, '&amp;') + '"' + '>' + l.t + '</a>';
    return '<a href="#" data-nolink="1">' + l.t + '</a>';
  }
  function buildSitemap(body) {
    var dim = document.createElement('div');
    dim.className = 'sitemap-dim'; dim.id = 'sitemapDim';
    var sm = document.createElement('aside');
    sm.className = 'sitemap'; sm.id = 'sitemap';
    sm.setAttribute('role', 'dialog'); sm.setAttribute('aria-label', '전체메뉴'); sm.setAttribute('aria-hidden', 'true');
    sm.innerHTML =
      '<div class="sm-head"><h2>전체메뉴</h2><button class="sm-close" id="sitemapClose" type="button" aria-label="전체메뉴 닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>' +
      '<div class="sm-grid">' + SITEMAP.map(function (m) {
        return '<div class="sm-col"><h3>' + smLink({ t: m.t, h: m.h }) + '</h3>' +
          (m.s.length ? '<ul>' + m.s.map(function (s) { return '<li>' + smLink(s) + (s.s ? '<ul class="sm-sub">' + s.s.map(function (t) { return '<li>' + smLink(typeof t === 'string' ? { t: t } : t) + '</li>'; }).join('') + '</ul>' : '') + '</li>'; }).join('') + '</ul>' : '') + '</div>';
      }).join('') + '</div>';
    body.appendChild(dim); body.appendChild(sm);
    function open(o) {
      sm.classList.toggle('open', o); dim.classList.toggle('open', o);
      sm.setAttribute('aria-hidden', String(!o));
      document.documentElement.style.overflow = o ? 'hidden' : '';
      if (o) document.getElementById('sitemapClose').focus({ preventScroll: true });
    }
    window.mocaSitemap = open;
    document.getElementById('sitemapClose').onclick = function () { open(false); };
    dim.onclick = function () { open(false); };
    sm.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (!a) return; if (isPlaceholder(a)) e.preventDefault(); else if (!a.target) open(false); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && sm.classList.contains('open')) open(false); });
    [].forEach.call(document.querySelectorAll('.burger'), function (b) { b.addEventListener('click', function () { open(true); }); });
  }
  function init() {
    build();
    var setBtn = document.getElementById('setBtn');
    var setPanel = document.getElementById('setPanel');
    var sizeBtns = [].slice.call(document.querySelectorAll('#setSize button'));
    var modeBtns = [].slice.call(document.querySelectorAll('#setMode button'));

    function openPanel(open) {
      setPanel.classList.toggle('open', open);
      setPanel.setAttribute('aria-hidden', String(!open));
      setBtn.setAttribute('aria-expanded', String(open));
      if (open) document.getElementById('setClose').focus({ preventScroll: true });
      else setBtn.focus({ preventScroll: true });
    }
    function setSize(fz) {
      var z = SIZES.filter(function (s) { return s.fz === fz; })[0] || SIZES[0];
      root.style.setProperty('--fz', z.fz);
      if (z.fw === '400') root.removeAttribute('data-fw'); else root.setAttribute('data-fw', z.fw);
      sizeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fz === z.fz)); });
      store.set('moca-fz', z.fz);
    }
    function setMode(mode) {
      if (!MODES.some(function (m) { return m.id === mode; })) mode = '';
      if (mode) root.setAttribute('data-mode', mode); else root.removeAttribute('data-mode');
      modeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
      store.set('moca-mode', mode);
    }

    setBtn.onclick = function () { openPanel(!setPanel.classList.contains('open')); };
    document.getElementById('setClose').onclick = function () { openPanel(false); };
    document.getElementById('setReset').onclick = function () { setSize('1'); setMode(''); };
    sizeBtns.forEach(function (b) { b.onclick = function () { setSize(b.dataset.fz); }; });
    modeBtns.forEach(function (b) { b.onclick = function () { setMode(b.dataset.mode); }; });
    [].forEach.call(setPanel.querySelectorAll('.set-links a'), function (a) { a.addEventListener('click', function () { openPanel(false); }); });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && setPanel.classList.contains('open')) openPanel(false); });
    addEventListener('pointerdown', function (e) {
      if (setPanel.classList.contains('open') && !setPanel.contains(e.target) && !setBtn.contains(e.target)) openPanel(false);
    });
    setSize(store.get('moca-fz') || '1');
    setMode(store.get('moca-mode') || '');
  }

  /* 저장된 설정을 화면이 그려지기 전에 먼저 적용해서 깜박임을 줄임 */
  try {
    var m0 = store.get('moca-mode'), z0 = store.get('moca-fz');
    if (m0) root.setAttribute('data-mode', m0);
    if (z0) { root.style.setProperty('--fz', z0); if (z0 === '1.1') root.setAttribute('data-fw', '500'); if (z0 === '1.2') root.setAttribute('data-fw', '500'); }
  } catch (e) {}

  /* 맨 위로(TOP) 버튼: 모든 페이지에서 아래로 스크롤하면 나타남 */
  function initTop() {
    var b = document.getElementById('toTop');
    if (!b) return;
    var show = function () { b.classList.toggle('show', scrollY > Math.min(600, innerHeight * 0.6)); };
    addEventListener('scroll', show, { passive: true });
    addEventListener('resize', show);
    b.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initTop); else initTop();

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

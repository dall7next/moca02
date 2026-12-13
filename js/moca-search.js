/* 부산현대미술관 통합검색
   - 상단 돋보기를 누르면 메뉴 아래 가운데에 검색창이 열리고, 결과는 화면 높이만큼 아래로 펼쳐짐
   - 검색 자료는 따로 만들지 않고 각 페이지(html)를 읽어 모음 → 페이지를 고치면 검색에도 반영
   - moca-common.js 가 불러옴 */
(function () {
  'use strict';
  if (window.mocaSearch) return;

  var CATS = ['전시', '교육', '문화행사', '도슨트', '소장품', '도서·아카이브', '메뉴', '소식', '콘텐츠'];
  var FIRST = 3;   /* 파트별로 처음 보여 줄 개수 */
  /* 인기검색어 1~10위. 정적 사이트라 실제 검색 횟수를 모으지 않으므로 직접 정해 둔 목록 (순서를 바꾸면 순위가 바뀜) */
  var POPULAR = ['전시', '도슨트', '교육', '주차', '관람안내', '힐마 아프 클린트', '어린이', '소장품', '모카이브', '뮤지엄숍'];

  /* ---------------- 자료 모으기 ---------------- */
  var items = null, loading = null, failed = [];

  function clean(s) { return (s || '').replace(/\s+/g, ' ').trim(); }
  /* 태그 사이를 띄워 글자만 뽑음 (버튼·그림·스크립트는 제외) */
  function text(el) {
    if (!el) return '';
    var out = [];
    (function walk(n) {
      if (n.nodeType === 3) { out.push(n.nodeValue); return; }
      if (n.nodeType !== 1 || /^(SCRIPT|STYLE|SVG|BUTTON|SELECT|FORM|NAV)$/i.test(n.nodeName) || n.classList.contains('back-row') || n.classList.contains('nt-pn') || n.nodeName === 'FIGCAPTION' || n.classList.contains('cn-cap')) return;   /* 이전글·다음글, 사진 설명은 제외 */
      var block = !/^(B|I|EM|STRONG|MARK|SMALL|A|SPAN)$/.test(n.nodeName);
      if (block) out.push(' ');
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c);
      if (block) out.push(' ');
    })(el);
    return clean(out.join(''));
  }
  function item(cat, title, url, more) {
    var o = more || {};
    o.cat = cat; o.title = clean(title); o.url = url;
    o.sub = clean(o.sub); o.body = clean(o.body); o.date = clean(o.date); o.extra = clean(o.extra);
    if (o.title) items.push(o);
  }
  function page(name) {
    return fetch(name, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      /* 페이지 자료(전시·도슨트·층별 목록)는 js/ 폴더의 페이지 스크립트에 있으므로 함께 읽음 */
      var own = Array.prototype.filter.call(doc.querySelectorAll('script[src^="js/"]'), function (s) { return !/\/moca-/.test(s.getAttribute('src')); });
      return Promise.all(own.map(function (s) {
        return fetch(s.getAttribute('src'), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.text() : ''; });
      })).then(function (codes) { return { html: html + '\n' + codes.join('\n'), doc: doc }; });
    });
  }
  /* 스크립트 안의 'NAME = {...}' (JSON) 를 꺼냄 */
  function json(html, head) {
    var i = html.indexOf(head);
    if (i < 0) return null;
    i = html.indexOf('{', i + head.length - 1);
    var depth = 0, str = false;
    for (var j = i; j < html.length; j++) {
      var c = html[j];
      if (str) { if (c === '\\') j++; else if (c === '"') str = false; }
      else if (c === '"') str = true;
      else if (c === '{') depth++;
      else if (c === '}' && !--depth) return JSON.parse(html.slice(i, j + 1));
    }
    return null;
  }
  function first(doc, sel) { var e = doc.querySelector(sel); return e ? e.getAttribute('src') : ''; }

  var READERS = {
    /* 전시: 전시 페이지의 자료 부분만 실행해 목록을 얻음 (화면 확인용 가상 전시는 제외) */
    'exhibition.html': function (p) {
      var a = p.html.indexOf('/* search:data-start */'), b = p.html.indexOf('/* search:data-end */');
      var data = new Function(p.html.slice(a, b) + '\nreturn EXH.concat(UPCOMING);')();
      var seen = {};
      data.forEach(function (e) {
        if (!e || !e.id || seen[e.id] || /^(sample|up)-/.test(e.id)) return;
        seen[e.id] = 1;
        var desc = [].concat(e.desc || '').join(' ');
        item('전시', e.title, 'exhibition.html#detail/' + e.id, {
          sub: [e.badge, e.place].filter(Boolean).join(' · '), date: e.period, img: e.img,
          body: [e.lead, desc, e.artists, e.works].filter(Boolean).join(' ').replace(/<[^>]+>/g, ' ')
        });
      });
    },
    'education.html': programs('교육', 'education.html'),
    'culture.html': programs('문화행사', 'culture.html'),
    'docent.html': function (p) {
      var ex = json(p.html, 'EXH = {') || {};
      Object.keys(ex).forEach(function (k) {
        var e = ex[k];
        item('도슨트', k === 'g' ? e.title : e.title + ' 도슨트 해설', 'docent.html', {
          sub: e.place, date: e.period, img: e.img, body: [e.desc, e.text].concat(e.info || []).join(' ')
        });
      });
      var intro = p.doc.querySelector('.dc-intro');
      item('도슨트', '도슨트 프로그램 안내', 'docent.html', { sub: '전시 해설', body: text(intro) });
    },
    'collection.html': function (p) {
      p.doc.querySelectorAll('li[data-id]').forEach(function (li) {
        var id = li.getAttribute('data-id'), d = p.doc.querySelector('article.cn-detail[data-id="' + id + '"]');
        item('소장품', text(li.querySelector('strong')), 'collection.html#work/' + id, {
          sub: text(li.querySelector('.cn-by')) + ' · ' + li.getAttribute('data-type'), img: first(li, 'img'),
          body: text(d && d.querySelector('.cn-dbody')), extra: text(d)
        });
      });
    },
    'archive.html': function (p) {
      p.doc.querySelectorAll('.ar-cards li').forEach(function (li) {
        item('도서·아카이브', text(li.querySelector('h3')), 'archive.html', { sub: '모카이브', body: text(li) });
      });
      sections(p, '도서·아카이브', 'archive.html', '모카이브', '.ar-share');
    },
    'bookisland.html': function (p) {
      p.doc.querySelectorAll('.bi-cards > li').forEach(function (li) {
        item('도서·아카이브', text(li.querySelector('h3')), 'bookisland.html', { sub: '책그림섬 › 주제별 서가', body: text(li) });
      });
      sections(p, '도서·아카이브', 'bookisland.html', '책그림섬 › 소개', '.bi-shelves, .bi-dlg');
    },
    'bookisland-reserve.html': function (p) { sections(p, '도서·아카이브', 'bookisland-reserve.html', '책그림섬 › 이용예약'); },
    'bookisland-program.html': programs('도서·아카이브', 'bookisland-program.html'),
    'bookisland-news.html': programs('도서·아카이브', 'bookisland-news.html', 'news'),
    'publication.html': programs('도서·아카이브', 'publication.html', 'pub'),
    'notice.html': posts('공지사항', 'notice.html', 'n'),
    'press.html': posts('보도자료', 'press.html', 'p'),
    'visit.html': function (p) { sections(p, '콘텐츠', 'visit.html', '관람·예약 안내 › 관람안내'); },
    'directions.html': function (p) { sections(p, '콘텐츠', 'directions.html', '관람·예약 안내 › 오시는 길'); },
    'facilities.html': function (p) {
      p.doc.querySelectorAll('li.fc-card').forEach(function (li) {
        item('콘텐츠', text(li.querySelector('h3')), 'facilities.html#' + li.id, { sub: '공간 & 편의시설', img: first(li, 'img'), body: text(li) });
      });
      sections(p, '콘텐츠', 'facilities.html', '공간 & 편의시설', '.fc-sec');
    },
    /* 뮤지엄숍 상품: js/shop-data.js 의 SHOP_ITEMS */
    'shop-products.html': function (p) {
      var i = p.html.indexOf('window.SHOP_ITEMS='), j = i < 0 ? -1 : p.html.indexOf(';\n', i);
      if (j < 0) return;
      JSON.parse(p.html.slice(i + 18, j)).forEach(function (o) {
        item('콘텐츠', o.name, 'shop-item.html?id=' + o.id, { sub: '뮤지엄숍 › 상품안내', img: 'images/shop/' + o.imgs[0], body: o.desc + ' ' + o.opts.map(function (x) { return x.label; }).join(' ') + ' ' + o.opts[0].price + '원' });
      });
    },
    'floors.html': function (p) {
      var d = json(p.html, 'const D = {') || {};
      Object.keys(d).forEach(function (k) {
        var r = d[k];
        item('콘텐츠', r.ko, 'floors.html', { sub: '층별안내 · ' + r.fl, body: [r.short, r.desc, r.en].join(' ') });
      });
    },
    'greeting.html': function (p) { sections(p, '콘텐츠', 'greeting.html', '미술관 소개 › 인사말'); },
    'history.html': function (p) { sections(p, '콘텐츠', 'history.html', '미술관 소개 › 연혁'); },
    'symbol.html': function (p) { sections(p, '콘텐츠', 'symbol.html', '미술관 소개 › M.I(상징 체계)'); },
    'organization.html': function (p) {
      p.doc.querySelectorAll('.og-card').forEach(function (c) {
        var pos = c.closest('.og-pos'), dept = c.closest('.og-dept');
        var who = [dept && text(dept.querySelector('h3')), pos && text(pos.querySelector('.og-pl strong'))].filter(Boolean).join(' · ');
        item('콘텐츠', text(c.querySelector('h4')) || who, 'organization.html', { sub: '조직 및 운영 · ' + who, body: text(c) });
      });
    }
  };

  function programs(cat, file, mark) {
    return function (p) {
      p.doc.querySelectorAll('article.ed-detail[data-id]').forEach(function (a) {
        var id = a.getAttribute('data-id'), facts = a.querySelectorAll('.ed-facts dd');
        var img = first(a, 'img') || first(p.doc, 'img[src*="-' + id + '."]');
        item(cat, text(a.querySelector('h2')), file + '#' + (mark || 'program') + '/' + id, {
          date: text(facts[0]), sub: text(facts[1]), img: img, body: text(a.querySelector('.ed-text')).replace(/^0\d ?(프로그램 안내|뉴스레터 소개|자료 소개) ?/, ''), extra: text(a)
        });
      });
    };
  }
  function posts(kind, file, mark) {
    return function (p) {
      p.doc.querySelectorAll('article.nt-detail[data-id]').forEach(function (a) {
        var id = a.getAttribute('data-id'), li = p.doc.querySelector('li[data-id="' + id + '"]');
        var body = text(a), day = (li && li.getAttribute('data-date')) || (body.match(/20\d\d[-.]\d\d[-.]\d\d/) || [''])[0];
        item('소식', text(a.querySelector('h2')) || (li && li.getAttribute('data-title')), file + '#' + mark + '/' + id, {
          sub: kind, date: day, img: first(a, 'img'), body: text(a.querySelector('.nt-body, .pr-body')), extra: body
        });
      });
    };
  }
  /* 일반 안내 페이지: 소제목(h2·h3)마다 한 건 */
  function sections(p, cat, url, crumb, skip) {
    var main = p.doc.querySelector('main');
    if (!main) return;
    var used = [];
    main.querySelectorAll('h2, h3').forEach(function (h) {
      if (skip && h.closest(skip)) return;
      var box = h.parentElement;
      while (box !== main && text(box).length < 60) box = box.parentElement;
      if (box === main || used.indexOf(box) > -1) return;
      used.push(box);
      item(cat, text(h), url, { sub: crumb, body: text(box) });
    });
  }

  var MENU = [
    ['관람·예약 안내', '관람안내', 'visit.html', '운영시간 휴관일 관람요금 주차'],
    ['관람·예약 안내', '온라인예약', 'reservation.html', '예약 신청'],
    ['관람·예약 안내', '월별일정', 'schedule.html', '일정표 캘린더 휴관'],
    ['관람·예약 안내', '공간 & 편의시설', 'facilities.html', '카페 뮤지엄숍 물품보관함 편의시설'],
    ['관람·예약 안내', '오시는 길', 'directions.html', '교통 지하철 버스 주차 지도 주소'],
    ['전시', '현재 전시', 'exhibition.html#current', ''],
    ['전시', '예정 전시', 'exhibition.html#upcoming', ''],
    ['전시', '지난 전시', 'exhibition.html#past', ''],
    ['프로그램', '교육', 'education.html', '교육 프로그램'],
    ['프로그램', '문화행사', 'culture.html', '행사 문화 프로그램'],
    ['프로그램', '도슨트', 'docent.html', '전시 해설'],
    ['소장품', '소장품', 'collection.html', '작품'],
    ['도서·아카이브', '모카이브', 'archive.html', '아카이브 도서 자료실'],
    ['도서·아카이브', '책그림섬', 'bookisland.html', '어린이 도서관 그림책 children library'],
    ['도서·아카이브', '책그림섬 이용예약', 'bookisland-reserve.html', '어린이 도서관 예약 이용수칙 이용시간 휴실일'],
    ['도서·아카이브', '책그림섬 프로그램', 'bookisland-program.html', '어린이 도서관 기획서가 가족극장 특별 프로그램 그림책'],
    ['도서·아카이브', '책그림섬 소식', 'bookisland-news.html', '어린이 도서관 뉴스레터 책그림책 소식'],
    ['도서·아카이브', '출판', 'publication.html', '발간물 전시 안내서 도록 백서 교육 활동지 PDF 자료 내려받기'],
    ['소식', '공지사항', 'notice.html', '알림'],
    ['소식', '보도자료', 'press.html', '언론 뉴스'],
    ['뮤지엄숍', '뮤지엄숍 소개', 'shop.html', '굿즈 기념품 상품 매장 숍 shop'],
    ['뮤지엄숍', '상품안내', 'shop-products.html', '굿즈 기념품 상품 가격 구매 숍 shop'],
    ['미술관 소개', '인사말', 'greeting.html', ''],
    ['미술관 소개', '연혁', 'history.html', '역사'],
    ['미술관 소개', 'M.I(상징 체계)', 'symbol.html', '로고 서체 색상'],
    ['미술관 소개', '층별안내', 'floors.html', '전시실 위치'],
    ['미술관 소개', '조직 및 운영', 'organization.html', '조직도 업무 연락처 전화번호']
  ];

  function load() {
    if (loading) return loading;
    items = []; failed = [];
    MENU.forEach(function (m) { item('메뉴', m[1], m[2], { crumb: ['홈', m[0], m[1]], body: m[0] + ' ' + m[3] }); });
    loading = Promise.all(Object.keys(READERS).map(function (name) {
      return page(name).then(function (p) { READERS[name](p); }).catch(function (e) {
        failed.push(name);
        if (window.console) console.warn('통합검색: ' + name + ' 를 읽지 못함', e);
      });
    })).then(function () {
      items.forEach(function (o) { o.hay = [o.title, o.sub, o.body, o.date, o.extra].join(' ').toLowerCase(); });
      if (failed.length) loading = null;   /* 다음에 열 때 다시 읽음 */
      return items;
    });
    return loading;
  }

  /* ---------------- 인기검색어: 한 줄씩 돌아가며 보이고, 누르면 10위까지 펼침 ---------------- */
  var hot = null, hotBtn, hotList, hotAt = 0;
  function openHot(on) {
    if (!hot) return;
    hotList.hidden = !on;
    hotBtn.setAttribute('aria-expanded', String(on));
  }
  function pickHot(word) {
    openHot(false);
    input.value = word;
    terms = word.split(' ');
    picked = [];
    again.checked = false;
    open = {};
    render();
    out.scrollTop = 0;
  }
  function roll() {
    var now = hotBtn.querySelector('.msr-hot-now');
    now.textContent = '';
    now.appendChild(el('i', null, hotAt + 1));
    now.appendChild(el('span', null, POPULAR[hotAt]));
    now.classList.remove('up');
    void now.offsetWidth;
    now.classList.add('up');
  }
  function popular() {
    if (hot) return hot;
    hot = el('div', 'msr-hot');
    hot.innerHTML = '<button type="button" class="msr-hotbtn" aria-expanded="false" aria-controls="msrHot"><b>인기검색어</b><span class="msr-hot-now"></span>' + I_DOWN + '</button>' +
      '<div class="msr-hotlist" id="msrHot" hidden><p>인기검색어</p><ol></ol></div>';
    hotBtn = hot.querySelector('.msr-hotbtn');
    hotList = hot.querySelector('.msr-hotlist');
    POPULAR.forEach(function (word, i) {
      var b = el('button');
      b.type = 'button';
      b.appendChild(el('i', null, i + 1));
      b.appendChild(el('span', null, word));
      b.addEventListener('click', function () { pickHot(word); input.focus({ preventScroll: true }); });
      hotList.querySelector('ol').appendChild(el('li')).appendChild(b);
    });
    hotBtn.addEventListener('click', function () { openHot(hotList.hidden); });
    roll();
    /* 검색창이 닫혀 있거나, 마우스·키보드가 올라가 있거나, 움직임 줄이기 설정이면 멈춤 */
    setInterval(function () {
      if (!document.documentElement.classList.contains('msr-open') || !hotList.hidden || hot.matches(':hover') || hot.contains(document.activeElement)) return;
      if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      hotAt = (hotAt + 1) % POPULAR.length;
      roll();
    }, 2600);
    return hot;
  }

  /* ---------------- 화면 ---------------- */
  var ico = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var I_FIND = ico('<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>'), I_X = ico('<path d="M5 5l14 14M19 5L5 19"/>'), I_DOWN = ico('<path d="M6 9l6 6 6-6"/>');

  var back, panel, input, pickBtn, list, out, again, tags, opener = null;
  var picked = [], terms = [], open = {};   /* 고른 파트(비어 있으면 전체), 검색어들, 펼친 파트 */

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  /* 검색어를 연두색으로 표시하며 글자를 넣음 */
  function marked(box, s) {
    var low = s.toLowerCase(), i = 0;
    while (i < s.length) {
      var at = -1, len = 0;
      terms.forEach(function (t) {
        var k = low.indexOf(t.toLowerCase(), i);
        if (k > -1 && (at < 0 || k < at || (k === at && t.length > len))) { at = k; len = t.length; }
      });
      if (at < 0) break;
      box.appendChild(document.createTextNode(s.slice(i, at)));
      box.appendChild(el('mark', null, s.slice(at, at + len)));
      i = at + len;
    }
    box.appendChild(document.createTextNode(s.slice(i)));
    return box;
  }
  function snippet(o) {
    var s = o.body, low = s.toLowerCase(), at = -1;
    for (var i = 0; i < terms.length && at < 0; i++) at = low.indexOf(terms[i].toLowerCase());
    var from = Math.max(0, at - 30);
    return (from ? '… ' : '') + s.slice(from, from + 150);
  }

  function build() {
    back = el('div', 'msr-back');
    panel = el('section', 'msr');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-labelledby', 'msrTitle');
    panel.innerHTML =
      '<div class="msr-top">' +
        '<div class="msr-head"><h2 id="msrTitle">통합검색</h2><span lang="en">search</span><button type="button" class="msr-x" aria-label="검색 닫기">' + I_X + '</button></div>' +
        '<form class="msr-form" role="search"><div class="msr-field">' +
          '<div class="msr-pick"><button type="button" class="msr-pickbtn" aria-expanded="false" aria-controls="msrList"><span>전체</span>' + I_DOWN + '</button>' +
          '<div class="msr-list" id="msrList" role="group" aria-label="검색할 파트 (여러 개 고를 수 있음)" hidden></div></div>' +
          '<label class="msr-q">' + I_FIND + '<input type="search" autocomplete="off" placeholder="검색어를 입력해 주세요" aria-label="검색어"></label>' +
        '</div><button type="submit" class="msr-go">검색</button></form>' +
        '<div class="msr-opt"><label class="msr-again"><input type="checkbox"><span>결과 내 재검색</span></label><div class="msr-tags"></div></div>' +
      '</div>' +
      '<div class="msr-out" aria-live="polite"></div>';
    input = panel.querySelector('.msr-form input');
    pickBtn = panel.querySelector('.msr-pickbtn');
    list = panel.querySelector('.msr-list');
    out = panel.querySelector('.msr-out');
    again = panel.querySelector('.msr-again input');
    tags = panel.querySelector('.msr-tags');

    ['전체'].concat(CATS).forEach(function (c) {
      var row = el('label'), box = el('input');
      box.type = 'checkbox';
      box.value = c;
      row.appendChild(box);
      row.appendChild(el('span', null, c));
      row.appendChild(el('b'));
      box.addEventListener('change', function () {
        if (c === '전체') picked = [];
        else {
          var k = picked.indexOf(c);
          if (k > -1) picked.splice(k, 1); else picked.push(c);
          if (picked.length === CATS.length) picked = [];
        }
        open = {};
        render();
      });
      list.appendChild(row);
    });
    pickBtn.addEventListener('click', function () { openList(list.hidden); });
    /* 목록 밖을 누르면 닫힘 */
    panel.addEventListener('click', function (e) {
      if (!list.hidden && !e.target.closest('.msr-pick')) openList(false);
      if (hot && !hotList.hidden && !e.composedPath().includes(hot)) openHot(false);
    });
    back.addEventListener('click', function () { openList(false); openHot(false); });

    panel.querySelector('.msr-x').addEventListener('click', close);
    back.addEventListener('click', close);
    panel.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var q = clean(input.value).split(' ').filter(Boolean);
      if (!q.length) { input.focus(); return; }
      if (again.checked && terms.length) q.forEach(function (t) { if (terms.indexOf(t) < 0) terms.push(t); });
      else terms = q;
      open = {};
      openList(false);
      render();
      out.scrollTop = 0;
    });
    again.addEventListener('change', function () { if (again.checked) { input.value = ''; input.focus(); } });
    /* 창 안에서만 Tab 이동, Esc 로 닫기 */
    panel.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!list.hidden) { openList(false); pickBtn.focus(); }
        else if (hot && !hotList.hidden) { openHot(false); hotBtn.focus(); }
        else close();
        return;
      }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(panel.querySelectorAll('button, input, a[href]'), function (x) { return x.offsetParent !== null; });
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });

    document.body.appendChild(back);
    document.body.appendChild(panel);
  }

  function openList(on) {
    list.hidden = !on;
    pickBtn.setAttribute('aria-expanded', String(on));
  }
  /* 목록 상자에 건수 표시 (by 가 없으면 지움) */
  function counts(total, by) {
    list.querySelectorAll('label').forEach(function (row) {
      var c = row.querySelector('input').value;
      row.querySelector('b').textContent = !by ? '' : c === '전체' ? total : by[c].length;
      row.classList.toggle('none', !!by && c !== '전체' && !by[c].length);
    });
  }

  function row(o) {
    var li = el('li'), a = el('a');
    a.href = o.url;
    if (o.cat === '메뉴') {
      a.className = 'msr-menu';
      o.crumb.forEach(function (c) { marked(a.appendChild(el('span')), c); });
    } else {
      if (o.img) {
        var pic = el('img');
        pic.src = o.img; pic.alt = ''; pic.loading = 'lazy';
        pic.onerror = function () { pic.remove(); };
        a.appendChild(pic);
      }
      var t = a.appendChild(el('div'));
      marked(t.appendChild(el('strong')), o.title);
      if (o.sub) marked(t.appendChild(el('em')), o.sub);
      if (o.body) marked(t.appendChild(el('p')), snippet(o));
      if (o.date) t.appendChild(el('small', null, o.date));
    }
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      close();
    });
    li.appendChild(a);
    return li;
  }

  function render() {
    list.querySelectorAll('input').forEach(function (box) {
      box.checked = box.value === '전체' ? !picked.length : picked.indexOf(box.value) > -1;
    });
    var chosen = CATS.filter(function (c) { return picked.indexOf(c) > -1; });
    pickBtn.querySelector('span').textContent = !chosen.length ? '전체' : chosen[0] + (chosen.length > 1 ? ' 외 ' + (chosen.length - 1) : '');
    tags.textContent = '';
    if (terms.length > 1) terms.forEach(function (t) {
      var b = el('button', null, t);
      b.type = 'button';
      b.setAttribute('aria-label', t + ' 검색어 빼기');
      b.innerHTML += I_X;
      b.addEventListener('click', function () { terms.splice(terms.indexOf(t), 1); open = {}; render(); });
      tags.appendChild(b);
    });

    panel.classList.toggle('has-result', !!terms.length);
    out.textContent = '';
    if (!terms.length) { counts(); return; }

    out.appendChild(el('p', 'msr-wait', '자료를 모으는 중입니다…'));
    load().then(function () {
      if (!terms.length) return;
      var low = terms.map(function (t) { return t.toLowerCase(); });
      var hit = items.filter(function (o) { return low.every(function (t) { return o.hay.indexOf(t) > -1; }); });
      var by = {};
      CATS.forEach(function (c) { by[c] = []; });
      hit.forEach(function (o) { by[o.cat].push(o); });
      var inTitle = function (o) { var s = o.title.toLowerCase(); return low.filter(function (t) { return s.indexOf(t) > -1; }).length; };
      CATS.forEach(function (c) {
        by[c].sort(function (a, b) { return inTitle(b) - inTitle(a) || b.date.localeCompare(a.date); });
      });
      counts(hit.length, by);

      var shown = picked.length ? CATS.filter(function (c) { return picked.indexOf(c) > -1; }) : CATS;
      var total = shown.reduce(function (n, c) { return n + by[c].length; }, 0);
      out.textContent = '';
      var sum = el('p', 'msr-sum');
      sum.appendChild(document.createTextNode((picked.length ? shown.join(', ') : '전체') + '에서 '));
      sum.appendChild(el('b', null, total + '건'));
      sum.appendChild(document.createTextNode('을 찾았습니다.'));
      var bar = el('div', 'msr-bar');
      bar.appendChild(sum);
      openHot(false);
      bar.appendChild(popular());
      out.appendChild(bar);
      if (failed.length) out.appendChild(el('p', 'msr-warn', '일부 자료를 읽지 못했습니다. 잠시 뒤 다시 검색해 주세요.'));
      if (!total) {
        out.appendChild(el('p', 'msr-empty', '‘' + terms.join(' ') + '’에 대한 결과가 없습니다. 다른 검색어를 입력하거나 파트를 ‘전체’로 바꿔 보세요.'));
        return;
      }
      shown.forEach(function (c) {
        var list = by[c];
        if (!list.length) return;
        var sec = el('section', 'msr-sec'), head = el('div', 'msr-sh'), h = el('h3', null, c);
        h.appendChild(el('span', null, list.length + '건'));
        head.appendChild(h);
        var ul = el('ul');
        list.slice(0, open[c] ? list.length : FIRST).forEach(function (o) { ul.appendChild(row(o)); });
        if (list.length > FIRST) {
          var more = el('button', 'msr-more', open[c] ? '− 접기' : '+ 더보기 ' + (list.length - FIRST));
          more.type = 'button';
          more.setAttribute('aria-expanded', String(!!open[c]));
          more.addEventListener('click', function () {
            var wasOpen = !!open[c], keep = out.scrollTop;
            open[c] = !wasOpen;
            render();
            load().then(function () { out.scrollTop = keep; });
          });
          head.appendChild(more);
        }
        sec.appendChild(head);
        sec.appendChild(ul);
        out.appendChild(sec);
      });
    });
  }

  /* 검색창은 헤더 바로 아래, 화면 가운데 */
  function place() {
    var hd = document.querySelector('header');
    var top = hd ? Math.max(0, Math.round(hd.getBoundingClientRect().bottom)) : 0;
    document.documentElement.style.setProperty('--msr-top', top + 'px');
  }
  function buttons() { return document.querySelectorAll('a.hd-ic[aria-label="검색"]'); }
  function show(from) {
    if (!panel) build();
    opener = from || null;
    place();
    void panel.offsetHeight;   /* 처음 열 때도 위에서 내려오도록 닫힌 모습을 먼저 계산 */
    document.documentElement.classList.add('msr-open');
    buttons().forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    render();
    load();
    setTimeout(function () { input.focus({ preventScroll: true }); }, 30);
  }
  function close() {
    if (!document.documentElement.classList.contains('msr-open')) return;
    openList(false);
    openHot(false);
    document.documentElement.classList.remove('msr-open');
    buttons().forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (opener) opener.focus({ preventScroll: true });
  }

  buttons().forEach(function (b) {
    b.setAttribute('role', 'button');
    b.setAttribute('aria-expanded', 'false');
    b.removeAttribute('data-nolink');
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.hd-ic[aria-label="검색"]');
    if (!a) return;
    e.preventDefault();
    if (document.documentElement.classList.contains('msr-open')) close(); else show(a);
  });
  window.addEventListener('resize', function () { if (document.documentElement.classList.contains('msr-open')) place(); });

  window.mocaSearch = { open: show, close: close, load: load };
})();

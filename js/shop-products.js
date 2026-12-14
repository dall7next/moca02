/* 뮤지엄숍 상품안내: 컬렉션·추천 묶음·검색·정렬 */
(function () {
  var S = window.mocaShop, every = S.items(), all = every.filter(function (p) { return !p.bestOnly; }), $ = function (s) { return document.querySelector(s); };
  var PER = 16, q = new URLSearchParams(location.search), st = { cat: q.get('cat') || 'all', pick: q.get('pick') || '', word: q.get('q') || '', sort: 'base', page: Math.max(1, parseInt(q.get('p'), 10) || 1) };
  if (!/^(all|B|G|W)$/.test(st.cat)) st.cat = 'all';
  var cats = $('#shCats'), picks = $('#shPicksBar'), grid = $('#shGrid'), pager = $('#shPager'), input = $('#shWord');
  cats.innerHTML = [['all', '전체', 'ALL']].concat(Object.keys(S.CATS).map(function (c) { return [c, S.CATS[c].ko, c]; })).map(function (c) {
    var n = c[0] === 'all' ? all.length : all.filter(function (p) { return p.cat === c[0]; }).length;
    return '<button type="button" data-cat="' + c[0] + '">' + (c[0] === 'all' ? '' : '<b>' + c[2] + '</b>') + c[1] + ' <i>' + n + '</i></button>';
  }).join('');
  picks.innerHTML = Object.keys(S.PICKS).map(function (k) { return '<button type="button" data-pick="' + k + '" lang="en">' + S.PICKS[k].en + '</button>'; }).join('');
  input.value = st.word;
  function list() {
    var w = st.word.trim().toLowerCase().split(/\s+/).filter(Boolean);
    var a = (st.pick === 'best' ? every : all).filter(function (p) {
      if (st.cat !== 'all' && p.cat !== st.cat) return false;
      if (st.pick && !S.inPick(p, st.pick)) return false;
      var hay = (p.name + ' ' + p.en + ' ' + p.desc + ' ' + S.CATS[p.cat].ko + ' ' + p.opts.map(function (o) { return o.label; }).join(' ')).toLowerCase();
      return w.every(function (x) { return hay.indexOf(x) > -1; });
    });
    var v = function (p) { return S.pay(p, p.opts[0]); };
    if (st.sort === 'low') a.sort(function (x, y) { return v(x) - v(y); });
    if (st.sort === 'high') a.sort(function (x, y) { return v(y) - v(x); });
    if (st.sort === 'name') a.sort(function (x, y) { return x.name.localeCompare(y.name, 'ko'); });
    return a;
  }
  function render() {
    cats.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === st.cat); });
    picks.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === st.pick); });
    var a = list(), pages = Math.max(1, Math.ceil(a.length / PER));
    st.page = Math.min(st.page, pages);
    $('#shCount').innerHTML = '<b>' + a.length + '</b>개 상품';
    grid.innerHTML = a.length ? a.slice((st.page - 1) * PER, st.page * PER).map(S.card).join('') : '<p class="sh-empty">찾는 상품이 없습니다. 다른 낱말로 찾아 보세요.</p>';
    /* 16개씩 한 페이지 */
    var L = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>', R = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>', h = '';
    if (pages > 1) {
      h += '<button type="button" data-p="' + (st.page - 1) + '" aria-label="이전 페이지"' + (st.page === 1 ? ' disabled' : '') + '>' + L + '</button>';
      for (var i = 1; i <= pages; i++) h += '<button type="button" data-p="' + i + '"' + (i === st.page ? ' aria-current="page"' : '') + '>' + i + '</button>';
      h += '<button type="button" data-p="' + (st.page + 1) + '" aria-label="다음 페이지"' + (st.page === pages ? ' disabled' : '') + '>' + R + '</button>';
    }
    pager.innerHTML = h;
    var u = new URLSearchParams(); if (st.cat !== 'all') u.set('cat', st.cat); if (st.pick) u.set('pick', st.pick); if (st.word) u.set('q', st.word); if (st.page > 1) u.set('p', st.page);
    history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
  }
  cats.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { st.cat = b.dataset.cat; st.page = 1; render(); } });
  picks.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { st.pick = st.pick === b.dataset.pick ? '' : b.dataset.pick; st.page = 1; render(); } });
  $('#shSearch').addEventListener('submit', function (e) { e.preventDefault(); st.word = input.value; st.page = 1; render(); });
  input.addEventListener('input', function () { st.word = input.value; st.page = 1; render(); });
  $('#shSort').addEventListener('change', function (e) { st.sort = e.target.value; st.page = 1; render(); });
  pager.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    st.page = +b.dataset.p; render();
    var y = $('.sh-tools').getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: 'smooth' });
  });
  $('#shDate').textContent = window.SHOP_DATE;
  render();
})();

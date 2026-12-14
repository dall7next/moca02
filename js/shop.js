/* 뮤지엄숍 소개 */
(function () {
  var S = window.mocaShop, all = S.items(), by = function (id) { return all.filter(function (p) { return p.id === id; })[0]; };
  var base = all.filter(function (p) { return !p.bestOnly; });
  document.querySelectorAll('[data-count]').forEach(function (e) { var c = e.dataset.count; e.textContent = c === 'all' ? base.length : base.filter(function (p) { return p.cat === c; }).length; });

  /* 첫 화면 모자이크: 6칸이 차례로 다른 상품으로 바뀜 (B·G·W 바탕이 섞이도록) */
  var tiles = [].slice.call(document.querySelectorAll('.sh-mosaic a'));
  var pool = { B: all.filter(function (p) { return p.cat === 'B'; }), G: all.filter(function (p) { return p.cat === 'G'; }), W: all.filter(function (p) { return p.cat === 'W'; }) };
  var used = {};
  function fill(a, p) {
    a.dataset.cat = p.cat; a.href = 'shop-item.html?id=' + p.id;
    a.querySelector('img').src = S.img(p); a.querySelector('img').alt = p.name;
    a.querySelector('span').textContent = p.name; used[p.id] = a;
  }
  function next(cat) { var c = pool[cat].filter(function (p) { return !used[p.id]; }); return c[Math.floor(Math.random() * c.length)]; }
  tiles.forEach(function (a) { var p = by(a.dataset.id); if (p) fill(a, p); });
  var k = 0, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) setInterval(function () {
    if (document.hidden) return;
    var a = tiles[k++ % tiles.length], im = a.querySelector('img'), p = next(a.dataset.cat);
    if (!p || a.matches(':hover')) return;
    Object.keys(used).forEach(function (id) { if (used[id] === a) delete used[id]; });
    im.classList.add('out');
    setTimeout(function () { var pre = new Image(); pre.onload = function () { fill(a, p); im.classList.remove('out'); }; pre.src = S.img(p); }, 800);
  }, 2600);

  /* 세 가지 바탕: 대표 사진 3장 */
  document.querySelectorAll('.sh-col .thumbs').forEach(function (u) {
    u.innerHTML = u.dataset.ids.split(' ').map(function (id) { var p = by(id); return p ? '<img src="' + S.img(p) + '" alt="" loading="lazy">' : ''; }).join('');
  });

  /* 네 가지 추천 (주력상품 운영전략) */
  var box = document.getElementById('shPicks');
  box.innerHTML = Object.keys(S.PICKS).map(function (k) {
    var g = S.PICKS[k], list = all.filter(function (p) { return S.inPick(p, k); });
    return '<section class="sh-pick"><span class="no">' + g.no + '</span><h3 lang="en">' + g.en + '</h3><strong>' + g.ko + '</strong><p class="why">' + g.why + '</p><ul>' +
      list.map(function (p) { return '<li><a href="shop-item.html?id=' + p.id + '"><img src="' + S.img(p) + '" alt="" loading="lazy"><span><b>' + S.esc(p.name) + '</b><small>' + S.won(S.pay(p, p.opts[0])) + '원</small></span></a></li>'; }).join('') +
      '</ul></section>';
  }).join('');

  /* 글자 → 캐릭터 → 물건 */
  document.querySelectorAll('.sh-steps a').forEach(function (a) {
    var p = by(a.dataset.id); if (!p) return;
    a.href = 'shop-item.html?id=' + p.id;
    a.innerHTML = '<img src="' + S.img(p) + '" alt="" loading="lazy"><b>' + S.esc(p.name) + '</b><small>' + S.won(S.pay(p, p.opts[0])) + '원 · ' + p.opts.length + '종</small>';
  });
})();

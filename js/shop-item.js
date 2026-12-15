/* 뮤지엄숍 상품 안내: 사진·옵션·가격 (매장 판매 전용, 온라인 구매 없음) */
(function () {
  var S = window.mocaShop, all = S.items(), $ = function (s) { return document.querySelector(s); };
  var id = new URLSearchParams(location.search).get('id'), p = all.filter(function (x) { return x.id === id; })[0];
  if (!p) { location.replace('shop-products.html'); return; }
  document.title = p.name + ' | 뮤지엄숍 | 부산현대미술관 Museum of Contemporary Art Busan';
  $('#crumbName').textContent = p.name;
  var gal = $('.sh-gal'), main = $('#galMain'), thumbs = $('#galThumbs');
  gal.dataset.cat = p.cat;
  function show(i) {
    main.src = S.img(p, i); main.alt = p.name;
    thumbs.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-current', k === i); });
  }
  thumbs.innerHTML = p.imgs.length > 1 ? p.imgs.map(function (f, i) { return '<li><button type="button" aria-label="사진 ' + (i + 1) + '"><img src="images/shop/' + f + '?v=7" alt="" loading="lazy"></button></li>'; }).join('') : '';
  thumbs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show([].indexOf.call(thumbs.querySelectorAll('button'), b)); });
  $('#itCat').innerHTML = '<span class="sh-cat" data-cat="' + p.cat + '"><b>' + p.cat + '</b>' + S.CATS[p.cat].ko + (p.pick ? ' · <span lang="en">' + S.PICKS[p.pick].en + '</span>' : '') + '</span>';
  $('#itName').textContent = p.name; $('#itEn').textContent = p.en; $('#itDesc').textContent = p.desc;

  /* 사진이 없는 옵션은 바로 앞 옵션의 사진을 씀 (같은 묶음 사진) */
  p.opts.forEach(function (o, i) { if (o.img == null) { o.own = false; o.img = i ? p.opts[i - 1].img : 0; } });
  var sel = p.opts.findIndex(S.ok);
  if (sel < 0) sel = 0;
  var opts = $('#itOpts');
  if (p.opts.length > 1 || p.opts[0].label) {
    opts.innerHTML = p.opts.map(function (o, i) {
      var im = o.own !== false ? '<img src="images/shop/' + p.imgs[o.img] + '?v=7" alt="">' : '';
      return '<button type="button" class="' + (im ? '' : 'noimg') + '"' + (S.ok(o) ? '' : ' disabled') + '>' + im + '<span>' + S.esc(o.label || p.name) + (S.ok(o) ? '' : ' <small>품절</small>') + '</span></button>';
    }).join('');
    opts.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; sel = [].indexOf.call(opts.children, b); paint(); });
  } else $('#itOptField').hidden = true;
  function paint() {
    var o = p.opts[sel];
    [].forEach.call(opts.children, function (b, i) { b.setAttribute('aria-pressed', i === sel); });
    if (o.img != null) show(o.img); else if (!thumbs.querySelector('[aria-current="true"]')) show(0);
    $('#itPrice').innerHTML = S.priceHTML(p, o);
  }
  paint();

  /* 같은 컬렉션의 다른 상품 */
  var more = all.filter(function (x) { return x.cat === p.cat && x.id !== p.id && !x.bestOnly; });
  more.sort(function () { return Math.random() - .5; });
  $('#itMore').innerHTML = more.slice(0, 4).map(S.card).join('');
  $('#itMoreLink').href = 'shop-products.html?cat=' + p.cat;
  $('#itMoreTitle').textContent = S.CATS[p.cat].ko + ' 컬렉션의 다른 상품';
})();

/* 뮤지엄숍 상품 구매: 옵션·수량·합계 → 주문 확인 (시안: 결제 연결 전 단계) */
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
  var sel = p.opts.findIndex(S.ok), qty = 1;
  if (sel < 0) sel = 0;
  var opts = $('#itOpts');
  if (p.opts.length > 1 || p.opts[0].label) {
    opts.innerHTML = p.opts.map(function (o, i) {
      var im = o.own !== false ? '<img src="images/shop/' + p.imgs[o.img] + '?v=7" alt="">' : '';
      return '<button type="button" class="' + (im ? '' : 'noimg') + '"' + (S.ok(o) ? '' : ' disabled') + '>' + im + '<span>' + S.esc(o.label || p.name) + (S.ok(o) ? '' : ' <small>품절</small>') + '</span></button>';
    }).join('');
    opts.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; sel = [].indexOf.call(opts.children, b); qty = 1; paint(); });
  } else $('#itOptField').hidden = true;
  $('#qMinus').addEventListener('click', function () { qty = Math.max(1, qty - 1); paint(); });
  $('#qPlus').addEventListener('click', function () { qty = Math.min(p.opts[sel].stock == null ? 99 : p.opts[sel].stock, qty + 1); paint(); });
  function paint() {
    var o = p.opts[sel], out = !S.ok(o), max = o.stock == null ? 99 : o.stock;
    [].forEach.call(opts.children, function (b, i) { b.setAttribute('aria-pressed', i === sel); });
    if (o.img != null) show(o.img); else if (!thumbs.querySelector('[aria-current="true"]')) show(0);
    $('#itPrice').innerHTML = S.priceHTML(p, o);
    $('#qOut').textContent = qty;
    $('#qMinus').disabled = qty <= 1; $('#qPlus').disabled = out || qty >= max;
    var s = $('#itStock');
    s.textContent = out ? '품절' : o.stock != null && o.stock <= 5 ? '남은 수량 ' + o.stock + '개' : '구매 가능';
    s.classList.toggle('low', out || (o.stock != null && o.stock <= 5));
    $('#itTotal').textContent = S.won(S.pay(p, o) * qty) + '원';
    $('#itBuy').disabled = out; $('#itBuy').textContent = out ? '품절' : '구매하기';
  }
  paint();

  /* 주문 확인 */
  var dlg = $('#buyDlg');
  $('#itBuy').addEventListener('click', function () {
    var o = p.opts[sel];
    $('#dlgImg').src = S.img(p, o.img != null ? o.img : 0);
    $('#dlgName').textContent = p.name; $('#dlgOpt').textContent = (o.label ? o.label + ' · ' : '') + qty + '개';
    $('#dlgSum').textContent = S.won(S.pay(p, o) * qty) + '원';
    $('#dlgStep1').hidden = false; $('#dlgStep2').hidden = true;
    dlg.showModal();
  });
  $('#dlgNext').addEventListener('click', function () { $('#dlgStep1').hidden = true; $('#dlgStep2').hidden = false; });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });

  /* 같은 컬렉션의 다른 상품 */
  var more = all.filter(function (x) { return x.cat === p.cat && x.id !== p.id && !x.bestOnly; });
  more.sort(function () { return Math.random() - .5; });
  $('#itMore').innerHTML = more.slice(0, 4).map(S.card).join('');
  $('#itMoreLink').href = 'shop-products.html?cat=' + p.cat;
  $('#itMoreTitle').textContent = S.CATS[p.cat].ko + ' 컬렉션의 다른 상품';
})();

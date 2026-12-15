/* 뮤지엄숍 공통: 상품 자료(shop-data.js)로 카드·가격을 만듦. 시민에게는 판매가만 보이고, 재고가 0이면 품절로 표시 */
(function () {
  var CATS = { B: { ko: 'M.I', en: 'museum identity' }, G: { ko: '친환경', en: 'eco & sustainable' }, W: { ko: '전시', en: 'art & exhibition' } };
  var PICKS = {
    best: { no: '01', en: 'BEST SELLER', ko: '판매 선도 상품', why: '판매량과 매출 기여도가 가장 높은 상품' },
    art: { no: '02', en: 'ART & EXHIBITION', ko: '아티스트·전시 연계', why: '작가 인지도와 전시 콘텐츠를 잇는 상품' },
    eco: { no: '03', en: 'ECO & SUSTAINABLE', ko: '친환경·가치소비', why: '재활용 소재와 친환경 제작, 지속가능성' },
    id: { no: '04', en: 'MUSEUM IDENTITY', ko: '뮤지엄 아이덴티티', why: '미술관 고유의 이미지와 상징을 담은 상품' }
  };
  /* bestOnly: BEST SELLER 묶음에서만 보이는 사진별 단독 상품(전체·분류 목록과 개수에서는 빠짐) */
  function inPick(p, k) { return p.pick === k; }
  function items() { return window.SHOP_ITEMS || []; }
  function won(n) { return Number(n || 0).toLocaleString('ko-KR'); }
  function pay(p, op) { return op.price; }
  function minOpt(p) { var a = p.opts.filter(ok); a = a.length ? a : p.opts; return a.reduce(function (m, o) { return pay(p, o) < pay(p, m) ? o : m; }, a[0]); }
  function priceHTML(p, op, from) {
    op = op || minOpt(p);
    var v = pay(p, op), h = '';
    var multi = from && p.opts.some(function (o) { return pay(p, o) !== v; });
    h += won(v) + '<small>원' + (multi ? '~' : '') + '</small>';
    return h;
  }
  /* 재고 칸이 비어 있으면(null) 수량 관리 안 하는 상품 → 판매 중 */
  function ok(o) { return o.stock == null || o.stock > 0; }
  function soldOut(p) { return !p.opts.some(ok); }
  function img(p, i) { return 'images/shop/' + (p.imgs[i || 0] || p.imgs[0]) + '?v=7'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function card(p) {
    var n = p.opts.length > 1 ? '<span class="n">' + p.opts.length + '종</span>' : '';
    return '<a class="sh-card" data-cat="' + p.cat + '" href="shop-item.html?id=' + p.id + '">' +
      '<div class="ph"><img src="' + img(p) + '" alt="' + esc(p.name) + '" loading="lazy">' + n +
      (soldOut(p) ? '<span class="so">SOLD OUT</span>' : '<span class="go">자세히 보기' + ARROW + '</span>') + '</div>' +
      '<div class="meta"><span class="sh-cat" data-cat="' + p.cat + '"><b>' + p.cat + '</b>' + CATS[p.cat].ko + '</span>' +
      '<h3>' + esc(p.name) + '</h3><p>' + esc(p.desc) + '</p><div class="sh-price">' + priceHTML(p, null, true) + '</div></div></a>';
  }
  window.mocaShop = { CATS: CATS, PICKS: PICKS, items: items, inPick: inPick, won: won, pay: pay, priceHTML: priceHTML, soldOut: soldOut, ok: ok, img: img, esc: esc, card: card, ARROW: ARROW };

  /* 메뉴 고정 */
  var hd = document.querySelector('header');
  if (hd) addEventListener('scroll', function () { hd.classList.toggle('fixed', scrollY > 120); }, { passive: true });
})();

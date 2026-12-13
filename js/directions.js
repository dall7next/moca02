(() => {
  const $ = s => document.querySelector(s), hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  /* ---------- 약도: 확대·축소, 끌어 옮기기, 항목 보기, 표시 선택 ---------- */
  const box = $('#drMap'), map = box.querySelector('.map');
  const marks = [...map.querySelectorAll('.mk')], pins = [...map.querySelectorAll('.mk, .fix')];
  const zoomBtn = k => box.querySelector('[data-z="' + k + '"]');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let v, home, anim;
  const size = () => ({ W: box.clientWidth, H: box.clientHeight });
  /* 처음 화면: PC는 전체, 좁은 화면은 미술관 주변 */
  function homeView() {
    const { W, H } = size();
    if (W < 600) return { x: 310, y: 440, w: 560 };
    return { x: 505, y: 335, w: Math.max(960, 640 * W / H) };
  }
  function draw() {
    const { W, H } = size(); if (!W) return;
    const h = v.w * H / W, s = v.w / W, k = s * (W < 600 ? .86 : 1);
    map.setAttribute('viewBox', (v.x - v.w / 2) + ' ' + (v.y - h / 2) + ' ' + v.w + ' ' + h);
    pins.forEach(p => p.setAttribute('transform', 'translate(' + p.dataset.x + ' ' + p.dataset.y + ') scale(' + k + ')'));
    zoomBtn('in').disabled = v.w <= 261;
    zoomBtn('out').disabled = v.w >= 1399;
    box.classList.toggle('zoomed', v.w < home.w - 1);
  }
  const clamp = t => ({ x: Math.min(960, Math.max(40, t.x)), y: Math.min(620, Math.max(40, t.y)), w: Math.min(1400, Math.max(260, t.w)) });
  function move(to) {
    to = clamp(to); cancelAnimationFrame(anim);
    if (still || document.hidden) { v = to; draw(); return; }
    const from = { ...v }, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / 420), e = 1 - Math.pow(1 - p, 3);
      v = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, w: from.w + (to.w - from.w) * e };
      draw(); if (p < 1) anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }
  function select(m) {
    marks.forEach(x => x.classList.toggle('on', x === m));
    $('#drName').textContent = m.dataset.name; $('#drSub').textContent = m.dataset.sub;
  }
  function filter(f) {
    box.parentNode.querySelectorAll('.dr-chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    marks.forEach(m => m.classList.toggle('dim', f !== 'all' && m.dataset.kind !== f && m.dataset.kind !== 'museum'));
    const list = marks.filter(m => m.dataset.kind === f);
    if (!list.length) { select(marks.find(m => m.dataset.key === 'museum')); move(home); return; }
    select(list.find(m => m.dataset.key === 'p1') || list[0]);
    const xs = list.map(m => +m.dataset.x), ys = list.map(m => +m.dataset.y), { W, H } = size();
    const spanX = Math.max(...xs) - Math.min(...xs), spanY = Math.max(...ys) - Math.min(...ys);
    const w = Math.max(f === 'museum' ? 480 : 520, spanX + 260, (spanY + 220) * W / H);
    move({ x: (Math.max(...xs) + Math.min(...xs)) / 2, y: (Math.max(...ys) + Math.min(...ys)) / 2, w });
  }
  document.querySelectorAll('.dr-chips button').forEach(b => b.addEventListener('click', () => filter(b.dataset.f)));
  zoomBtn('in').addEventListener('click', () => move({ ...v, w: v.w * .7 }));
  zoomBtn('out').addEventListener('click', () => move({ ...v, w: v.w / .7 }));
  zoomBtn('reset').addEventListener('click', () => filter('all'));

  let drag = null, moved = false;
  map.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); drag = { px: e.clientX, py: e.clientY, x: v.x, y: v.y, id: e.pointerId }; moved = false; });
  map.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py;
    if (!moved && Math.hypot(dx, dy) < 5) return;
    if (!moved) { moved = true; map.setPointerCapture(e.pointerId); map.classList.add('drag'); }
    const s = v.w / size().W;
    v = clamp({ x: drag.x - dx * s, y: drag.y - dy * s, w: v.w }); draw();
  });
  const end = () => { drag = null; map.classList.remove('drag'); };
  map.addEventListener('pointerup', end); map.addEventListener('pointercancel', end);
  marks.forEach(m => {
    m.addEventListener('click', () => { if (!moved) select(m); });
    m.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(m); move({ x: +m.dataset.x, y: +m.dataset.y, w: v.w }); } });
  });
  let lastW = 0;
  new ResizeObserver(() => {
    const W = box.clientWidth; if (!W || W === lastW) return;
    lastW = W; home = homeView(); v = { ...home }; draw();
  }).observe(box);
  home = homeView(); v = { ...home }; draw();
  select(marks.find(m => m.dataset.key === 'museum'));

  /* ---------- 주소 복사 ---------- */
  const copy = $('.dr-copy'), copyText = copy.querySelector('span');
  function fallback(text) {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t); t.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    t.remove(); return ok;
  }
  copy.addEventListener('click', () => {
    const text = copy.dataset.copy;
    const done = ok => { copyText.textContent = ok ? '복사했습니다' : '복사하지 못했습니다'; setTimeout(() => copyText.textContent = '주소 복사', 2000); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => done(true), () => done(fallback(text)));
    else done(fallback(text));
  });
})();

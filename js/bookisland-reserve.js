/* 캐릭터 눈동자: 마우스를 따라 움직임 */
(() => {
  const img = document.querySelector('img.br-chars');
  if (!img || !window.fetch || !matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  fetch(img.getAttribute('src')).then(r => r.ok ? r.text() : Promise.reject()).then(txt => {
    const svg = new DOMParser().parseFromString(txt, 'image/svg+xml').documentElement;
    if (!svg || svg.nodeName !== 'svg') return;
    svg.setAttribute('class', 'br-chars');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    img.replaceWith(svg);
    const eyes = [];
    svg.querySelectorAll('circle[fill="#111512"]').forEach(p => {
      const w = p.previousElementSibling;
      if (w && w.getAttribute('fill') === '#fff' && w.getAttribute('cx') === p.getAttribute('cx') && w.getAttribute('cy') === p.getAttribute('cy')) {
        eyes.push({ p, x: +w.getAttribute('cx'), y: +w.getAttribute('cy'), max: +w.getAttribute('r') - +p.getAttribute('r') });
      }
    });
    if (!eyes.length) return;
    let mx = 0, my = 0, raf = 0;
    const pt = svg.createSVGPoint();
    const draw = () => {
      raf = 0;
      eyes.forEach(e => {
        const m = e.p.getScreenCTM();
        if (!m) return;
        pt.x = mx; pt.y = my;
        const l = pt.matrixTransform(m.inverse());
        const dx = l.x - e.x, dy = l.y - e.y, d = Math.hypot(dx, dy) || 1;
        const k = Math.min(e.max, d / 12) / d;
        e.p.setAttribute('transform', 'translate(' + (dx * k).toFixed(2) + ' ' + (dy * k).toFixed(2) + ')');
      });
    };
    addEventListener('pointermove', ev => { mx = ev.clientX; my = ev.clientY; if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
  }).catch(() => {});
})();

(() => {
  /* 내려갈수록 세로선이 초록으로 차오르고, 지난 연도의 점이 켜짐 */
  const line = document.getElementById('hsLine'), fill = line.querySelector('.hs-fill'), rows = [...line.querySelectorAll('.hs-row')];
  let wait = false;
  const draw = () => {
    wait = false;
    const box = line.getBoundingClientRect(), mark = innerHeight * .62, top = parseFloat(getComputedStyle(fill).top) || 0;
    const end = line.querySelector('.hs-today i').getBoundingClientRect().top - box.top - top;
    const h = Math.max(0, Math.min(end, mark - box.top - top));
    fill.style.height = h + 'px';
    rows.forEach(r => r.classList.toggle('on', r.querySelector('.hs-node').getBoundingClientRect().top < mark));
  };
  const ask = () => { if (!wait) { wait = true; requestAnimationFrame(draw); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  draw();
})();

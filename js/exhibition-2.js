/* 점선의 점 간격을 선택한 탭 가운데의 녹색 원에 맞춤 */
(() => {
  const ul = document.querySelector('.tabs ul');
  if (!ul) return;
  const fit = () => {
    const b = ul.querySelector('[aria-selected="true"]');
    if (!b) return;
    const r = b.getBoundingClientRect();
    ul.style.setProperty('--dot-x', (r.left + r.width / 2 - ul.getBoundingClientRect().left - 5) + 'px');
  };
  new MutationObserver(fit).observe(ul, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
  new ResizeObserver(fit).observe(ul);
  if (document.fonts) document.fonts.ready.then(fit);
  fit();
})();

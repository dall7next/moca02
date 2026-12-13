(() => {
  const chips = document.querySelectorAll('#arChips button'), items = document.querySelectorAll('#arList li');
  chips.forEach(b => b.addEventListener('click', () => {
    chips.forEach(x => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    const f = b.dataset.f;
    items.forEach(li => { li.hidden = !(f === 'all' || li.dataset.k === f); });
  }));
})();

(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const q = $('#ogQ'), all = $('#ogAll'), count = $('#ogCount'), cards = $$('.og-card'), base = count.textContent;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const source = new Map(cards.map(c => [c, c.querySelector('ul').innerHTML]));
  let dept = '';
  const tabs = $('.gr-scroll');
  tabs.scrollLeft = tabs.scrollWidth;
  if (document.fonts) document.fonts.ready.then(() => { tabs.scrollLeft = tabs.scrollWidth; });

  const setOpen = (card, on) => {
    const b = card.querySelector('.og-more');
    card.classList.toggle('open', on);
    if (!b) return;
    b.setAttribute('aria-expanded', on);
    b.firstElementChild.textContent = on ? '접기' : '업무 ' + card.querySelectorAll('li.over').length + '개 더 보기';
  };
  /* 검색어를 글자 부분에서만 찾아 표시 */
  const paint = (card, words) => {
    const ul = card.querySelector('ul');
    ul.innerHTML = source.get(card);
    if (!words.length) return;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    const walker = document.createTreeWalker(ul, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(n => {
      const parts = n.nodeValue.split(re);
      if (parts.length < 2) return;
      n.replaceWith(...parts.map((p, i) => { if (!(i % 2)) return p; const m = document.createElement('mark'); m.textContent = p; return m; }));
    });
  };
  const apply = () => {
    const words = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let people = 0;
    cards.forEach(c => {
      const hit = (!dept || c.dataset.dept === dept) && words.every(w => c.dataset.text.includes(w));
      c.hidden = !hit;
      paint(c, hit ? words : []);
      setOpen(c, words.length ? hit : all.getAttribute('aria-pressed') === 'true');
      if (hit) { const [a, b] = c.querySelector('.og-h>b').textContent.split('~').map(Number); people += (b || a) - a + 1; }
    });
    $$('.og-pos').forEach(p => { p.hidden = !p.querySelector('.og-card:not([hidden])'); });
    $$('.og-dept').forEach(d => { d.hidden = !d.querySelector('.og-card:not([hidden])'); });
    $('#ogEmpty').hidden = people > 0;
    count.textContent = words.length || dept ? '찾은 직위 ' + people + '개' : base;
    $$('.og-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.dept === dept));
  };

  $$('.og-tabs button').forEach(b => b.addEventListener('click', () => { dept = b.dataset.dept; apply(); }));
  q.addEventListener('input', apply);
  $$('.og-chips button').forEach(b => b.addEventListener('click', () => { q.value = b.textContent; dept = ''; apply(); }));
  all.addEventListener('click', () => {
    const on = all.getAttribute('aria-pressed') !== 'true';
    all.setAttribute('aria-pressed', on);
    all.textContent = on ? '업무 모두 접기' : '업무 모두 펼치기';
    cards.forEach(c => setOpen(c, on));
  });
  $$('.og-more').forEach(b => b.addEventListener('click', () => { const c = b.closest('.og-card'); setOpen(c, !c.classList.contains('open')); }));
  $('#ogReset').addEventListener('click', () => { q.value = ''; dept = ''; apply(); });
  $$('.og-see').forEach(b => b.addEventListener('click', () => {
    q.value = ''; dept = b.dataset.dept; apply();
    $('#ogDuty').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }));
})();

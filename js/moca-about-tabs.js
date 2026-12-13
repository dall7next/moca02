(() => {
  const $ = (s) => document.querySelector(s), toast = $('#grToast');
  let timer = 0;
  const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 2200); };
  /* 점선의 점 위치를 선택 메뉴 아래 초록 점에 맞춤(전시 페이지와 같음) */
  const ul = document.querySelector('.gr-tabs ul');
  const dot = () => {
    const r = ul.querySelector('[aria-selected="true"]').getBoundingClientRect();
    ul.style.setProperty('--dot-x', (r.left + r.width / 2 - ul.getBoundingClientRect().left - 5) + 'px');
  };
  dot(); addEventListener('resize', dot); if (document.fonts) document.fonts.ready.then(dot);
  ul.addEventListener('click', e => { const b = e.target.closest('button[data-href]'); if (b && b.getAttribute('aria-selected') !== 'true') location.href = b.dataset.href; });
  $('#grPrint').addEventListener('click', () => window.print());
  $('#grShare').addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    if (navigator.share) { try { await navigator.share(data); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(data.url); say('주소를 복사했습니다'); }
    catch (e) { /* http 에서는 clipboard API 가 없어 옛 방식으로 복사 */
      const t = document.createElement('textarea'); t.value = data.url; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      const ok = document.execCommand('copy'); t.remove();
      say(ok ? '주소를 복사했습니다' : '주소를 복사하지 못했습니다');
    }
  });

  /* 아래쪽 구역은 화면에 들어올 때 떠오름 */
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.replace('wait', 'show'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.gr-rv').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('wait'); io.observe(el);
  });
})();

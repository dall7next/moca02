(() => {
  const $ = s => document.querySelector(s), hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  /* ---------- 대표 사진: 6초마다 넘김. 아래 탭·화살표·일시정지 ---------- */
  const stage = $('.fc-stage'), slides = [...stage.querySelectorAll('.fc-slide')], tabs = [...document.querySelectorAll('.fc-tabs button')], pause = $('#fcPause');
  let idx = 0, timer, hover = false, stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function schedule() { clearTimeout(timer); if (!stopped && !hover) timer = setTimeout(() => go(idx + 1), 6000); }
  function paint() {
    pause.classList.toggle('paused', stopped);
    pause.setAttribute('aria-label', stopped ? '자동 넘김 시작' : '자동 넘김 멈춤');
  }
  function go(n) {
    slides[idx].classList.remove('on');
    idx = (n + slides.length) % slides.length;
    const s = slides[idx];
    s.querySelectorAll('img').forEach(i => i.loading = 'eager');
    s.classList.add('on');
    $('.fc-hero').classList.toggle('is-all', idx === 0);
    const bar = $('.fc-tabs'), t = tabs[idx]; bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: 'smooth' });
    tabs.forEach((t, k) => t.setAttribute('aria-pressed', k === idx));
    $('#fcFloor').textContent = s.dataset.floor; $('#fcTitle').textContent = s.dataset.title; $('#fcSub').textContent = s.dataset.sub;
    schedule();
  }
  tabs.forEach((t, k) => t.addEventListener('click', () => go(k)));
  stage.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => go(+b.dataset.go)));
  $('#fcPrev').addEventListener('click', () => go(idx - 1));
  $('#fcNext').addEventListener('click', () => go(idx + 1));
  pause.addEventListener('click', () => { stopped = !stopped; paint(); schedule(); });
  /* 사진 위에 마우스가 있는 동안은 자동 넘김을 잠시 멈춤 */
  stage.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = true; schedule(); } });
  stage.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hover = false; schedule(); } });
  paint(); schedule();
})();

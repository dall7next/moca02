(() => {
  const $ = s => document.querySelector(s), hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });

  /* 관람 동선: 카드를 누르면 해당 단계가 선택됨 */
  const steps = [...document.querySelectorAll('.vg-flow ol > li')];
  steps.forEach(li => li.firstElementChild.addEventListener('click', () => steps.forEach(x => {
    x.classList.toggle('on', x === li);
    x.firstElementChild.setAttribute('aria-pressed', x === li);
  })));

  /* 관람 동선 설명 팝업: 설명이 있는 카드만, 클릭하면 열림 */
  steps.filter(li => li.querySelector('.vg-pop')).forEach(li => {
    const btn = li.firstElementChild, pop = li.querySelector('.vg-pop');
    let t, turn;
    const pics = [...pop.querySelectorAll('.vg-pics img')];
    const marks = [...pop.querySelectorAll('.vg-pic-dots button')];
    let n = 0;
    const show = k => {
      n = k;
      pics.forEach((im, i) => im.classList.toggle('on', i === n));
      marks.forEach((m, i) => m.setAttribute('aria-current', i === n));
    };
    const play = () => { clearInterval(turn); turn = setInterval(() => show((n + 1) % pics.length), 2800); };
    marks.forEach((m, i) => m.addEventListener('click', () => { show(i); play(); }));
    btn.setAttribute('aria-describedby', pop.id);
    /* 제목 줄 오른쪽에 닫기 버튼 */
    const x = document.createElement('button');
    x.type = 'button'; x.className = 'vg-pop-x'; x.setAttribute('aria-label', '설명 닫기');
    x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    pop.querySelector('.vg-pop-t').appendChild(x);
    x.addEventListener('click', () => { close(); btn.focus({ preventScroll: true }); });
    /* 카드 가운데에 맞추되, 화면 폭이 좁으면 잘리지 않게 안쪽으로 옮김 (화살표는 계속 카드 가운데) */
    const place = () => {
      const r = btn.getBoundingClientRect(), w = pop.offsetWidth, mid = r.width / 2;
      const x = Math.max(8 - r.left, Math.min(mid - w / 2, document.documentElement.clientWidth - 8 - w - r.left));
      pop.style.left = x + 'px';
      pop.style.setProperty('--ax', mid - x + 'px');
    };
    addEventListener('resize', () => { if (li.classList.contains('pop')) place(); });
    const open = () => {
      clearTimeout(t);
      if (li.classList.contains('pop')) return;
      const r = btn.getBoundingClientRect(), need = pop.offsetHeight + 12, head = document.querySelector('header');
      const above = r.top - (head ? Math.max(0, head.getBoundingClientRect().bottom) : 0);
      li.classList.toggle('below', above < need && innerHeight - r.bottom > above);
      place();
      li.classList.add('pop');
      if (pics.length > 1) { show(0); play(); }
    };
    const close = () => { clearTimeout(t); clearInterval(turn); li.classList.remove('pop'); };
    /* 카드를 눌렀을 때만 열고, 다시 누르거나 바깥을 누르면 닫음 */
    btn.addEventListener('click', () => { if (li.classList.contains('pop')) close(); else open(); });
    document.addEventListener('pointerdown', e => { if (!li.contains(e.target)) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  });

  /* 대표 사진 슬라이더: 6초마다 겹쳐 바뀌고, 아래 원을 누르면 해당 사진으로 이동 */
  const slides = [...document.querySelectorAll('.vg-slide')], dotBox = $('.vg-dots'), dots = [...dotBox.children], stage = $('.vg-stage');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let idx = 0, timer, hold = false;
  function schedule() { clearTimeout(timer); if (!hold && !still) timer = setTimeout(() => go(idx + 1), 6000); }
  function go(n) {
    slides[idx].classList.remove('on'); dots[idx].removeAttribute('aria-current');
    idx = (n + slides.length) % slides.length;
    slides[idx].querySelector('img').loading = 'eager';
    slides[idx].classList.add('on'); dots[idx].setAttribute('aria-current', 'true');
    schedule();
  }
  dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
  /* 원 위에 마우스나 키보드 초점이 있는 동안은 자동 넘김을 멈춤 */
  const setHold = v => { hold = v; schedule(); };
  dotBox.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') setHold(true); });
  dotBox.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') setHold(false); });
  dotBox.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) setHold(true); });
  dotBox.addEventListener('focusout', () => setHold(false));
  let x0 = null;
  stage.addEventListener('pointerdown', e => { x0 = e.target.closest('button') ? null : e.clientX; });
  stage.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(idx + (e.clientX < x0 ? 1 : -1)); x0 = null; });
  stage.addEventListener('dragstart', e => e.preventDefault());
  schedule();
})();

  // 상단 메뉴: 실제 페이지 주소(전시, 월별일정, 외부 예약 링크)는 이동하고, href="#"인 메뉴는 아직 연결 페이지가 없어 이동하지 않음
  document.querySelector(".gnb").addEventListener("click", e => {
    const a = e.target.closest("a");
    if (!a) return;
    const h = a.getAttribute("href") || "";
    if ((h && h !== "#") || a.target === "_blank") return;
    e.preventDefault();
  });

  // header: fixed on scroll
  const hd = document.getElementById('hd');
  const hero = document.querySelector('.hero');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
    const bl = document.querySelector('.bleed');
    const r = bl.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const t = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      bl.querySelectorAll('.bl-img').forEach(p => { p.style.transform = `scale(1.1) translateY(${t * -30}px)`; });
    }
  }, { passive: true });

  // hero slider
  const slides = [...document.querySelectorAll('.hero-slide')];
  const cur = document.getElementById('cur');
  const heroProg = document.getElementById('heroProg');
  const pauseBtn = document.getElementById('hPause');
  document.getElementById('total').textContent = String(slides.length).padStart(2, '0');
  // 사진 슬라이드는 6초. 영상 슬라이드는 영상이 끝까지 재생된 뒤 다음으로 넘어감
  const PHOTO_MS = 6000;
  const isVideo = i => slides[i].classList.contains('is-video');
  heroProg.innerHTML = slides.map(() => '<i></i>').join('');
  const segs = [...heroProg.children];
  const pauseIcon = pauseBtn.innerHTML;
  const playIcon = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>';
  let idx = 0, timer, paused = false;

  // 진행 막대: 남은 시간만큼 다시 채우기
  function fill(seconds, from = 0) {
    const s = segs[idx];
    s.classList.remove('on');
    s.style.setProperty('--dur', seconds + 's');
    s.style.setProperty('--from', from);
    void s.offsetWidth;
    s.classList.add('on');
  }

  // slide timer counts from when the current segment's fill started, so pausing resumes where it left off
  let started = 0, remaining = PHOTO_MS;
  function schedule(ms) {
    clearTimeout(timer);
    started = Date.now(); remaining = ms;
    timer = setTimeout(() => go(idx + 1), ms);
  }

  /* ----- 유튜브 영상 (IFrame Player API) ----- */
  const vFrame = document.getElementById('heroVideo');
  let player = null, vReady = false;
  const vTime = () => { try { return { t: player.getCurrentTime() || 0, d: player.getDuration() || 0 }; } catch (e) { return { t: 0, d: 0 }; } };
  function syncVideoBar() {
    const { t, d } = vTime();
    if (d > 0) fill(Math.max(d - t, .5), t / d);
  }
  function startVideo() {
    clearTimeout(timer);
    if (!vReady) { schedule(30000); fill(30); return; } // 영상을 못 불러오면 30초 뒤 넘어감
    player.seekTo(0, true);
    if (!paused) player.playVideo();
    setTimeout(syncVideoBar, 400);
  }
  function stopVideo() { if (vReady) player.pauseVideo(); }
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player(vFrame, {
      events: {
        onReady: () => { vReady = true; player.mute(); if (isVideo(idx)) startVideo(); },
        onStateChange: ev => {
          if (!isVideo(idx)) return;
          if (ev.data === YT.PlayerState.PLAYING) { vFrame.parentElement.classList.add('ready'); syncVideoBar(); }
          if (ev.data === YT.PlayerState.ENDED && !paused) go(idx + 1);
        }
      }
    });
  };
  if (vFrame) {
    const api = document.createElement('script');
    api.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(api);
  }

  function go(n) {
    slides[idx].classList.remove('on');
    segs[idx].classList.remove('on');
    if (isVideo(idx)) stopVideo();
    idx = (n + slides.length) % slides.length;
    slides[idx].classList.add('on');
    cur.textContent = String(idx + 1).padStart(2, '0');
    if (isVideo(idx)) { fill(1000); startVideo(); return; }
    fill(PHOTO_MS / 1000);
    if (paused) remaining = PHOTO_MS; else schedule(PHOTO_MS);
  }
  document.getElementById('hPrev').onclick = () => go(idx - 1);
  document.getElementById('hNext').onclick = () => go(idx + 1);
  pauseBtn.onclick = () => {
    paused = !paused;
    heroProg.classList.toggle('paused', paused);
    pauseBtn.innerHTML = paused ? playIcon : pauseIcon;
    pauseBtn.setAttribute('aria-label', paused ? '재생' : '일시정지');
    if (isVideo(idx) && vReady) {
      if (paused) player.pauseVideo(); else { player.playVideo(); syncVideoBar(); }
      return;
    }
    if (paused) { clearTimeout(timer); remaining -= Date.now() - started; }
    else schedule(remaining);
  };
  if (isVideo(0)) { fill(1000); startVideo(); } else { fill(PHOTO_MS / 1000); schedule(PHOTO_MS); }

  // hero grid: thin column/row lines with pulsing circles at the crossings.
  // Columns repeat at the same width past the content edges so wide screens see a continuous pattern.
  const grid = document.querySelector('.hero-grid');
  const xs = [];
  for (let k = -6; k <= 9; k++) xs.push(`${(k * 100 / 3).toFixed(3)}%`);
  const ys = ['24%', '58%'];
  grid.innerHTML =
    xs.map(x => `<span class="v" style="left:${x}"></span>`).join('') +
    ['0%', ...ys].map(y => `<span class="h" style="top:${y}"></span>`).join('') +
    xs.flatMap((x, i) => ys.map((y, j) => `<span class="p" style="left:${x};top:${y};animation-delay:${-((i + j) % 4) * 0.6}s"></span>`)).join('');

  // store carousel
  const track = document.getElementById('track');
  const step = () => track.querySelector('.prod').offsetWidth + 24;
  document.getElementById('sPrev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
  document.getElementById('sNext').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });

  // exhibition feature slider: side arrows, swipe on touch; 전시 더보기 follows the shown exhibition
  (() => {
    const body = document.querySelector('.exh-body');
    if (!body) return;
    const slides = [...body.querySelectorAll('.exh-slide')];
    const [prev, next] = body.querySelectorAll('.side-arrows .arrow');
    const more = document.querySelector('#exhibition .more-btn');
    let at = 0;
    const show = i => {
      at = (i + slides.length) % slides.length;
      slides.forEach((s, k) => { s.classList.toggle('on', k === at); s.setAttribute('aria-hidden', k === at ? 'false' : 'true'); });
      const link = slides[at].querySelector('.exh-info h3 a');
      if (more && link) more.setAttribute('href', link.getAttribute('href'));
      const sec = body.closest('section'); if (sec) sec.dataset.slide = at;
    };
    prev.addEventListener('click', () => show(at - 1));
    next.addEventListener('click', () => show(at + 1));
    let sx = null;
    body.addEventListener('touchstart', ev => { sx = ev.touches[0].clientX; }, { passive: true });
    body.addEventListener('touchend', ev => {
      if (sx === null) return;
      const dx = ev.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
    });
    show(0);
  })();

  // 책그림섬 사진 페이드 (5초마다)
  (() => {
    const imgs = [...document.querySelectorAll('.book-fade img')];
    if (imgs.length < 2) return;
    let k = 0;
    setInterval(() => {
      if (document.hidden) return;
      imgs[k].classList.remove('on');
      k = (k + 1) % imgs.length;
      imgs[k].classList.add('on');
    }, 5000);
  })();

  // 와이드 배경: 전시장 사진이 6초마다 차례로 바뀜
  (() => {
    const imgs = [...document.querySelectorAll('.bleed .bl-img')];
    if (imgs.length < 2) return;
    imgs.forEach(im => { im.style.objectPosition = im.dataset.pos || ''; });
    let k = 0;
    setInterval(() => {
      if (document.hidden) return;
      imgs[k].classList.remove('on');
      k = (k + 1) % imgs.length;
      imgs[k].classList.add('on');
    }, 6000);
  })();

  // collection carousel
  const colTrack = document.getElementById('colTrack');
  const colStep = () => colTrack.querySelector('.col-card').offsetWidth + 28;
  const colGo = dir => {
    const step = colStep(), max = colTrack.scrollWidth - colTrack.clientWidth;
    const idx = Math.round(colTrack.scrollLeft / step) + dir;
    colTrack.scrollTo({ left: Math.max(0, Math.min(idx * step, max)), behavior: 'smooth' });
  };
  document.getElementById('cPrev').onclick = () => colGo(-1);
  document.getElementById('cNext').onclick = () => colGo(1);

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

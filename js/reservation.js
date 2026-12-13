(() => {
  const $ = s => document.querySelector(s), hd = $('header');
  addEventListener('scroll', () => {
    hd.classList.toggle('fixed', scrollY > 120);
  }, { passive: true });
})();

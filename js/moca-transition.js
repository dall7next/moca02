/* a transition that ends on 메인 is tagged so the CSS can keep 메인 fixed */
  addEventListener('pagereveal', function (e) {
    if (e.viewTransition && /(\/|index\.html)$/.test(location.pathname)) e.viewTransition.types.add('to-main');
  });
  /* clicking a menu that points to the page you are already on does nothing: no transition, no movement */
  addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.getAttribute('href').charAt(0) === '#') return;
    var u = new URL(a.href, location.href);
    if (u.origin === location.origin && u.pathname === location.pathname && !u.hash) e.preventDefault();
  });

(() => {
  const toast = document.getElementById('miToast');
  let timer = 0;
  const say = m => { toast.textContent = m; toast.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => toast.classList.remove('on'), 1800); };
  const copy = async v => {
    try { await navigator.clipboard.writeText(v); return true; }
    catch (e) { /* http 에서는 clipboard API 가 없어 옛 방식으로 복사 */
      const t = document.createElement('textarea'); t.value = v; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      const ok = document.execCommand('copy'); t.remove(); return ok;
    }
  };
  document.querySelector('.mi-all').addEventListener('click', async e => {
    const c = e.target.closest('button[data-hex]');
    if (c) { say((await copy(c.dataset.hex)) ? c.dataset.hex + ' 를 복사했습니다' : '복사하지 못했습니다'); return; }
    const s = e.target.closest('.mi-seg button');
    if (!s) return;
    document.querySelectorAll('.mi-seg button').forEach(b => b.setAttribute('aria-pressed', String(b === s)));
    document.querySelectorAll('.mi-names').forEach(g => { g.hidden = g.dataset.dir !== s.dataset.dir; });
  });
})();

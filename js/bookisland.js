(() => {
  const dlg = document.getElementById('biDlg'), img = dlg.querySelector('img'), cap = dlg.querySelector('p');
  document.querySelectorAll('#biPhotos button').forEach(b => b.addEventListener('click', () => {
    const t = b.querySelector('img');
    img.src = t.src; img.alt = t.alt; cap.textContent = b.nextElementSibling.textContent;
    dlg.showModal();
  }));
  dlg.querySelector('.bi-x').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();

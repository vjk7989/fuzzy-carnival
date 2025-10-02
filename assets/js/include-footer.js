// Inject shared footer
(async () => {
  const mount = document.getElementById('site-footer');
  if (!mount) return;
  try {
    const res = await fetch('/partials/footer.html', { cache: 'no-store' });
    mount.innerHTML = await res.text();

    // set year
    const y = mount.querySelector('#year');
    if (y) y.textContent = new Date().getFullYear();
  } catch (e) { console.error('Footer include failed:', e); }
})();

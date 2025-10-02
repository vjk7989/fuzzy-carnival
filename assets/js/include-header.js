// Inject shared header and mark active nav link
(async () => {
  const mount = document.getElementById('site-header');
  if (!mount) return;
  try {
    const res = await fetch('/partials/header.html', { cache: 'no-store' });
    mount.innerHTML = await res.text();

    // Highlight current page
    const current = location.pathname.replace(/\/index\.html$/, '/');
    const links = mount.querySelectorAll('.nav-link, .dropdown-item');
    let hit = null;
    links.forEach(a => {
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      if (current === href || current.startsWith(href)) {
        if (!hit || href.length > hit.getAttribute('href').length) hit = a;
      }
    });
    if (hit) {
      hit.classList.add('active');
      hit.closest('.dropdown-menu')?.previousElementSibling?.classList.add('active');
    }
  } catch (e) { console.error('Header include failed:', e); }
})();

// Bootstrap validation
(() => {
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', e => {
      if (!form.checkValidity()) { e.preventDefault(); e.stopPropagation(); }
      form.classList.add('was-validated');
    }, false);
  });
})();

// Animated counters on view
const counters = document.querySelectorAll('.counter');
if (counters.length){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const el = entry.target, target = +el.dataset.target;
      const dur = 1200, t0 = performance.now();
      function tick(t){
        const p = Math.min(1,(t - t0)/dur);
        el.textContent = Math.floor(p*target).toLocaleString();
        if(p<1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      io.unobserve(el);
    });
  },{threshold:.4});
  counters.forEach(c=>io.observe(c));
}

// Filter grids
document.querySelectorAll('[data-filter]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const grid = document.querySelector('.filter-grid');
    const cat = btn.dataset.filter;
    btn.parentElement.querySelectorAll('.btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    grid?.querySelectorAll('[data-category]').forEach(card=>{
      card.style.display = (cat==='all' || card.dataset.category.includes(cat)) ? '' : 'none';
    });
  });
});

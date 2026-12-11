(() => {
  const section = document.getElementById('about');
  if (!section || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    section.classList.add('is-revealed');
    observer.disconnect();
  }, { threshold: 0.18 });
  section.classList.add('reveal-ready');
  observer.observe(section);
})();

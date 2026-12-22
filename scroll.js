if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // Fade items in as they scroll into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('hide');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal').forEach(el => {
    el.classList.add('hide');
    observer.observe(el);
  });

  // The sun sets as you scroll down
  const sun = document.querySelector('.sun');
  addEventListener('scroll', () => {
    sun.style.transform = `translateY(${scrollY * 0.4}px)`;
  }, { passive: true });
}

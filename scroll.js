if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // fade
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('hide');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.reveal, label, details').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i % 4 * 120}ms`;
    el.classList.add('hide');
    observer.observe(el);
  });
// sunset
  const sun = document.querySelector('.sun');
  if (sun) addEventListener('scroll', () => {
    sun.style.transform = `translateY(${scrollY * 0.4}px)`;
  }, { passive: true });
}

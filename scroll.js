if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // fade
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.remove('hide');
        setTimeout(() => { e.target.style.transitionDelay = ''; }, 1000); // stops hover lagging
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

// fireflies
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (let i = 0; i < 30; i++) {
    const fly = document.createElement('i');
    fly.className = 'fly';
    fly.style.left = `${Math.random() * 100}%`;
    fly.style.top = `${Math.random() * 100}%`;
    fly.style.animationDelay = `-${Math.random() * 8}s`;
    document.body.append(fly);
  }
}

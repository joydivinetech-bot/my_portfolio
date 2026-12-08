const motionAllowed = window.matchMedia('(prefers-reduced-motion: no-preference)');

if (motionAllowed.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('has-entered');
      observer.unobserve(target);
    }
  }, { rootMargin: '0px 0px -24px 0px' });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    // Keep content already visible on load steady, including after opening a section link.
    if (element.getBoundingClientRect().top >= window.innerHeight) {
      observer.observe(element);
    }
  }
}

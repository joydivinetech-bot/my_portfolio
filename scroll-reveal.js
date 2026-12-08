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

// The animated variants reveal each term in its original position and play once.
const cloud = document.querySelector('#word-cloud');
if (cloud && motionAllowed.matches && 'IntersectionObserver' in window) {
  const wide = cloud.querySelector('source');
  const image = cloud.querySelector('img');
  const originalWide = wide.srcset;
  const originalCompact = image.getAttribute('src');
  const show = () => cloud.classList.remove('is-waiting');
  const restore = () => {
    observer.disconnect();
    image.removeEventListener('error', restore);
    wide.srcset = originalWide;
    image.src = originalCompact;
    show();
  };
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    image.addEventListener('load', () => {
      if (image.currentSrc.endsWith('.webp')) show();
    });
    image.addEventListener('error', restore, { once: true });
    wide.srcset = 'assets/word-cloud-wide.webp';
    image.src = 'assets/word-cloud.webp';
  });
  cloud.classList.add('is-waiting');
  observer.observe(cloud);
  motionAllowed.addEventListener('change', event => {
    if (!event.matches) restore();
  });
}

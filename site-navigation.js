const siteHeader = document.querySelector('.site-header');
const menuToggle = siteHeader.querySelector('.menu-toggle');
const mainNavigation = document.getElementById('main-navigation');
const compactNavigation = window.matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  siteHeader.toggleAttribute('data-menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false');
});

mainNavigation.addEventListener('click', event => {
  if (compactNavigation.matches && event.target.closest('a')) {
    setMenuOpen(false);
  }
});

siteHeader.addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteHeader.hasAttribute('data-menu-open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

compactNavigation.addEventListener('change', () => setMenuOpen(false));
siteHeader.setAttribute('data-menu-ready', '');

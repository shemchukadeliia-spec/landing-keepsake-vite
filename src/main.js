const nav = document.querySelector('#main-nav');
const burger = document.querySelector('[popovertarget="main-nav"]');

if (nav && burger) {
  nav.addEventListener('toggle', (event) => {
    const isOpen = event.newState === 'open';
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (nav.matches(':popover-open')) nav.hidePopover();
    });
  });
}

const pageTransitionKey = 'hs_page_transition';
let pageTransitioning = false;

try {
  if (sessionStorage.getItem(pageTransitionKey) === '1') {
    sessionStorage.removeItem(pageTransitionKey);
    document.documentElement.classList.add('page-transition-entering');
    document.addEventListener('DOMContentLoaded', () => {
      requestAnimationFrame(() => {
        document.documentElement.classList.remove('page-transition-entering');
      });
    }, { once: true });
  }
} catch {
  // Storage may be unavailable in restricted browser contexts.
}

document.addEventListener('click', event => {
  if (pageTransitioning || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const target = event.target;
  const link = target instanceof Element ? target.closest('a[href]') : null;
  if (!link || link.hasAttribute('download') ||
      (link.target && link.target !== '_self') ||
      link.getAttribute('rel') === 'external') return;

  const destination = new URL(link.href, window.location.href);
  if (destination.protocol !== window.location.protocol ||
      destination.host !== window.location.host ||
      destination.pathname === window.location.pathname) return;

  event.preventDefault();
  pageTransitioning = true;
  document.documentElement.classList.add('page-transition-leaving');

  try {
    sessionStorage.setItem(pageTransitionKey, '1');
  } catch {
    // The outgoing-page animation still runs if session storage is unavailable.
  }

  window.setTimeout(() => window.location.assign(destination.href), 220);
});

window.addEventListener('pageshow', () => {
  document.documentElement.classList.remove('page-transition-leaving');
  pageTransitioning = false;
  if (document.documentElement.classList.contains('page-transition-entering')) {
    requestAnimationFrame(() => {
      document.documentElement.classList.remove('page-transition-entering');
    });
  }
});

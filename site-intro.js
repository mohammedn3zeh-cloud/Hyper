const siteIntroRoot = document.documentElement;
let showSiteIntro = !siteIntroRoot.classList.contains('page-transition-entering');

try {
  if (sessionStorage.getItem('hs_site_intro_seen') === '1') {
    showSiteIntro = false;
  } else if (showSiteIntro) {
    sessionStorage.setItem('hs_site_intro_seen', '1');
  }
} catch {
  // Keep the intro available when session storage is disabled.
}

if (showSiteIntro) {
  siteIntroRoot.classList.add('site-intro-active');

  document.addEventListener('DOMContentLoaded', () => {
    const siteIntro = document.getElementById('site-intro');
    const introName = siteIntro.querySelector('.site-intro-name');
    introName.textContent = 'HYPER SOURCE';
    introName.dir = 'ltr';
    requestAnimationFrame(() => siteIntro.classList.add('is-logo-visible'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => siteIntro.classList.add('is-name-visible'), reducedMotion ? 0 : 1000);
    setTimeout(() => {
      siteIntro.classList.add('is-leaving');
      siteIntroRoot.classList.add('site-intro-leaving');
      setTimeout(() => {
        siteIntroRoot.classList.remove('site-intro-active', 'site-intro-leaving');
        siteIntro.classList.remove('is-logo-visible', 'is-name-visible', 'is-leaving');
      }, reducedMotion ? 0 : 520);
    }, reducedMotion ? 750 : 2250);
  }, { once: true });
}

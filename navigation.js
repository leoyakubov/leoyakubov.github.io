const header = document.querySelector('.site-header');
if (header) {
  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  };
  syncHeaderHeight();
  new ResizeObserver(syncHeaderHeight).observe(header);
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const link = event.target.closest('a[href^="#"]');
  const hash = link?.getAttribute('href');
  const section = hash && document.getElementById(hash.slice(1));
  if (!section) return;

  event.preventDefault();
  if (location.hash !== hash) history.pushState(null, '', hash);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
});

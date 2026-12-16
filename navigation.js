const header = document.querySelector('.site-header');

if (header) {
  const syncHeaderHeight = () => {
    document.documentElement.style.setProperty('--header-height', `${header.offsetHeight}px`);
  };

  syncHeaderHeight();
  new ResizeObserver(syncHeaderHeight).observe(header);
}

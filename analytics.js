if (window.location.hostname === 'leoyakubov.github.io') {
  const measurementId = 'G-2WJP89C8K0';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);

  // Only fixed event names. Never send the email address or document URL.
  const destinations = new Map([
    ['github.com/leoyakubov', 'portfolio_github'],
    ['github.com/leoyakubov/weblink-pilot', 'repo_weblink'],
    ['github.com/leoyakubov/2-factor-authentication-demo', 'repo_2fa'],
    ['weblink-pilot.netlify.app', 'demo_weblink'],
    ['two-factor-authentication-demo-frontend.onrender.com', 'demo_2fa'],
    ['www.linkedin.com/in/leonid-yakubov', 'portfolio_linkedin']
  ]);
  function track(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    let action = destinations.get(url.hostname + url.pathname.replace(/\/$/, ''));
    if (url.protocol === 'mailto:') action = 'portfolio_email';
    if (url.hostname === 'docs.google.com' && url.pathname.endsWith('/export') &&
        url.searchParams.get('format') === 'pdf') action = 'cv_pdf';
    if (action) window.gtag('event', action);
  }
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
}

(() => {
  if (window.location.hostname !== 'leoyakubov.github.io') return;
  // Capture attribution before cleaning the visible address, even on excluded browsers.
  const landing = new URL(location.href);
  const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign'];
  const attributed = campaignKeys.every((key) => landing.searchParams.has(key));
  if (attributed) {
    const clean = new URL(landing.href);
    for (const key of campaignKeys) clean.searchParams.delete(key);
    try {
      history.replaceState(history.state, '', clean.pathname + clean.search + clean.hash);
    } catch {}
  }
  const preference = 'portfolio.skip';
  if (location.hash === '#analytics-preferences') {
    const dialog = document.createElement('dialog');
    dialog.innerHTML =
      '<h2>Portfolio analytics</h2><p></p><button type="button"></button> <button type="button">Close</button>';
    document.body.append(dialog);
    const [toggle, close] = dialog.querySelectorAll('button');
    try {
      const skip = localStorage.getItem(preference) === '1';
      dialog.querySelector('p').textContent = skip
        ? 'This browser is excluded.'
        : 'This browser is included.';
      toggle.textContent = skip ? 'Include this browser' : 'Exclude this browser';
      toggle.onclick = () => {
        localStorage.setItem(preference, skip ? '0' : '1');
        sessionStorage.removeItem('portfolio.visit');
        location.replace(location.pathname);
        location.reload();
      };
    } catch {
      toggle.disabled = true;
      dialog.querySelector('p').textContent = 'Browser storage is unavailable.';
    }
    close.onclick = () => {
      dialog.close();
      history.replaceState(null, '', location.pathname);
    };
    dialog.showModal();
    return;
  }
  try {
    if (localStorage.getItem(preference) === '1') return;
  } catch {}
  const measurementId = 'G-2WJP89C8K0';
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, attributed ? { page_location: landing.href } : {});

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
    ['www.linkedin.com/in/leonid-yakubov', 'portfolio_linkedin'],
  ]);
  function track(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href, location.href);
    let action = destinations.get(url.hostname + url.pathname.replace(/\/$/, ''));
    if (url.protocol === 'mailto:') action = 'portfolio_email';
    if (
      url.hostname === 'docs.google.com' &&
      url.pathname.endsWith('/export') &&
      url.searchParams.get('format') === 'pdf'
    )
      action = 'cv_pdf';
    if (action) {
      window.gtag('event', action);
      record(action);
    }
  }
  document.addEventListener('click', track, true);
  document.addEventListener('auxclick', track, true);
  let record = () => {};
  if (!window.crypto?.randomUUID || !window.IntersectionObserver) return;
  const path = location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  const params = landing.searchParams;
  const readTag = (key) => {
    const v = (params.get('utm_' + key) || '').toLowerCase();
    return /^[a-z0-9][a-z0-9_-]{0,63}$/.test(v) ? v : '';
  };
  const ref = () => {
    try {
      const host = new URL(document.referrer).hostname;
      if (host === location.hostname) return 'direct';
      return (
        ['github', 'linkedin', 'google', 'djinni', 'freelancermap'].find((x) =>
          host.split('.').includes(x),
        ) || 'other'
      );
    } catch {
      return 'direct';
    }
  };
  const store = 'portfolio.visit';
  let journey;
  try {
    journey = JSON.parse(sessionStorage.getItem(store));
  } catch {}
  if (!journey || Date.now() - journey.at > 1800000 || readTag('source') || readTag('campaign')) {
    journey = {
      visit: crypto.randomUUID(),
      landing: path,
      source: readTag('source'),
      medium: readTag('medium'),
      campaign: readTag('campaign'),
      ref: ref(),
    };
  }
  const data = {
    ...journey,
    path,
    id: crypto.randomUUID(),
    revision: 0,
    clicks: [],
    sections: {},
    seconds: 0,
    depth: 0,
    automated: navigator.webdriver === true,
  };
  let last = performance.now(),
    interaction = last,
    active = 0,
    focus = document.hasFocus() && !document.hidden,
    previous = '';
  const visible = new Map(),
    times = new Map();
  function sample() {
    const now = performance.now();
    const delta = focus ? Math.max(0, Math.min(now, interaction + 30000) - last) : 0;
    last = now;
    if (!focus) return;
    active += delta;
    data.seconds = Math.floor(active / 1000);
    data.depth = Math.max(
      data.depth,
      Math.min(
        100,
        Math.floor((100 * (scrollY + innerHeight)) / Math.max(1, document.documentElement.scrollHeight)),
      ),
    );
    for (const key of new Set(visible.values())) {
      const ms = (times.get(key) || 0) + delta;
      times.set(key, ms);
      if (ms >= 1000) data.sections[key] = Math.floor(ms / 1000);
    }
  }
  const observer = new IntersectionObserver((entries) => {
    sample();
    for (const e of entries) {
      if (!e.isIntersecting || !e.intersectionRect.height) {
        visible.delete(e.target);
        continue;
      }
      visible.set(e.target, targets.get(e.target));
    }
  });
  const targets = new Map();
  function watch(el, name) {
    if (el && name) {
      targets.set(el, name);
      observer.observe(el);
    }
  }
  watch(document.querySelector('.hero-band'), 'hero');
  document
    .querySelectorAll('main section')
    .forEach((el) =>
      watch(
        el,
        el.id ||
          { Skills: 'skills', Applications: 'projects' }[el.querySelector('h2')?.textContent.trim()],
      ),
    );
  document.querySelectorAll('main a[href^="/projects/"]').forEach((a) => {
    if (/^\/projects\/[^/]+\/$/.test(a.pathname)) watch(a.closest('article') || a, a.pathname);
  });
  function send() {
    sample();
    const state = JSON.stringify([data.seconds, data.depth, data.sections, data.clicks]);
    if (state === previous) return;
    previous = state;
    try {
      if (localStorage.getItem(preference) === '1') return;
      sessionStorage.setItem(store, JSON.stringify({ ...journey, at: Date.now() }));
    } catch {}
    data.revision++;
    fetch('https://leoyakubov-analytics.pages.dev/collect', {
      method: 'POST',
      body: JSON.stringify(data),
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {
      previous = '';
    });
  }
  record = (action) => {
    if (data.clicks.length < 60) data.clicks.push(action);
    send();
  };
  for (const type of ['scroll', 'keydown', 'pointerdown', 'pointermove', 'touchstart'])
    addEventListener(
      type,
      () => {
        sample();
        interaction = last;
      },
      { passive: true },
    );
  function change() {
    sample();
    focus = document.hasFocus() && !document.hidden;
    if (focus) interaction = last;
    else send();
  }
  document.addEventListener('visibilitychange', change);
  addEventListener('focus', change);
  addEventListener('blur', change);
  addEventListener('pagehide', send);
  addEventListener('storage', (e) => {
    if (e.key === preference) location.reload();
  });
  send();
  setInterval(send, 30000);
})();

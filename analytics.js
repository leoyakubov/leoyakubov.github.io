(() => {
  if (window.location.hostname !== 'leoyakubov.github.io') return;
  // Capture attribution before cleaning the visible address, even on excluded browsers.
  const landing = new URL(location.href);
  const testPage =
    landing.searchParams.get('ga_check') === '1' ||
    landing.searchParams.get('utm_source')?.toLowerCase() === 'stats-check';
  const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign'];
  const attributed = campaignKeys.every((key) => landing.searchParams.has(key));
  const privateTag = /job_[a-z0-9_-]+/i;
  const application = campaignKeys.some((k) => landing.searchParams.getAll(k).some((v) => privateTag.test(v)));
  if (attributed || application) {
    const clean = new URL(landing.href);
    for (const key of campaignKeys) clean.searchParams.delete(key);
    try {
      history.replaceState(history.state, '', clean.pathname + clean.search + clean.hash);
    } catch {}
  }
  const preference = 'portfolio.skip';
  const key = 'portfolio.analytics.v1';
  const ttl = 180 * 86400000;
  const measurementId = 'G-2WJP89C8K0';
  const cookieNames = ['_ga', '_ga_2WJP89C8K0'];
  // The dashboard handoff and the manual exclusion use the same non-identifying flag.
  const skipCookie = '__Host-portfolio-skip';
  const testBrowser = navigator.webdriver === true ||
    /webdriver|playwright|puppeteer|selenium/i.test(navigator.userAgent || '');
  const automated = testBrowser ||
    /headless|lighthouse|pagespeed insights|speedcurve|debugbear|cloudwatch.?synthetics|webpagetest|pingdom|gtmetrix|calibreapp|bot\b|crawler|spider|preview|facebookexternalhit/i.test(navigator.userAgent || '');
  const manualExclusion = location.hash === '#exclude-browser';
  const preferencesPage = manualExclusion || location.hash === '#analytics-preferences';
  function cookieExcluded() {
    try {
      return (document.cookie || '').split(/;\s*/).includes(skipCookie + '=1');
    } catch {
      return false;
    }
  }
  function setExclusionCookie(skip) {
    try {
      document.cookie = skipCookie + '=' + (skip ? '1' : '') +
        ';Path=/;Secure;SameSite=Lax;Max-Age=' + (skip ? 31536000 : 0);
    } catch {}
  }
  if (manualExclusion) {
    setExclusionCookie(true);
    try {
      localStorage.setItem(preference, '1');
      localStorage.removeItem(key);
    } catch {}
    history.replaceState(null, '', location.pathname + '#analytics-preferences');
  }
  let started = false;
  let answered = false;
  function read() {
    if (cookieExcluded()) return { excluded: true };
    try {
      if (localStorage.getItem(preference) === '1') return { excluded: true };
      const choice = JSON.parse(localStorage.getItem(key));
      if (
        choice &&
        typeof choice.d1 === 'boolean' &&
        typeof choice.ga === 'boolean' &&
        choice.until > Date.now() &&
        choice.until <= Date.now() + ttl &&
        (!choice.d1 || /^[a-f0-9-]{36}$/.test(choice.id))
      )
        return choice;
    } catch {}
    return null;
  }
  function clearGoogle() {
    window['ga-disable-' + measurementId] = true;
    for (const name of cookieNames) {
      for (const domain of ['', ';Domain=leoyakubov.github.io']) {
        try {
          document.cookie = name + '=;Max-Age=0;Path=/;Secure;SameSite=Lax' + domain;
        } catch {}
      }
    }
  }
  const panel = document.createElement('dialog');
  panel.setAttribute('aria-labelledby', 'pa-title');
  panel.setAttribute('aria-describedby', 'pa-description');
  panel.id = 'pa-choice';
  panel.innerHTML = `<style>
  html:has(#pa-choice[open]),body:has(#pa-choice[open]){overflow:hidden;overscroll-behavior:none}
  #pa-choice::backdrop{background:rgb(10 25 19 / 48%)}
  #pa-choice{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(448px,calc(100% - 32px));background:#fffdf6;color:#163e32;border:1px solid #d8decf;border-radius:20px;box-shadow:0 14px 60px #122d2640;padding:clamp(18px,5vw,28px);font:14px/1.45 system-ui;text-align:left;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere}
  #pa-choice [hidden],#pa-choice[hidden]{display:none}
  #pa-title{display:block;font:600 25px/1.25 Georgia,serif;color:#163e32;outline:none}
  #pa-choice p{color:inherit;font:inherit;margin:10px 0}
  #pa-choice #pa-description{line-height:1.55}
  #pa-choice label{display:flex;align-items:center;gap:9px;margin:14px 0 6px;font-weight:600;cursor:pointer}
  #pa-choice input{width:19px;height:19px;accent-color:#163e32}
  #pa-choice a{color:#164d40;text-decoration:underline}
  #pa-choice .options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:20px}
  #pa-choice button,#pa-choice summary{display:flex;justify-content:center;align-items:center;cursor:pointer;border-radius:12px;min-height:44px;padding:8px 6px;font:600 14px system-ui;background:#163e32;color:white;border:1px solid #163e32}
  #pa-choice button:hover{background:#245b48}
  #pa-choice button.secondary{color:#163e32;background:#f3f6ef;border-color:#859c90}
  #pa-choice button.secondary:hover{background:#e4ede1}
  #pa-choice :focus-visible:not(#pa-title){outline:3px solid #986017;outline-offset:2px}
  #pa-choice details{margin-top:6px;border:0}
  #pa-choice summary{gap:10px;list-style:none;color:inherit;background:none;border:0}
  #pa-choice summary::-webkit-details-marker{display:none}
  #pa-choice summary::after{content:'';width:8px;height:8px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:translateY(-2px) rotate(45deg)}
  #pa-choice details[open] summary::after{transform:translateY(2px) rotate(225deg)}
  #pa-choice details button{width:100%}
  #pa-choice .close{position:absolute;right:12px;top:12px;width:44px;font-size:22px;background:none;color:inherit;border:none}
  #pa-settings{font:inherit;cursor:pointer;background:none;color:inherit;text-decoration:underline;text-underline-offset:3px;border:0;padding:4px}
  @media(max-width:340px){#pa-choice .options{grid-template-columns:1fr}}
  @media print{#pa-choice,#pa-settings,#pa-choice::backdrop{display:none!important}}
  </style>
  <strong id="pa-title" tabindex="-1" autofocus><span aria-hidden="true">🍪</span> Cookies</strong>
  <p id="pa-description">We use cookies to understand how visitors use this site and improve it. You can accept, reject or customize your preferences.</p>
  <p id="pa-state" hidden></p>
  <div class="options">
    <button type="button">Accept</button>
    <button type="button" class="secondary">Reject</button>
  </div>
  <details>
    <summary>Customize</summary>
    <p>If you leave without choosing, I measure page views, broad location, device, browser, referral category, visible time, scrolling and link clicks anonymously. Selecting Reject skips this too. We separately count banner outcomes, including refusals and exits without a choice.</p>
    <p>With permission, browser storage and Google Analytics cookies measure visits, location and clicks. A random ID links repeat visits, including those from job applications. Change your choice anytime.</p>
    <p>Before analytics starts, Cloudflare checks for automated traffic using a public page path without cookies or query parameters. For detected bots I keep daily counts by page, bot label and verification status, hourly totals, and the last time seen for 90 days. These totals contain no IP addresses, browser IDs or full user agents.</p>
    <p>I count the banner result with a separate request containing only the outcome, without cookies or the page address. I use anonymous counts to measure page popularity. My legitimate interest is understanding which pages get read. Cloudflare processes the network request, including your IP address, to deliver it. I keep daily page counts and separate site-wide totals for country, continent, device type, browser family, referral category, visible time, scroll depth and link clicks for up to 24 months including recovery. No full URLs, campaign tags or click targets are saved in these totals. No cookies or browser IDs are used for the count. <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">Cloudflare privacy</a> · <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" target="_blank" rel="noreferrer">International transfer safeguards</a>. You can object by selecting Reject or complain to the <a href="https://www.aepd.es/" target="_blank" rel="noreferrer">Spanish Data Protection Agency</a>.</p>
    <label><input type="checkbox">Portfolio analytics · Cloudflare D1</label>
    <p>Stores a random browser ID for up to 180 days. Records page history, active time, scrolling, click order, button area and timing, device type, operating system family, browser family and major version, window width category, primary language code, broad network category (hosting, AWS, Google or mobile operator when recognizable), campaign tags and approximate city, region and country. I can privately label known browsers. Application codes can link visits to a specific job application. No raw IP address is saved in the activity table.</p>
    <label><input type="checkbox">Google Analytics</label>
    <p>Application campaigns are grouped as job_application without the application code. Google processes device, page, campaign, location and interaction data with its own identifiers. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Google privacy information</a></p>
    <p>By default, I review D1 records manually with no fixed deletion date. A shorter policy may remove click timing and areas, browser IDs, browser, system, language and network details, window categories, cities and regions earlier. Google applies its own retention settings. Your choice lasts 180 days. Withdrawing stops future collection and removes local analytics identifiers. Existing reports and backups are not erased by withdrawal. For access or deletion, contact <a href="mailto:leo.yakubov@gmail.com">Leonid Yakubov</a>.</p>
    <button type="button" class="secondary">Save choices</button>
  </details>
  <button type="button" class="close" aria-label="Close without changes" hidden>×</button>`;
  panel.hidden = true;
  document.body.append(panel);
  const [accept, reject, saveChoices, close] = panel.querySelectorAll('button');
  const [own, google] = panel.querySelectorAll('input');
  const more = panel.querySelector('details');
  const state = panel.querySelector('#pa-state');
  const settings = document.createElement('button');
  settings.id = 'pa-settings';
  settings.type = 'button';
  settings.textContent = 'Analytics settings';
  (document.querySelector('.footer-links') || document.querySelector('footer') || document.body).append(
    settings,
  );
  function show(expanded) {
    const current = read();
    panel.hidden = false;
    more.open = expanded;
    close.hidden = !current;
    own.checked = !!current?.d1;
    google.checked = !!current?.ga;
    state.hidden = !expanded;
    state.textContent = current?.excluded
      ? 'This browser is excluded.'
      : current?.d1 || current?.ga
        ? 'Analytics enabled for your selection.'
        : 'Detailed analytics is off.';
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    if (expanded) panel.querySelector('summary').focus({ preventScroll: true });
  }
  function dismiss() {
    panel.close();
    panel.hidden = true;
  }
  settings.onclick = () => show(true);
  close.onclick = () => {
    if (!close.hidden) dismiss();
  };
  panel.oncancel = (event) => {
    event.preventDefault();
    if (!close.hidden) dismiss();
  };
  addEventListener('hashchange', () => {
    if (location.hash === '#exclude-browser') {
      setExclusionCookie(true);
      clearGoogle();
      return location.reload();
    }
    if (location.hash === '#analytics-preferences') show(true);
  });
  function save(d1, ga) {
    recordOutcome(d1 && ga ? 'accept' : d1 ? 'd1only' : ga ? 'gaonly' : 'reject');
    answered = true;
    const old = read();
    let choice;
    try {
      choice = { d1, ga, technology: d1 ? 3 : 0, until: Date.now() + ttl, id: d1 ? old?.id || crypto.randomUUID() : null };
      if (old?.until && ((old.d1 && d1) || (old.ga && ga))) choice.until = old.until;
      localStorage.setItem(key, JSON.stringify(choice));
      localStorage.removeItem(preference);
      setExclusionCookie(false);
      if (!read()?.until) throw Error();
    } catch {
      state.hidden = false;
      state.textContent = 'Browser storage is unavailable. Analytics stays off.';
      if (!d1 && !ga) dismiss();
      return;
    }
    dismiss();
    if (!ga) clearGoogle();
    if (!d1 || !old?.d1) {
      try {
        sessionStorage.removeItem('portfolio.visit');
      } catch {}
    }
    if (preferencesPage) {
      history.replaceState(null, '', location.pathname);
      return;
    }
    if (started) {
      if (old?.ga !== ga || old?.d1 !== d1 || (d1 && old?.technology !== 3)) location.reload();
      return;
    }
    start(choice);
  }
  accept.onclick = () => save(true, true);
  reject.onclick = () => save(false, false);
  saveChoices.onclick = () => save(own.checked, google.checked);
  function reset() {
    if (!read()?.ga) clearGoogle();
    try {
      sessionStorage.removeItem('portfolio.visit');
    } catch {}
    location.reload();
  }
  addEventListener('storage', (event) => {
    if (!event.key || [key, preference].includes(event.key)) reset();
  });
  const initial = read();
  // Backfill exclusions saved before the cookie fallback was added.
  if (initial?.excluded && !cookieExcluded()) setExclusionCookie(true);
  if (manualExclusion || !initial?.ga) clearGoogle();
  else window['ga-disable-' + measurementId] = true;
  if (!initial?.d1) {
    try {
      sessionStorage.removeItem('portfolio.visit');
      if (!initial || initial.excluded) localStorage.removeItem(key);
    } catch {}
  }
  const publicPages = [
    '/',
    '/cv/',
    '/projects/',
    '/projects/lafore/',
    '/projects/weblink-pilot/',
    '/projects/two-factor-auth/',
    '/projects/event-ticketing/',
  ];
  const path = landing.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  // One decision per document. Never trust an error page, redirect or cached response.
  const eligible = !testBrowser && !preferencesPage && !initial?.excluded &&
    !navigator.globalPrivacyControl && navigator.doNotTrack !== '1' && publicPages.includes(path);
  let decision;
  async function checkTraffic() {
    try {
      if (!eligible || read()?.excluded || localStorage.getItem(preference) === '1') return false;
      const response = await fetch('https://leoyakubov-analytics.pages.dev/traffic-check', {
        method: 'POST',
        body: testPage ? 'check' : path,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        cache: 'no-store',
        redirect: 'error',
        keepalive: true,
        signal: AbortSignal.timeout(3500),
      });
      return response.status === 200 && await response.text() === 'allow' && !automated;
    } catch {
      return false;
    }
  }
  const allowed = () => decision ??= checkTraffic();
  let recordOutcome = () => {};
  // Wait until exit so an explicit refusal or a detailed view wins, even after a long read.
  // No full URL, campaign tags or link destinations in the exit payload.
  if (eligible && !testPage && !initial) {
    // Start early so the exit counters can use the same decision as consented tracking.
    void allowed();
    let sent = false;
    let visibleSince = document.hidden ? null : Date.now(),
      elapsed = 0,
      depth = 0,
      clicks = 0;
    let shown = !document.hidden;
    let counted = false;
    recordOutcome = async (outcome) => {
      if (!shown || counted) return;
      counted = true;
      try {
        if (read() || localStorage.getItem(preference)==='1' || localStorage.getItem(key)) return;
        if (!await allowed() || read()?.excluded) return;
        fetch('https://leoyakubov-analytics.pages.dev/banner', {
          method:'POST', body:outcome, credentials:'omit', referrerPolicy:'no-referrer',
          keepalive:true, redirect:'error'
        }).catch(()=>{});
      } catch {}
    };
    const pending = () => !sent && !answered && !started;
    function visibility() {
      if (!pending()) return;
      if (!document.hidden && !panel.hidden) shown = true;
      const now = Date.now();
      if (visibleSince !== null) elapsed += Math.max(0, now - visibleSince);
      visibleSince = document.hidden ? null : now;
    }
    function scrollDepth() {
      if (!pending()) return;
      const root = document.scrollingElement;
      if (!root) return;
      const max = root.scrollHeight - root.clientHeight;
      if (max > 0) depth = Math.max(depth, Math.min(4, Math.floor((4 * root.scrollTop) / max)));
    }
    function linkClick(event) {
      if (!pending() || event.isTrusted === false || (event.type === 'auxclick' && event.button !== 1))
        return;
      if (event.target.closest?.('#pa-choice')) return;
      if (event.target.closest?.('a[href]')) clicks = Math.min(10, clicks + 1);
    }
    function referral() {
      try {
        const host = new URL(document.referrer).hostname;
        const matches = (site) => host === site || host.endsWith('.' + site);
        if (host === landing.hostname) return 1;
        if (matches('linkedin.com') || matches('lnkd.in')) return 2;
        if (matches('github.com')) return 3;
        if (
          /(^|\.)google\.([a-z]{2,3}|co\.[a-z]{2})$/.test(host) ||
          matches('bing.com') ||
          matches('duckduckgo.com')
        )
          return 4;
        if (matches('djinni.co')) return 5;
        if (matches('freelancermap.com') || matches('freelancermap.de')) return 6;
        return 7;
      } catch {
        return 0;
      }
    }
    document.addEventListener('visibilitychange', visibility);
    addEventListener('scroll', scrollDepth, { passive: true });
    document.addEventListener('click', linkClick, true);
    document.addEventListener('auxclick', linkClick, true);
    addEventListener('pagehide', async () => {
      if (sent || answered || started || read()) return;
      try {
        if (localStorage.getItem(preference) === '1' || localStorage.getItem(key)) return;
      } catch {
        return;
      }
      recordOutcome('ignore');
      visibility();
      scrollDepth();
      sent = true;
      const seconds = Math.min(1800, 5 * Math.round(elapsed / 5000));
      if (!await allowed() || read() || answered || started) return;
      fetch('https://leoyakubov-analytics.pages.dev/anonymous', {
        method: 'POST',
        body: ['v2', path, referral(), seconds, depth, clicks].join('|'),
        keepalive: true,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
      }).catch(() => {});
    });
  }
  if (preferencesPage || !initial) show(preferencesPage);
  else start(initial);
  async function start(choice) {
    if (started || (!choice.d1 && (!choice.ga || testPage))) return;
    if (!await allowed() || started) return;
    const consentActive = () => {
      const v = read();
      return v && v.d1 === choice.d1 && v.ga === choice.ga && v.id === choice.id;
    };
    if (!consentActive()) return;
    started = true;
    const expire = () => {
      if (!consentActive()) return reset();
      setTimeout(expire, Math.min(86400000, Math.max(1, read().until - Date.now())));
    };
    expire();
    addEventListener('pageshow', () => {
      if (!consentActive()) reset();
    });
    // Google can also inspect the document address. If cleanup failed, keep GA off for this page.
    const gaEnabled = choice.ga && !testPage && !privateTag.test(new URL(location.href).searchParams.toString()) && !privateTag.test(location.hash);
    if (gaEnabled) {
      window['ga-disable-' + measurementId] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      const page = new URL(landing.pathname, landing.origin);
      if (application) {
        page.searchParams.set('utm_source','application');
        page.searchParams.set('utm_medium','referral');
        page.searchParams.set('utm_campaign','job_application');
      } else if (attributed)
        for (const k of campaignKeys) page.searchParams.set(k, landing.searchParams.get(k));
      window.gtag('config', measurementId, {
        page_location: page.href,
        ...(privateTag.test(document.referrer || '') ? { page_referrer: landing.origin + '/' } : {}),
        cookie_expires: Math.floor((choice.until - Date.now()) / 1000),
        cookie_update: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      const tag = document.createElement('script');
      tag.async = true;
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
      document.head.append(tag);
    }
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
      if (event.isTrusted === false) return;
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
        if (!consentActive()) return;
        if (gaEnabled) window.gtag('event', action);
        record(action, link);
      }
    }
    document.addEventListener('click', track, true);
    document.addEventListener('auxclick', track, true);
    let record = () => {};
    if (!choice.d1 || !window.crypto?.randomUUID || !window.IntersectionObserver) return;
    const params = landing.searchParams;
    const readTag = (key) => {
      const v = (params.get('utm_' + key) || '').toLowerCase();
      return /^[a-z0-9][a-z0-9_-]{0,63}$/.test(v) ? v : '';
    };
    const ref = () => {
      try {
        const host = new URL(document.referrer).hostname;
        if (host === location.hostname) return 'internal';
        if (host === 'lnkd.in' || host.endsWith('.lnkd.in')) return 'linkedin';
        if (/(^|\.)(bing|duckduckgo)\.com$/.test(host)) return 'search';
        if (/(^|\.)google\.([a-z]{2,3}|co\.[a-z]{2})$/.test(host)) return 'google';
        const match = ['github.com', 'linkedin.com', 'djinni.co', 'freelancermap.com', 'freelancermap.de']
          .find((domain) => host === domain || host.endsWith('.' + domain));
        return match?.split('.')[0] || 'other';
      } catch {
        return 'direct';
      }
    };
    const store = 'portfolio.visit';
    let journey;
    try {
      journey = JSON.parse(sessionStorage.getItem(store));
    } catch {}
    if (!journey || Date.now() - journey.at > 1800000 || readTag('source') || readTag('medium') || readTag('campaign')) {
      journey = {
        visit: crypto.randomUUID(),
        landing: path,
        source: readTag('source'),
        medium: readTag('medium'),
        campaign: readTag('campaign'),
        ref: ref(),
      };
    }
    if (testPage)
      journey = {
        visit: crypto.randomUUID(),
        landing: path,
        source: 'stats-check',
        medium: 'test',
        campaign: 'control',
        ref: 'direct',
      };
    const timed = choice.technology === 3;
    if (timed && !Number.isSafeInteger(journey.entered))
      journey.entered = Math.round(Date.now() - performance.now());
    const data = {
      ...journey,
      ...(timed ? { clickMeta: [] } : {}),
      consent: 1,
      ...([1, 2, 3].includes(choice.technology) ? {
        technology: choice.technology,
        viewport: !window.innerWidth ? 'Unknown' : window.innerWidth <= 600 ? 'compact' : window.innerWidth <= 960 ? 'medium' : 'wide',
      } : {}),
      visitor: testPage ? crypto.randomUUID() : choice.id,
      path,
      id: crypto.randomUUID(),
      revision: 0,
      clicks: [],
      sections: {},
      seconds: 0,
      depth: 0,
      automated,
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
          Math.floor(
            (100 * (scrollY + innerHeight)) / Math.max(1, document.documentElement.scrollHeight),
          ),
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
            { Skills: 'skills', Applications: 'projects', 'Project Overview': 'project-overview',
              'The Challenge': 'challenge', 'The Solution': 'solution', 'Technical Implementation': 'architecture',
              'Results & Trade-offs': 'results', 'Current Status': 'status', Topics: 'topics' }[el.querySelector('h2')?.textContent.trim()],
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
      if (!consentActive()) return;
      try {
        if (!testPage) sessionStorage.setItem(store, JSON.stringify({ ...journey, at: Date.now() }));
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
    record = (action, link) => {
      if (data.clicks.length >= 60) return;
      data.clicks.push(action);
      if (timed) {
        const area = ['header,nav', '.hero-band', '#projects,article.project', '#contact', 'footer', 'main']
          .findIndex(selector => link.closest?.(selector));
        const at = Date.now();
        data.clickMeta.push([at, area + 1, Math.max(0, at - journey.entered)]);
      }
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
    send();
    setInterval(send, 30000);
  }
})();

// No analytics on this intermediate page. Only the destination records a visit.
(async () => {
  const token = location.hash.slice(1);
  const go = (path, source, medium, campaign) => {
    const params = new URLSearchParams({
      utm_source: source,
      utm_medium: medium,
      utm_campaign: campaign,
    });
    location.replace(path + '?' + params);
  };
  try {
    if (/^j[A-Za-z0-9_-]{14}$/.test(token)) {
      const bytes = atob(token.slice(1).replaceAll('-', '+').replaceAll('_', '/') + '==');
      const id = Array.from(bytes, (c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
      return go('/', 'application', 'referral', 'job_' + id);
    }
    if (/^u[a-f0-9]{16}$/.test(token)) {
      const res = await fetch('https://leoyakubov-analytics.pages.dev/resolve/' + token.slice(1), {
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
        redirect: 'error',
        signal: AbortSignal.timeout(4500),
      });
      if (res.ok) {
        const [path, ...tags] = await res.json();
        if (
          /^\/(?:[a-z0-9-]+\/)*$/.test(path) &&
          tags.length === 3 &&
          tags.every((t) => /^[a-z0-9_-]{1,64}$/.test(t))
        )
          return go(path, ...tags);
      }
    }
  } catch {}
  location.replace('/');
})();

/* FEA Tips: Basic Consent Mode. No Google script before explicit consent.
   Keep this file as the sole GA4 integration; ZIP events use Enhanced Measurement. */
(() => {
  'use strict';
  if (window.__feaConsent || window.top !== window.self) return;
  window.__feaConsent = true;
  const ID = 'G-TVSV1QZ5ZZ', KEY = 'fea.analytics.consent.v1', OFF = 'fea.analytics.exclude.v1';
  const AGE = 180 * 86400000;
  const root = new URL('.', document.currentScript.src);
  let started = false, memory = null, storageOK = true;
  const read = key => { try { return localStorage.getItem(key); } catch (_) { storageOK = false; return null; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch (_) { storageOK = false; } };
  const excluded = () => read(OFF) === '1';
  if (new URLSearchParams(location.search).get('analytics') === 'off') write(OFF, '1');
  const environmentOK = location.protocol === 'https:' && !location.port &&
    ['fea-tips.com', 'www.fea-tips.com'].includes(location.hostname) &&
    !navigator.webdriver && window.FEA_ANALYTICS_DISABLED !== true;
  const choice = () => {
    try {
      const c = JSON.parse(read(KEY)) || memory;
      return c && c.version === 1 && ['accepted', 'rejected'].includes(c.choice) &&
        Number.isFinite(c.time) && c.time <= Date.now() && Date.now() - c.time < AGE ? c.choice : null;
    } catch (_) { return null; }
  };
  window['ga-disable-' + ID] = true;
  function eraseCookies() {
    const domains = ['', location.hostname, '.' + location.hostname, 'fea-tips.com', '.fea-tips.com'];
    const parts = location.pathname.split('/');
    const paths = new Set(['/']);
    for (let i = 1; i < parts.length; i++) {
      const p = parts.slice(0, i).join('/') || '/'; paths.add(p); paths.add(p + '/');
    }
    document.cookie.split(';').forEach(pair => {
      const name = pair.split('=')[0].trim();
      if (name !== '_ga' && !name.startsWith('_ga_')) return;
      domains.forEach(domain => paths.forEach(path => {
        document.cookie = name + '=; Max-Age=0; Path=' + path + (domain ? '; Domain=' + domain : '') + '; SameSite=Lax';
      }));
    });
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    eraseCookies();
    // Reload removes the already loaded library and its listeners. No denied-consent pings.
    if (started) location.reload();
  }
  function start() {
    if (started || !environmentOK || excluded() || choice() !== 'accepted') return;
    started = true;
    window['ga-disable-' + ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    const denied = {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
    gtag('consent', 'default', denied);
    gtag('consent', 'update', {...denied, analytics_storage:'granted'});
    gtag('set', 'ads_data_redaction', true);
    gtag('set', 'url_passthrough', false);
    gtag('js', new Date());
    gtag('config', ID, {
      allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_expires:AGE / 1000, cookie_update:false, cookie_flags:'SameSite=Lax;Secure'
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    script.onerror = () => { status.textContent = 'Google Analytics could not be loaded. All site content remains available.'; };
    document.head.appendChild(script);
  }
  const style = document.createElement('style');
  style.textContent = `
  #fea-privacy-panel,#fea-privacy-open{box-sizing:border-box;font:15px/1.5 Arial,sans-serif;color:#13384b}
  #fea-privacy-panel{position:fixed;z-index:10000;bottom:62px;right:16px;width:460px;max-width:calc(100vw - 32px);max-height:calc(100dvh - 90px);overflow:auto;background:#faf9f5;border:1px solid #8e9ba1;border-radius:6px;box-shadow:0 3px 18px #0002;padding:20px}
  #fea-privacy-panel[hidden]{display:none!important}
  #fea-privacy-panel h2{font:bold 20px/1.3 Arial,sans-serif;margin:0 0 10px;color:#13384b}
  #fea-privacy-panel p{font:15px/1.5 Arial,sans-serif;margin:10px 0}
  #fea-privacy-panel a{font:inherit;color:#20618a;text-decoration:underline}
  #fea-privacy-panel .fea-choices{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
  #fea-privacy-panel button,#fea-privacy-open{border:1px solid #637984;background:#faf9f5;border-radius:4px;padding:8px 12px;cursor:pointer;font:15px/1.4 Arial,sans-serif;color:#13384b}
  #fea-privacy-panel .fea-choices button{flex:1;min-width:120px;font-weight:bold}
  #fea-privacy-panel button:focus-visible,#fea-privacy-open:focus-visible{outline:3px solid #20618a;outline-offset:3px}
  #fea-privacy-open{position:fixed;z-index:9999;right:16px;bottom:12px;font-size:13px}
  #fea-privacy-panel small{display:block;font:13px/1.4 Arial,sans-serif}
  @media print{#fea-privacy-panel,#fea-privacy-open{display:none!important}}`;
  document.head.appendChild(style);
  const panel = document.createElement('section');
  panel.id = 'fea-privacy-panel'; panel.setAttribute('aria-label', 'Analytics preferences');
  panel.innerHTML = `<h2>Optional analytics</h2><p>May FEA Tips use Google Analytics to understand visits, page engagement and download-link clicks? It is loaded only with your permission. Advertising features are disabled.</p><p>You can refuse or withdraw at any time. All content remains available. Existing cookieless Cloudflare Web Analytics is separate from this choice.</p><p><a href="${new URL('privacy/', root).pathname}">Privacy notice</a></p><div class="fea-choices"><button type="button" data-action="accept">Accept analytics</button><button type="button" data-action="reject">Reject analytics</button></div><div class="fea-choices"><button type="button" data-action="withdraw">Withdraw consent</button></div><p role="status" aria-live="polite" id="fea-privacy-status"></p><button type="button" data-action="exclude">Exclude this browser</button> <button type="button" data-action="close">Close</button><small>Your choice is stored for 180 days. Browser exclusion remains until you remove it or clear site storage.</small>`;
  const opener = document.createElement('button');
  opener.id = 'fea-privacy-open'; opener.type = 'button'; opener.textContent = 'Privacy & analytics';
  opener.setAttribute('aria-controls', panel.id);
  document.body.append(panel, opener);
  const status = panel.querySelector('#fea-privacy-status');
  function refresh() {
    status.textContent = !environmentOK ? 'Analytics is disabled in this local/test environment.' : excluded() ?
      'This browser is excluded from Google Analytics.' : choice() === 'accepted' ?
      'Your analytics consent is active.' : 'Google Analytics is off.';
    if (!storageOK) status.textContent += ' Your browser cannot save this preference between pages.';
    panel.querySelector('[data-action="exclude"]').textContent = excluded() ? 'Remove browser exclusion' : 'Exclude this browser';
    panel.querySelector('[data-action="withdraw"]').hidden = choice() !== 'accepted';
    opener.setAttribute('aria-expanded', String(!panel.hidden));
  }
  function close() { panel.hidden = true; refresh(); opener.focus({preventScroll:true}); }
  opener.addEventListener('click', () => { panel.hidden = false; refresh(); panel.querySelector('button').focus(); });
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  panel.addEventListener('click', e => {
    const action = e.target.dataset.action;
    if (!action) return;
    if (action === 'close') { close(); return; }
    if (action === 'exclude') {
      const was = excluded(); write(OFF, was ? '0' : '1');
      // Removing an exclusion never grants consent automatically.
      memory = {version:1, choice:'rejected', time:Date.now()}; write(KEY, JSON.stringify(memory));
      stop(); refresh(); return;
    }
    memory = {version:1, choice:action === 'accept' ? 'accepted' : 'rejected', time:Date.now()};
    write(KEY, JSON.stringify(memory));
    if (action === 'accept') start(); else stop();
    close();
  });
  function recheck() {
    if (excluded() || choice() !== 'accepted') {
      stop(); if (!choice()) panel.hidden = false;
    }
    refresh();
  }
  window.addEventListener('storage', e => { if (!e.key || e.key === KEY || e.key === OFF) recheck(); });
  window.addEventListener('pageshow', recheck);
  window.addEventListener('focus', recheck);
  setInterval(recheck, 60000);
  panel.hidden = !!choice() || excluded();
  refresh();
  if (choice() === 'accepted') start(); else eraseCookies();
})();

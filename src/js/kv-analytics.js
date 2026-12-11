/*
 * Kavaru analytics + cookie consent, shared by kavaru.co and shop.kavaru.co.
 * kavaru.co loads this file directly. The shop runs an INLINE COPY in Zoho Header Code
 * (zoho/kv-analytics-inline.html), so a push here can never change shop code on its own.
 * After any change: run scripts/build-zoho-analytics.sh and paste the result into Zoho.
 *
 * - Google Analytics 4 (G-5XF7QHN7NQ) with Consent Mode v2: storage is denied until the visitor accepts.
 * - Meta Pixel: loads only after consent, once META_PIXEL_ID is set.
 * - The choice is saved in a cookie on .kavaru.co, so it carries across both sites.
 */
(function () {
  'use strict';

  const GA_ID = 'G-5XF7QHN7NQ';
  const META_PIXEL_ID = '1710790467342989'; // Meta dataset "Kavaru website and shop"
  const PRIVACY_URL = 'https://shop.kavaru.co/page/privacy-policy';
  const COOKIE = 'kv_consent';

  if (window.__kvAnalytics) return;
  window.__kvAnalytics = true;

  function getChoice() {
    const m = document.cookie.match(new RegExp('(?:^|; )' + COOKIE + '=([^;]*)'));
    return m ? m[1] : '';
  }

  function setChoice(v) {
    const host = location.hostname;
    const domain = /(^|\.)kavaru\.co$/.test(host) ? '; domain=.kavaru.co' : '';
    document.cookie =
      COOKIE + '=' + v + '; max-age=' + 60 * 60 * 24 * 180 + '; path=/; SameSite=Lax' + domain;
  }

  // Google tag with Consent Mode v2 defaults.
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;
  const choice = getChoice();
  const granted = choice === 'granted';
  gtag('consent', 'default', {
    ad_storage: granted ? 'granted' : 'denied',
    ad_user_data: granted ? 'granted' : 'denied',
    ad_personalization: granted ? 'granted' : 'denied',
    analytics_storage: granted ? 'granted' : 'denied',
  });
  gtag('js', new Date());
  gtag('config', GA_ID, { cookie_domain: 'auto' });
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  function loadPixel() {
    if (!META_PIXEL_ID || window.fbq) return;
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function grant() {
    setChoice('granted');
    gtag('consent', 'update', {
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
      analytics_storage: 'granted',
    });
    loadPixel();
  }

  if (granted) loadPixel();
  if (choice) return;

  function showBanner() {
    const css =
      '#kv-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;max-width:560px;' +
      'margin:0 auto;background:#384026;color:#fef9e3;border-radius:12px;padding:16px 18px;' +
      'box-shadow:0 10px 30px rgba(0,0,0,.25);font:14px/1.5 Inter,system-ui,sans-serif;display:flex;' +
      'flex-wrap:wrap;align-items:center;gap:12px}' +
      '#kv-consent p{margin:0;flex:1 1 260px}' +
      '#kv-consent a{color:#fef9e3;text-decoration:underline}' +
      '#kv-consent .kv-btns{display:flex;gap:8px}' +
      '#kv-consent button{font:inherit;font-weight:600;border-radius:999px;padding:8px 18px;cursor:pointer;' +
      'border:1px solid #fef9e3}' +
      '#kv-consent .kv-yes{background:#dc8c4d;border-color:#dc8c4d;color:#0e0e0e}' +
      '#kv-consent .kv-no{background:transparent;color:#fef9e3}';
    const st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    const box = document.createElement('div');
    box.id = 'kv-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie notice');
    box.innerHTML =
      '<p>We use cookies to see what works and to improve your visit. ' +
      '<a href="' +
      PRIVACY_URL +
      '">Privacy policy</a></p>' +
      '<div class="kv-btns"><button type="button" class="kv-no">Decline</button>' +
      '<button type="button" class="kv-yes">Accept</button></div>';
    box.querySelector('.kv-yes').addEventListener('click', function () {
      grant();
      box.remove();
    });
    box.querySelector('.kv-no').addEventListener('click', function () {
      setChoice('denied');
      box.remove();
    });
    document.body.appendChild(box);
  }

  if (document.body) showBanner();
  else document.addEventListener('DOMContentLoaded', showBanner);
})();

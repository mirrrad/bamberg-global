/*
 * Kavaru analytics + cookie consent, shared by kavaru.co and shop.kavaru.co.
 * kavaru.co loads this file directly. The shop runs an INLINE COPY in Zoho Header Code
 * (zoho/kv-analytics-inline.html), so a push here can never change shop code on its own.
 * After any change: run scripts/build-zoho-analytics.sh and paste the result into Zoho.
 *
 * - Google Analytics 4 (G-5XF7QHN7NQ) with Consent Mode v2: storage is denied until the visitor accepts.
 * - Meta Pixel: loads only after consent, once META_PIXEL_ID is set.
 * - Shop ecommerce events: Zoho's storefront pushes GTM-style objects ({event: 'purchase', ecommerce})
 *   into dataLayer. gtag.js ignores those, so forwardZohoEvent() re-sends them as GA4 events.
 *   Zoho's own Meta Purchase call can throw (it uses an undeclared variable), so we send Purchase too.
 *   When Zoho's call does work, dedupePurchase() drops the second copy (seen on a real order, 24 Dec 2026).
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

  // Zoho Commerce ecommerce events (see header comment). Only these names are forwarded.
  const ZOHO_EVENTS = [
    'view_item',
    'view_item_list',
    'select_item',
    'view_search_results',
    'add_to_cart',
    'remove_from_cart',
    'view_cart',
    'begin_checkout',
    'add_shipping_info',
    'add_payment_info',
    'purchase',
  ];

  function sendMetaPurchase(p) {
    if (typeof window.fbq !== 'function' || !p.transaction_id) return;
    const items = Array.isArray(p.items) ? p.items : [];
    window.fbq(
      'track',
      'Purchase',
      {
        value: Number(p.value) || 0,
        currency: p.currency || 'INR',
        content_type: 'product',
        content_ids: items.map(function (i) {
          return i.item_id;
        }),
        num_items: items.length,
        order_id: p.transaction_id,
      },
      { eventID: 'kv-purchase-' + p.transaction_id }
    );
  }

  function forwardZohoEvent(o) {
    if (!o || typeof o !== 'object' || typeof o.length === 'number') return; // gtag() pushes arguments
    if (ZOHO_EVENTS.indexOf(o.event) < 0 || o.__kvSent) return;
    o.__kvSent = true;
    const params = Object.assign({}, o.ecommerce || {});
    if (o.event === 'purchase') {
      // The payment status page can be reloaded: send each order once per browser.
      const key = 'kv_purchase_' + params.transaction_id;
      try {
        if (localStorage.getItem(key)) return;
        localStorage.setItem(key, '1');
      } catch (e) {
        /* storage blocked: GA4 still de-duplicates on transaction_id */
      }
      params.value = Number(params.value) || 0;
      sendMetaPurchase(params);
    }
    params.send_to = GA_ID;
    gtag('event', o.event, params);
  }

  function hookDataLayer() {
    const dl = window.dataLayer;
    if (dl.push.__kv) return;
    const prev = dl.push;
    const hooked = function () {
      const r = prev.apply(dl, arguments);
      for (let i = 0; i < arguments.length; i++) forwardZohoEvent(arguments[i]);
      return r;
    };
    hooked.__kv = true;
    dl.push = hooked;
  }
  window.dataLayer.forEach(forwardZohoEvent);
  hookDataLayer();

  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  s.onload = hookDataLayer; // gtag.js swaps dataLayer.push for its own; hook it again
  document.head.appendChild(s);

  // Let each order's Purchase through once, whether we or Zoho send it. One page load is one order,
  // and localStorage covers reloads of the payment status page. A Proxy (not a wrapper function)
  // keeps fbq's own properties, which fbevents.js reads and writes.
  function dedupePurchase(fbq) {
    let sent = false;
    return new Proxy(fbq, {
      apply: function (target, self, args) {
        if (args[1] === 'Purchase') {
          if (sent) return undefined;
          sent = true;
          const key = 'kv_meta_purchase_' + ((args[2] && args[2].order_id) || '');
          try {
            if (localStorage.getItem(key)) return undefined;
            if (args[2] && args[2].order_id) localStorage.setItem(key, '1');
          } catch (e) {
            /* storage blocked: still once per page load */
          }
        }
        return Reflect.apply(target, self, args);
      },
    });
  }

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
    window.fbq = window._fbq = dedupePurchase(window.fbq);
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
      '#kv-consent .kv-no{background:transparent;color:#fef9e3}' +
      '#kv-consent .kv-short{display:none}' +
      // Phones: one slim row along the bottom edge, so it does not hide the product name.
      '@media (max-width:600px){#kv-consent{left:0;right:0;bottom:0;border-radius:0;flex-wrap:nowrap;gap:10px;' +
      'padding:8px 12px calc(8px + env(safe-area-inset-bottom));font-size:13px;line-height:1.35}' +
      '#kv-consent p{flex:1 1 0;min-width:0;font:inherit;letter-spacing:normal}' +
      '#kv-consent .kv-btns{flex:none}' +
      '#kv-consent button{padding:0 14px;min-height:40px}' +
      '#kv-consent .kv-long{display:none}#kv-consent .kv-short{display:inline}}';
    const st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    const box = document.createElement('div');
    box.id = 'kv-consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie notice');
    box.innerHTML =
      '<p><span class="kv-long">We use cookies to see what works and to improve your visit.</span>' +
      '<span class="kv-short">Cookies show us what works.</span> ' +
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

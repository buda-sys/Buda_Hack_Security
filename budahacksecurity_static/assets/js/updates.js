/* ════════════════════════════════════════
   BUDA HACK SECURITY — Updates (banner)

   Single source of truth: data/updates.json
     banner  → top announcement bar (shown on every page)
     entries → changelog list (updates.html) + rss.xml

   Security notes:
   - Everything from the JSON is rendered with textContent, never innerHTML.
   - Links are only accepted if they resolve to http(s) URLs.
════════════════════════════════════════ */
(function () {
  'use strict';

  var DATA_URL = 'data/updates.json';
  var DISMISS_KEY = 'bhs-banner-dismissed';

  var UI = {
    en: { tag: 'New', close: 'Dismiss announcement', region: 'Announcement' },
    es: { tag: 'Nuevo', close: 'Cerrar anuncio', region: 'Anuncio' }
  };

  var dataPromise = null;

  function lang() {
    return (typeof window.bhsGetLang === 'function' && window.bhsGetLang() === 'es') ? 'es' : 'en';
  }

  /* Picks the Spanish variant of a field (field_es) when available. */
  function pick(obj, field) {
    if (lang() === 'es' && obj[field + '_es']) return String(obj[field + '_es']);
    return obj[field] != null ? String(obj[field]) : '';
  }

  function safeHref(value) {
    if (!value) return null;
    try {
      var u = new URL(String(value), location.href);
      return (u.protocol === 'https:' || u.protocol === 'http:') ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function loadUpdates() {
    if (!dataPromise) {
      dataPromise = fetch(DATA_URL, { cache: 'no-cache' }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      });
    }
    return dataPromise;
  }

  function getDismissed() {
    try { return localStorage.getItem(DISMISS_KEY); } catch (e) { return null; }
  }

  function setDismissed(id) {
    try { localStorage.setItem(DISMISS_KEY, id); } catch (e) {}
  }

  /* ── Announcement banner ── */
  function renderBanner(banner) {
    var old = document.getElementById('bhs-banner');
    if (old) old.remove();

    if (!banner || banner.enabled === false || !banner.id || !banner.text) return;
    if (getDismissed() === String(banner.id)) return;

    var t = UI[lang()];
    var bar = el('div', 'bhs-banner');
    bar.id = 'bhs-banner';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', t.region);

    var inner = el('div', 'bhs-banner__inner');
    inner.appendChild(el('span', 'bhs-banner__tag', t.tag));

    var msg = el('p', 'bhs-banner__text', pick(banner, 'text') + ' ');
    var href = safeHref(banner.link);
    if (href) {
      var a = el('a', 'bhs-banner__link', pick(banner, 'link_label') || '→');
      a.href = href;
      if (new URL(href).origin !== location.origin) a.rel = 'noopener noreferrer';
      msg.appendChild(a);
    }
    inner.appendChild(msg);

    var close = el('button', 'bhs-banner__close');
    close.type = 'button';
    close.setAttribute('aria-label', t.close);
    close.innerHTML = '<i class="bi bi-x-lg" aria-hidden="true"></i>';
    close.addEventListener('click', function () {
      setDismissed(String(banner.id));
      bar.remove();
    });
    inner.appendChild(close);

    bar.appendChild(inner);
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function render() {
    loadUpdates().then(function (data) {
      renderBanner(data && data.banner);
    }).catch(function (err) {
      console.error('[updates] ' + err.message);
    });
  }

  function init() {
    render();
    document.addEventListener('bhs:langchange', render);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

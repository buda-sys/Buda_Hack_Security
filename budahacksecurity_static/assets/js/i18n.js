/* ════════════════════════════════════════
   BUDA HACK SECURITY — i18n (EN default / ES translation)

   Usage per page:
   1. Tag translatable elements with data-i18n="key" (swaps textContent).
      For attributes, use data-i18n-placeholder / data-i18n-title /
      data-i18n-alt / data-i18n-aria-label="key" (swaps that attribute).
   2. Define a page dictionary BEFORE this script is loaded:
        <script>window.I18N_ES = { "key": "Texto en español", ... };</script>
      Only Spanish strings are needed — English is read from the DOM itself.
   3. Include this file: <script src="assets/js/i18n.js"></script>
   4. Other scripts on the page that render text dynamically (from JSON,
      JS maps, etc.) can listen for the "bhs:langchange" event on
      document (event.detail.lang is "en" or "es") and re-render.
════════════════════════════════════════ */
(function () {
  'use strict';

  var STORAGE_KEY = 'bhs-lang';
  var ATTRS = ['placeholder', 'title', 'alt', 'aria-label', 'content'];

  function getSavedLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function saveLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  /* Strings shared by every page (nav, newsletter). Page dictionaries win on conflict. */
  var SHARED_ES = {
    'nav.updates': 'Novedades',
    'nav.soon': 'Pronto',
    'nav.soonTitle': 'Sección en construcción',
    'nl.eyebrow': 'Newsletter',
    'nl.title': 'Mantente al día',
    'nl.text': 'Nuevos labs, write-ups y documentos Red Team, directo a tu correo.',
    'nl.emailLabel': 'Email',
    'nl.nameLabel': 'Nombre',
    'nl.optional': '(opcional)',
    'nl.submit': 'Suscribirme',
    'nl.consent': 'Recibirás novedades ocasionales. Puedes darte de baja cuando quieras.',
    'nl.rssPrefix': '¿Prefieres RSS?',
    'nl.rssLink': 'Suscríbete al feed'
  };

  function dict() { return Object.assign({}, SHARED_ES, window.I18N_ES || {}); }

  function applyLang(lang) {
    var isEs = lang === 'es';
    var d = dict();

    document.documentElement.setAttribute('lang', lang);

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute('data-i18n');
      if (el.dataset.i18nOrig === undefined) el.dataset.i18nOrig = el.textContent;
      el.textContent = (isEs && d[key]) ? d[key] : el.dataset.i18nOrig;
    }

    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (var h = 0; h < htmlNodes.length; h++) {
      var hel = htmlNodes[h];
      var hkey = hel.getAttribute('data-i18n-html');
      if (hel.dataset.i18nOrigHtml === undefined) hel.dataset.i18nOrigHtml = hel.innerHTML;
      hel.innerHTML = (isEs && d[hkey]) ? d[hkey] : hel.dataset.i18nOrigHtml;
    }

    ATTRS.forEach(function (attr) {
      var sel = '[data-i18n-' + attr + ']';
      var els = document.querySelectorAll(sel);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        var key = el.getAttribute('data-i18n-' + attr);
        var cacheAttr = 'i18nOrig' + attr.replace(/-([a-z])/g, function (m, c) { return c.toUpperCase(); });
        if (el.dataset[cacheAttr] === undefined) el.dataset[cacheAttr] = el.getAttribute(attr) || '';
        el.setAttribute(attr, (isEs && d[key]) ? d[key] : el.dataset[cacheAttr]);
      }
    });

    var toggles = document.querySelectorAll('[data-lang-btn]');
    for (var j = 0; j < toggles.length; j++) {
      toggles[j].classList.toggle('active', toggles[j].getAttribute('data-lang-btn') === lang);
    }

    saveLang(lang);
    document.dispatchEvent(new CustomEvent('bhs:langchange', { detail: { lang: lang } }));
  }

  window.bhsGetLang = function () { return getSavedLang() || 'en'; };
  window.bhsSetLang = applyLang;

  applyLang(getSavedLang() || 'en');
})();

/* ════════════════════════════════════════
   BUDA HACK SECURITY — Light / dark theme

   Loaded synchronously in <head> (NOT defer) so the saved theme is applied
   before the first paint (no flash). Dark is the default brand look.
   Adds a toggle button next to the EN/ES switch on every page.
   Light styles live in assets/css/theme-light.css (html[data-theme="light"]).
════════════════════════════════════════ */
(function () {
  'use strict';

  var KEY = 'bhs-theme';
  var root = document.documentElement;
  var LABELS = {
    en: { toLight: 'Switch to light mode', toDark: 'Switch to dark mode' },
    es: { toLight: 'Cambiar a modo claro', toDark: 'Cambiar a modo oscuro' }
  };

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function current() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function lang() {
    return (typeof window.bhsGetLang === 'function' && window.bhsGetLang() === 'es') ? 'es' : 'en';
  }

  function set(theme) {
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;
  }

  /* Apply before paint */
  set(saved() === 'light' ? 'light' : 'dark');

  function syncButtons() {
    var isLight = current() === 'light';
    var t = LABELS[lang()];
    var buttons = document.querySelectorAll('.bhs-theme-toggle');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      b.setAttribute('aria-pressed', String(isLight));
      b.setAttribute('aria-label', isLight ? t.toDark : t.toLight);
      b.title = isLight ? t.toDark : t.toLight;
      b.firstChild.className = 'bi ' + (isLight ? 'bi-moon-stars-fill' : 'bi-sun-fill');
    }
  }

  function toggle() {
    var next = current() === 'light' ? 'dark' : 'light';
    set(next);
    try { localStorage.setItem(KEY, next); } catch (e) {}
    syncButtons();
    document.dispatchEvent(new CustomEvent('bhs:themechange', { detail: { theme: next } }));
  }

  function makeButton() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bhs-theme-toggle';
    var icon = document.createElement('i');
    icon.setAttribute('aria-hidden', 'true');
    b.appendChild(icon);
    b.addEventListener('click', toggle);
    return b;
  }

  function init() {
    var switches = document.querySelectorAll('.lang-switch');
    for (var i = 0; i < switches.length; i++) {
      if (switches[i].nextElementSibling && switches[i].nextElementSibling.classList.contains('bhs-theme-toggle')) continue;
      switches[i].parentNode.insertBefore(makeButton(), switches[i].nextSibling);
    }
    syncButtons();
    applyInline();
    document.addEventListener('bhs:langchange', syncButtons);
  }

  /* ── Inline style="" colours ──────────────────────────────
     Page CSS is re-coloured at build time (scripts/build-light-theme.mjs).
     Inline styles (in HTML or created by page scripts) are converted here
     with the SAME mapping; originals are kept so dark mode restores them. */
  var KEEP_DARK = '.hero-terminal, .terminal-box, .term-lines, #loader-screen, .code-block-wrap, #markdown-container pre, .card-thumb, .wu-thumb, .proj-thumb, .thumb-badges, .diff-badge';
  var PROPS = {
    'color': 'text', 'fill': 'text', 'stroke': 'text', 'text-decoration-color': 'text',
    'background-color': 'bg', 'background-image': 'bg', 'background': 'bg',
    'border-top-color': 'border', 'border-right-color': 'border',
    'border-bottom-color': 'border', 'border-left-color': 'border', 'outline-color': 'border',
    'box-shadow': 'shadow'
  };
  var LIT = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
  var FILL_VARS = /var\(--(?:green|g|y|yellow|y2|green-glow)\)/g;
  var INK = [13, 17, 23], BODY = [57, 65, 80], MUTED = [91, 100, 114], FAINT = [170, 178, 191], LINE = [15, 23, 42];

  function parse(lit) {
    lit = lit.toLowerCase();
    if (lit === 'white') return [255, 255, 255, 1];
    if (lit === 'black') return [0, 0, 0, 1];
    if (lit.charAt(0) === '#') {
      var h = lit.slice(1);
      if (h.length === 3 || h.length === 4) h = h.replace(/./g, '$&$&');
      if (h.length !== 6 && h.length !== 8) return null;
      var n = function (i) { return parseInt(h.slice(i, i + 2), 16); };
      return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
    }
    var p = lit.replace(/rgba?\(|\)/g, '').split(/[\s,\/]+/).filter(Boolean);
    if (p.length < 3) return null;
    var out = [parseFloat(p[0]), parseFloat(p[1]), parseFloat(p[2]), p[3] === undefined ? 1 : parseFloat(p[3])];
    return out.some(isNaN) ? null : out;
  }
  function toHsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
    if (max === min) return [0, 0, l];
    var d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min), h;
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    return [h * 60, s, l];
  }
  function fromHsl(h, s, l) {
    var a = s * Math.min(l, 1 - l);
    var f = function (n) { var k = (n + h / 30) % 12; return (l - a * Math.max(-1, Math.min(k - 3, Math.min(9 - k, 1)))) * 255; };
    return [f(0), f(8), f(4)];
  }
  function luminance(c) {
    var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
  }
  var PAGE_LUM = luminance([245, 246, 248]);
  function contrast(rgb) { return (PAGE_LUM + 0.05) / (luminance(rgb) + 0.05); }
  function fmt(c) {
    var r = Math.round(c[0]), g = Math.round(c[1]), b = Math.round(c[2]);
    return c[3] >= 0.999 ? 'rgb(' + r + ',' + g + ',' + b + ')' : 'rgba(' + r + ',' + g + ',' + b + ',' + (+c[3].toFixed(3)) + ')';
  }
  function convert(lit, kind) {
    var c = parse(lit);
    if (!c || c[3] === 0) return lit;
    var hsl = toHsl(c), h = hsl[0], s = hsl[1], l = hsl[2], a = c[3];
    var neutral = s < 0.25 || Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) < 30, v, maxL;
    if (kind === 'text') {
      if (neutral) {
        if (l < 0.08) return lit;
        return fmt((l >= 0.85 ? INK : l >= 0.6 ? BODY : l >= 0.27 ? MUTED : FAINT).concat(a));
      }
      var L = Math.min(l, 0.5), rgb = fromHsl(h, Math.min(1, s), L);
      while (contrast(rgb) < 4.6 && L > 0.05) { L -= 0.01; rgb = fromHsl(h, Math.min(1, s), L); }
      return fmt(rgb.concat(a));
    }
    if (kind === 'bg') {
      if (neutral || l < 0.2) {
        if (l < 0.5) { v = Math.max(neutral ? 0.86 : 0.88, Math.min(1, 0.985 - l * 0.45)) * 255; return fmt([v - 2, v - 1, v, a]); }
        if (a >= 0.9) return lit;
        return fmt(LINE.concat(Math.min(a * 1.2, 0.12)));
      }
      return lit;
    }
    if (kind === 'border') {
      if (neutral) return l >= 0.5 ? fmt(LINE.concat(Math.min(Math.max(a * 1.5, 0.08), 0.28))) : fmt([213, 218, 225, a]);
      maxL = h >= 38 && h <= 70 ? 0.3 : 0.38;
      return fmt(fromHsl(h, s, Math.min(l, maxL)).concat(a));
    }
    if (neutral && l < 0.5) return fmt(LINE.concat(Math.min(a, 0.12)));
    if (neutral) return fmt(LINE.concat(Math.min(a * 0.3, 0.1)));
    return fmt([c[0], c[1], c[2], a * 0.45]);
  }

  var observer = null, writing = false;

  function lightenInline(el) {
    if (!el.style || !el.style.length || (el.closest && el.closest(KEEP_DARK))) return;
    var saved = el.__bhsInline || (el.__bhsInline = {});
    for (var prop in PROPS) {
      var val = el.style.getPropertyValue(prop);
      if (!val) continue;
      /* shorthand only when its longhands are unresolved (values using var()) */
      if (prop === 'background' && (el.style.getPropertyValue('background-color') || el.style.getPropertyValue('background-image'))) continue;
      if (saved[prop] && saved[prop].applied === val) continue;   /* already converted */
      var kind = PROPS[prop];
      var next = val.replace(LIT, function (m) { return convert(m, kind); });
      if (kind === 'bg') next = next.replace(FILL_VARS, '#ffe600');
      if (next === val) continue;
      saved[prop] = { orig: val, applied: next, prio: el.style.getPropertyPriority(prop) };
      el.style.setProperty(prop, next, saved[prop].prio);
      saved[prop].applied = el.style.getPropertyValue(prop);
    }
  }

  function restoreInline(el) {
    var saved = el.__bhsInline;
    if (!saved) return;
    for (var prop in saved) {
      if (el.style.getPropertyValue(prop) === saved[prop].applied) el.style.setProperty(prop, saved[prop].orig, saved[prop].prio);
    }
    el.__bhsInline = null;
  }

  function eachStyled(rootEl, fn) {
    if (rootEl.nodeType !== 1) return;
    if (rootEl.hasAttribute('style')) fn(rootEl);
    var list = rootEl.querySelectorAll('[style]');
    for (var i = 0; i < list.length; i++) fn(list[i]);
  }

  function applyInline() {
    writing = true;
    if (current() === 'light') {
      eachStyled(document.body, lightenInline);
      if (!observer && window.MutationObserver) {
        observer = new MutationObserver(function (records) {
          if (writing || current() !== 'light') return;
          writing = true;
          records.forEach(function (r) {
            if (r.type === 'attributes') lightenInline(r.target);
            else for (var i = 0; i < r.addedNodes.length; i++) eachStyled(r.addedNodes[i], lightenInline);
          });
          observer.takeRecords();
          writing = false;
        });
        observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['style'] });
      }
    } else {
      eachStyled(document.body, restoreInline);
    }
    if (observer) observer.takeRecords();
    writing = false;
  }

  window.bhsGetTheme = current;
  document.addEventListener('bhs:themechange', applyInline);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

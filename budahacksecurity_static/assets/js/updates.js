/* ════════════════════════════════════════
   BUDA HACK SECURITY — Updates (banner, changelog, newsletter)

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

  /* Newsletter. The Turnstile SITE key is public by design (the secret one
     lives only in Vercel env vars). Leave empty to disable the widget. */
  var SUBSCRIBE_URL = '/api/subscribe';
  var TURNSTILE_SITE_KEY = '0x4AAAAAAFJ0MoXuPX8wYcT_';

  var UI = {
    en: { tag: 'New', close: 'Dismiss announcement', region: 'Announcement',
          more: 'Read more', empty: 'No updates yet.', error: 'Could not load updates.',
          nl: {
            sending: 'Sending…',
            success: 'Almost done! Check your inbox and click the confirmation link.',
            confirmed: 'Subscription confirmed. Thanks for following along!',
            emailMissing: 'Please enter your email address.',
            emailInvalid: 'That email address doesn’t look valid.',
            nameInvalid: 'Please use only your name (no links or symbols).',
            captcha: 'Please complete the verification and try again.',
            unavailable: 'The newsletter is not available right now. Please try again later.',
            generic: 'Something went wrong. Please try again in a moment.'
          } },
    es: { tag: 'Nuevo', close: 'Cerrar anuncio', region: 'Anuncio',
          more: 'Ver más', empty: 'Todavía no hay novedades.', error: 'No se pudieron cargar las novedades.',
          nl: {
            sending: 'Enviando…',
            success: '¡Casi listo! Revisa tu correo y haz clic en el enlace de confirmación.',
            confirmed: 'Suscripción confirmada. ¡Gracias por seguir el proyecto!',
            emailMissing: 'Escribe tu dirección de email.',
            emailInvalid: 'Esa dirección de email no parece válida.',
            nameInvalid: 'Usa solo tu nombre (sin enlaces ni símbolos).',
            captcha: 'Completa la verificación e inténtalo de nuevo.',
            unavailable: 'El newsletter no está disponible ahora mismo. Inténtalo más tarde.',
            generic: 'Algo salió mal. Inténtalo de nuevo en un momento.'
          } }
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

  /* ── Changelog list (only on pages with #bhs-updates-list) ── */
  function formatDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    if (!m) return String(iso || '');
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    return new Intl.DateTimeFormat(lang() === 'es' ? 'es-ES' : 'en-GB',
      { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d);
  }

  function renderList(list, entries) {
    var t = UI[lang()];
    list.textContent = '';
    list.removeAttribute('aria-busy');

    var items = (Array.isArray(entries) ? entries : [])
      .filter(function (e) { return e && e.title && e.date; })
      .sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });

    if (!items.length) {
      list.appendChild(el('li', 'bhs-updates__empty', t.empty));
      return;
    }

    items.forEach(function (entry) {
      var item = el('li', 'bhs-entry');
      if (entry.id) item.id = String(entry.id);

      var time = el('time', 'bhs-entry__date', formatDate(entry.date));
      time.dateTime = String(entry.date);
      item.appendChild(time);

      var card = el('article', 'bhs-entry__card');
      card.appendChild(el('h2', 'bhs-entry__title', pick(entry, 'title')));
      var desc = pick(entry, 'description');
      if (desc) card.appendChild(el('p', 'bhs-entry__desc', desc));

      var href = safeHref(entry.link);
      if (href) {
        var a = el('a', 'bhs-entry__link', t.more + ' ');
        a.href = href;
        if (new URL(href).origin !== location.origin) a.rel = 'noopener noreferrer';
        var icon = el('i', 'bi bi-arrow-right');
        icon.setAttribute('aria-hidden', 'true');
        a.appendChild(icon);
        card.appendChild(a);
      }
      item.appendChild(card);
      list.appendChild(item);
    });

    /* Deep link (updates.html#entry-id) once the list exists, first render only */
    if (!list.dataset.rendered && location.hash) {
      var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (target) requestAnimationFrame(function () { target.scrollIntoView({ behavior: 'instant', block: 'start' }); });
    }
    list.dataset.rendered = '1';
  }

  function render() {
    var list = document.getElementById('bhs-updates-list');
    loadUpdates().then(function (data) {
      renderBanner(data && data.banner);
      if (list) renderList(list, data && data.entries);
    }).catch(function (err) {
      console.error('[updates] ' + err.message);
      if (list) {
        list.textContent = '';
        list.removeAttribute('aria-busy');
        list.appendChild(el('li', 'bhs-updates__empty', UI[lang()].error));
      }
    });
  }

  /* ── Newsletter form (forms marked with data-bhs-newsletter) ── */
  var EMAIL_RE = /^[^\s@<>()[\]\\,;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
  var NAME_FORBIDDEN_RE = /[<>{}[\]\\]|https?:|:\/\/|www\./i;
  var ERROR_KEYS = {
    invalid_email: 'emailInvalid',
    invalid_name: 'nameInvalid',
    captcha_failed: 'captcha',
    unavailable: 'unavailable'
  };
  var turnstilePromise = null;

  function setStatus(form, key, kind) {
    var status = form.querySelector('[data-bhs-status]');
    if (!status) return;
    status.dataset.msg = key || '';
    status.className = 'bhs-newsletter__status' + (kind ? ' is-' + kind : '');
    status.textContent = key ? UI[lang()].nl[key] : '';
  }

  function refreshStatuses() {
    var nodes = document.querySelectorAll('[data-bhs-status]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].dataset.msg;
      if (key) nodes[i].textContent = UI[lang()].nl[key];
    }
  }

  function markInvalid(input, invalid) {
    if (invalid) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  }

  function loadTurnstile() {
    if (!turnstilePromise) {
      turnstilePromise = new Promise(function (resolve, reject) {
        window.bhsTurnstileReady = function () { resolve(window.turnstile); };
        var s = document.createElement('script');
        s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=bhsTurnstileReady';
        s.async = true;
        s.onerror = function () { reject(new Error('Turnstile failed to load')); };
        document.head.appendChild(s);
      });
    }
    return turnstilePromise;
  }

  function setupTurnstile(form) {
    var box = form.querySelector('[data-bhs-turnstile]');
    if (!box || !TURNSTILE_SITE_KEY) return;
    loadTurnstile().then(function (ts) {
      form._bhsWidget = ts.render(box, {
        sitekey: TURNSTILE_SITE_KEY,
        action: 'subscribe',
        theme: 'dark',
        size: 'flexible'
      });
    }).catch(function (err) {
      console.error('[newsletter] ' + err.message);
    });
  }

  function turnstileToken(form) {
    if (!TURNSTILE_SITE_KEY) return '';
    if (!window.turnstile || form._bhsWidget == null) return null;
    return window.turnstile.getResponse(form._bhsWidget) || null;
  }

  function resetTurnstile(form) {
    if (window.turnstile && form._bhsWidget != null) window.turnstile.reset(form._bhsWidget);
  }

  function onSubmit(event) {
    var form = event.currentTarget;
    event.preventDefault();
    if (form.dataset.busy === '1') return;

    var emailInput = form.elements.email;
    var nameInput = form.elements.name;
    var email = emailInput.value.trim();
    var name = nameInput ? nameInput.value.trim() : '';

    markInvalid(emailInput, false);
    if (nameInput) markInvalid(nameInput, false);

    if (!email) {
      markInvalid(emailInput, true);
      emailInput.focus();
      return setStatus(form, 'emailMissing', 'error');
    }
    if (email.length > 254 || !EMAIL_RE.test(email)) {
      markInvalid(emailInput, true);
      emailInput.focus();
      return setStatus(form, 'emailInvalid', 'error');
    }
    if (name && (name.length > 60 || NAME_FORBIDDEN_RE.test(name))) {
      markInvalid(nameInput, true);
      nameInput.focus();
      return setStatus(form, 'nameInvalid', 'error');
    }

    /* Honeypot filled → silently "succeed" without calling the API */
    if (form.elements.website && form.elements.website.value) {
      form.reset();
      return setStatus(form, 'success', 'success');
    }

    var token = turnstileToken(form);
    if (token === null) return setStatus(form, 'captcha', 'error');

    var button = form.querySelector('[type="submit"]');
    form.dataset.busy = '1';
    form.setAttribute('aria-busy', 'true');
    if (button) button.disabled = true;
    setStatus(form, 'sending', '');

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, 15000);

    fetch(SUBSCRIBE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify({ email: email, name: name, website: '', token: token }),
      signal: controller.signal
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (res.ok && data.ok) {
          form.reset();
          setStatus(form, 'success', 'success');
          return;
        }
        var key = ERROR_KEYS[data.error] || 'generic';
        if (key === 'emailInvalid') { markInvalid(emailInput, true); emailInput.focus(); }
        if (key === 'nameInvalid' && nameInput) { markInvalid(nameInput, true); nameInput.focus(); }
        setStatus(form, key, 'error');
      });
    }).catch(function () {
      setStatus(form, 'generic', 'error');
    }).then(function () {
      clearTimeout(timer);
      delete form.dataset.busy;
      form.removeAttribute('aria-busy');
      if (button) button.disabled = false;
      resetTurnstile(form); /* tokens are single-use */
    });
  }

  function initNewsletter() {
    var forms = document.querySelectorAll('form[data-bhs-newsletter]');
    var confirmed = /(?:^|[?&])subscribed=1(?:&|$)/.test(location.search.slice(1));
    for (var i = 0; i < forms.length; i++) {
      forms[i].addEventListener('submit', onSubmit);
      setupTurnstile(forms[i]);
      if (confirmed) setStatus(forms[i], 'confirmed', 'success');
    }
  }

  /* ── "Copy RSS link" buttons (data-bhs-copy="rss.xml") ── */
  var COPY_UI = {
    en: { done: 'Copied!', fail: 'Copy failed — use “View raw feed”' },
    es: { done: '¡Copiado!', fail: 'No se pudo copiar — usa “Ver el feed en bruto”' }
  };

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }

  function initCopyButtons() {
    var buttons = document.querySelectorAll('[data-bhs-copy]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (event) {
        var btn = event.currentTarget;
        var label = btn.querySelector('[data-bhs-copy-label]') || btn;
        var url = new URL(btn.getAttribute('data-bhs-copy'), location.href).href;
        var original = label.textContent;
        var t = COPY_UI[lang()];
        copyText(url).then(function () {
          label.textContent = t.done;
          btn.classList.add('is-copied');
        }).catch(function () {
          label.textContent = t.fail;
        }).then(function () {
          setTimeout(function () {
            label.textContent = original;
            btn.classList.remove('is-copied');
          }, 2200);
        });
      });
    }
  }

  function init() {
    render();
    initNewsletter();
    initCopyButtons();
    document.addEventListener('bhs:langchange', function () {
      render();
      refreshStatuses();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

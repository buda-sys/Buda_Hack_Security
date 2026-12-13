/* ════════════════════════════════════════
   BUDA-SYS CYBERSPACE — the browser inside the game
   Renders the simulated servers of sim.js. It never loads a real address, and
   every page is built with textContent (nothing is parsed as HTML).
════════════════════════════════════════ */
(function () {
  'use strict';
  var EDGE = '10.66.7.20', HOME = 'void://start';

  function h(tag, attrs) {
    var e = document.createElement(tag), i;
    for (var k in attrs || {}) { if (k === 'on') Object.keys(attrs.on).forEach(function (n) { e.addEventListener(n, attrs.on[n]); }); else if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]); }
    for (i = 2; i < arguments.length; i++) [].concat(arguments[i]).forEach(function (c) { if (c !== null && c !== undefined) e.appendChild(typeof c === 'object' ? c : document.createTextNode(c)); });
    return e;
  }

  var MANUAL = [
    { en: ['Path traversal', 'A server joins a folder and the name you send. If "../" survives its filter you climb out of that folder. Filters that delete text only once can rebuild the very thing they removed.'],
      es: ['Path traversal', 'Un servidor une una carpeta con el nombre que le envías. Si "../" sobrevive a su filtro, sales de esa carpeta. Los filtros que borran un texto una sola vez pueden reconstruir justo lo que quitaron.'] },
    { en: ['Signed tokens (JWT)', 'Three parts: header, claims, signature. Anyone can read the claims. Only whoever holds the secret can sign new ones, so a leaked secret means you choose who you are.'],
      es: ['Tokens firmados (JWT)', 'Tres partes: cabecera, claims y firma. Cualquiera puede leer los claims. Solo quien tiene el secreto puede firmar otros, así que un secreto filtrado significa que tú eliges quién eres.'] },
    { en: ['Command injection', 'When input ends up inside a shell command, a separator starts a second command. If spaces are forbidden, the shell still expands ${IFS} into one.'],
      es: ['Inyección de comandos', 'Cuando un dato acaba dentro de un comando, un separador inicia un segundo comando. Si los espacios están prohibidos, la shell sigue convirtiendo ${IFS} en uno.'] },
    { en: ['Wildcards as options', 'The shell replaces * with file names before the program starts. A file named like an option becomes an option. tar has options that run things.'],
      es: ['Comodines como opciones', 'La shell cambia * por nombres de archivo antes de arrancar el programa. Un archivo con nombre de opción se convierte en opción. tar tiene opciones que ejecutan cosas.'] },
    { en: ['Pivoting', 'A host with two network cards is a bridge. ssh -D turns it into a SOCKS proxy; proxychains and your browser can travel through it.'],
      es: ['Pivoting', 'Un host con dos tarjetas de red es un puente. ssh -D lo convierte en un proxy SOCKS; proxychains y tu navegador pueden viajar por él.'] },
    { en: ['Kerberoasting', 'Any domain user may ask for a service ticket, and it is encrypted with that service account\'s password. Crack it offline. Beware of accounts nobody has ever used.'],
      es: ['Kerberoasting', 'Cualquier usuario del dominio puede pedir un ticket de servicio, cifrado con la contraseña de esa cuenta. Se rompe sin conexión. Cuidado con las cuentas que nadie ha usado nunca.'] },
    { en: ['DLL hijacking', 'A program looks for a module that is missing. If you can write to the folder where it looks, it loads yours, with its own privileges.'],
      es: ['Secuestro de DLL', 'Un programa busca un módulo que falta. Si puedes escribir en la carpeta donde lo busca, cargará el tuyo, con sus propios privilegios.'] },
    { en: ['Canaries', 'Bait files and accounts. Nobody has a reason to touch them, so a single touch is an alarm. Permissions lists can reveal which ones are audited.'],
      es: ['Cebos (canaries)', 'Archivos y cuentas trampa. Nadie tiene motivo para tocarlos, así que un solo toque es una alarma. Las listas de permisos pueden delatar cuáles están auditados.'] }
  ];

  function create(root, api) {
    var T = api.T, hist = [], at = -1, token = '', proxy = false, creds = null, last = null, pane = '';
    var addr = h('input', { type: 'text', spellcheck: 'false', autocomplete: 'off', autocapitalize: 'off', class: 'b-addr' });
    var back = h('button', { type: 'button' }, '←'), fwd = h('button', { type: 'button' }, '→'), rel = h('button', { type: 'button' }, '↻'), start = h('button', { type: 'button' }, '⌂');
    var prox = h('button', { type: 'button', class: 'b-toggle' }), insp = h('button', { type: 'button', class: 'b-toggle' });
    var form = h('form', { class: 'b-bar' }, back, fwd, rel, start, addr, prox, insp), view = h('div', { class: 'b-view', tabindex: '0' }), tools = h('div', { class: 'b-tools', hidden: '' });
    root.append(form, view, tools);

    function full(p) { var m = (last && last.url || '').match(/^(http:\/\/[^\/]+)/); return /^[a-z]+:\/\//i.test(p) ? p : (m ? m[1] : '') + p; }
    function link(text, to, cls) { return h('a', { href: '#', class: cls || null, on: { click: function (e) { e.preventDefault(); go(full(to)); } } }, text); }
    function field(label, name, type, value, ph) { return h('label', {}, h('span', {}, label), h('input', { name: name, type: type || 'text', value: value || '', placeholder: ph || '', autocomplete: 'off', spellcheck: 'false' })); }

    /* ── Pages that live on the player's own machine ── */
    var LOCAL = {
      'void://start': function () {
        var tiles = [[T('Target', 'Objetivo'), EDGE, 'http://' + EDGE + '/'], [T('Decoder', 'Decodificador'), T('Base64, reverse, URL', 'Base64, invertir, URL'), 'void://decoder'], [T('Token forge', 'Forja de tokens'), T('Read and sign JWT', 'Leer y firmar JWT'), 'void://jwt'], [T('Field manual', 'Manual de campo'), T('Eight techniques, explained', 'Ocho técnicas explicadas'), 'void://manual']];
        if (api.stage() >= 4) tiles.push([T('Intranet', 'Intranet'), 'intranet.buda.void', 'http://intranet.buda.void/']);
        return h('div', { class: 'p-start' }, h('h2', {}, 'void'), h('p', {}, T('This browser only sees what you can reach.', 'Este navegador solo ve lo que tú puedes alcanzar.')),
          h('div', { class: 'p-tiles' }, tiles.map(function (x) { return h('a', { href: '#', on: { click: function (e) { e.preventDefault(); go(x[2]); } } }, h('b', {}, x[0]), h('span', {}, x[1])); })));
      },
      'void://manual': function () {
        return h('div', { class: 'p-tool' }, h('h2', {}, T('Field manual', 'Manual de campo')), MANUAL.map(function (m) { var x = T(m.en, m.es); return h('details', {}, h('summary', {}, x[0]), h('p', {}, x[1])); }));
      },
      'void://decoder': function () {
        var inp = h('textarea', { rows: '4', spellcheck: 'false', 'aria-label': T('Input', 'Entrada') }), out = h('pre', { class: 'p-out', 'aria-live': 'polite' }), cur = '';
        function op(name, fn) { return h('button', { type: 'button', on: { click: function () { try { cur = fn(out.textContent && cur ? cur : inp.value.trim()); out.className = 'p-out'; out.textContent = cur; } catch (e) { out.className = 'p-out bad'; out.textContent = T('That input does not decode that way.', 'Esa entrada no se decodifica así.'); cur = ''; } } } }, name); }
        inp.addEventListener('input', function () { cur = ''; out.textContent = ''; });
        return h('div', { class: 'p-tool' }, h('h2', {}, T('Decoder', 'Decodificador')), h('p', {}, T('Operations stack: each one works on the previous result.', 'Las operaciones se encadenan: cada una trabaja sobre el resultado anterior.')), inp,
          h('div', { class: 'p-ops' }, op(T('From Base64', 'Desde Base64'), function (s) { return atob(s.replace(/-/g, '+').replace(/_/g, '/')); }), op(T('Reverse', 'Invertir'), function (s) { return s.split('').reverse().join(''); }), op(T('URL decode', 'Decodificar URL'), decodeURIComponent), op(T('To Base64', 'A Base64'), btoa),
            h('button', { type: 'button', class: 'ghost', on: { click: function () { cur = ''; out.textContent = ''; inp.value = ''; inp.focus(); } } }, T('Clear', 'Limpiar'))), out);
      },
      'void://jwt': function () {
        var out = h('pre', { class: 'p-out', 'aria-live': 'polite' }), f = h('form', {}, field(T('Secret', 'Secreto'), 'secret'), field('role', 'role', 'text', '', 'guest'), field('aud', 'aud', 'text', '', 'public'), h('div', { class: 'p-ops' }, h('button', {}, T('Sign and use in this browser', 'Firmar y usar en este navegador'))));
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var d = f.elements; if (!d.secret.value.trim()) { out.className = 'p-out bad'; out.textContent = T('A token needs a secret. Find theirs.', 'Un token necesita un secreto. Encuentra el suyo.'); return; }
          token = api.sign(d.secret.value.trim(), { role: d.role.value.trim() || 'guest', aud: d.aud.value.trim() || 'public' }); out.className = 'p-out'; out.textContent = token; inspector();
        });
        return h('div', { class: 'p-tool' }, h('h2', {}, T('Token forge', 'Forja de tokens')), h('p', {}, T('The claims say who you are. The signature says you may say so.', 'Los claims dicen quién eres. La firma dice que puedes decirlo.')), f, out);
      }
    };

    /* ── The simulated servers ── */
    function lotusMark() {
      var ns = 'http://www.w3.org/2000/svg', s = document.createElementNS(ns, 'svg'); s.setAttribute('viewBox', '0 0 200 120'); s.setAttribute('class', 's-lotus'); s.setAttribute('aria-hidden', 'true');
      [-78, -52, -26, 0, 26, 52, 78].forEach(function (a) { var p = document.createElementNS(ns, 'path'); p.setAttribute('d', 'M100 112C78 82 82 40 100 14C118 40 122 82 100 112Z'); p.setAttribute('transform', 'rotate(' + a + ' 100 112)'); s.appendChild(p); });
      return s;
    }
    function tagText(b, t) { return ((b.match(new RegExp('<' + t + '>([\\s\\S]*?)</' + t + '>')) || [])[1] || '').replace(/\n/g, ' '); }
    function collector(r, path, q) {
      var nav = h('nav', {}, link('status', '/api/v1/status'), link('report', '/api/v1/report?file=daily.txt'), link('diag', '/api/v1/diag')), box = h('div', { class: 'c-body' });
      if (/\/report$/.test(path)) box.append(h('h3', {}, T('Report viewer', 'Visor de reportes')), h('p', {}, T('File', 'Archivo') + ': ' + (q.file || '-')));
      if (/\/diag$/.test(path)) {
        var f = h('form', {}, field(T('Host to ping', 'Host para hacer ping'), 'host', 'text', q.host || '127.0.0.1'), h('button', {}, T('Run diagnostic', 'Ejecutar diagnóstico')));
        f.addEventListener('submit', function (e) { e.preventDefault(); go(full('/api/v1/diag?host=' + encodeURIComponent(f.elements.host.value))); });
        box.append(h('h3', {}, T('Diagnostics', 'Diagnóstico')), h('p', {}, token ? T('A token is attached to your requests.', 'Tus peticiones llevan un token adjunto.') : T('Operators only. Your request carries no token.', 'Solo operadores. Tu petición no lleva ningún token.')), f);
      }
      box.append(h('pre', { class: /^[45]/.test(r.s) ? 'bad' : '' }, pretty(r.b)));
      return h('div', { class: 'p-collector' }, h('header', {}, h('b', {}, 'lotus-collector'), h('span', {}, '2.1'), nav), box);
    }
    function pretty(b) { try { return JSON.stringify(JSON.parse(b), null, 2); } catch (e) { return b; } }
    function intra(r, path) {
      if (r.v === 'login') {
        var f = h('form', { class: 'i-login' }, h('h2', {}, 'BUDA'), h('p', {}, r.b), field(T('User', 'Usuario'), 'user'), field(T('Password', 'Contraseña'), 'pass', 'text'), h('button', {}, T('Sign in', 'Entrar')));
        f.addEventListener('submit', function (e) { e.preventDefault(); creds = { user: f.elements.user.value.trim(), pass: f.elements.pass.value }; if (creds.user) go(last.url, true); });
        return h('div', { class: 'p-intra' }, f);
      }
      var body;
      if (path === '/onboarding') body = [h('h2', {}, T('Welcome to the team', 'Te damos la bienvenida al equipo')), h('pre', {}, r.b)];
      else if (path === '/wall') {
        body = [h('h2', {}, T('Night shift wall', 'Panel del turno de noche')), h('p', {}, T('Analyst on duty: Kristal', 'Analista de guardia: Kristal')), h('ul', { class: 'i-wall' }, r.b.split('\n').slice(-30).reverse().map(function (l) { return h('li', {}, l); })), h('p', {}, T('She is looking at you. You are looking at her looking.', 'Ella te está mirando. Tú la miras mirar.'))];
      } else if (path === '/') {
        body = [h('h2', {}, T('Good night, ', 'Buenas noches, ') + (creds ? creds.user : '')), h('div', { class: 'i-cards' },
          h('section', {}, h('h3', {}, T('New service accounts', 'Cuentas de servicio nuevas')), h('p', {}, T('How we choose passwords that nobody can guess.', 'Cómo elegimos contraseñas que nadie puede adivinar.')), link(T('Read the rule', 'Leer la regla'), '/onboarding')),
          h('section', {}, h('h3', {}, T('LOTUS-EYE wall', 'Panel LOTUS-EYE')), h('p', {}, T('Everything the sensors saw tonight.', 'Todo lo que vieron los sensores esta noche.')), link(T('Open the wall', 'Abrir el panel'), '/wall')),
          h('section', {}, h('h3', {}, T('Reminder', 'Recordatorio')), h('p', {}, T('svc_backup_da stays exactly as it is. Nobody logs in with it. Ever.', 'svc_backup_da se queda como está. Nadie entra con ella. Nunca.'))))];
      } else body = [h('pre', {}, r.b)];
      return h('div', { class: 'p-intra' }, h('header', {}, h('b', {}, 'BUDA'), link(T('Home', 'Inicio'), '/'), link(T('Onboarding', 'Bienvenida'), '/onboarding'), link(T('Wall', 'Panel'), '/wall')), h('div', { class: 'i-body' }, body));
    }
    function render(url, r) {
      var m = url.match(/^http:\/\/([^\/?]+)([^?]*)(?:\?(.*))?$/) || [], path = (m[2] || '/').replace(/(.)\/$/, '$1'), q = {};
      (m[3] || '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i > 0) try { q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1)); } catch (e) {} });
      if (r.e) return h('div', { class: 'p-fail' }, h('h2', {}, T('No signal', 'Sin señal')), h('p', {}, r.e.replace(/^curl: (\(7\) )?/, '')), h('p', {}, /172\.16|buda\.void|buda-fs/.test(url) ? T('This address lives in an internal network. You need a tunnel, and the proxy switched on.', 'Esta dirección vive en una red interna. Necesitas un túnel y el proxy activado.') : T('Check the address and the port.', 'Revisa la dirección y el puerto.')));
      if (r.v) return intra(r, path);
      if (/^lotus/.test(r.h)) return collector(r, path, q);
      if (/<h1>/.test(r.b)) return h('div', { class: 'p-site' }, h('header', {}, h('b', {}, tagText(r.b, 'title')), h('span', {}, 'edge')), h('div', { class: 's-hero' }, h('div', {}, h('h1', {}, tagText(r.b, 'h1')), h('p', {}, tagText(r.b, 'p'))), lotusMark()));
      return h('pre', { class: 'p-raw' }, r.b);
    }

    /* ── Inspector ── */
    function inspector() {
      tools.hidden = !pane; insp.setAttribute('aria-pressed', String(!!pane)); if (!pane) return;
      tools.textContent = '';
      var tabs = [['source', T('Source', 'Código')], ['headers', T('Headers', 'Cabeceras')], ['token', 'Token']], r = last && last.res, body;
      if (pane === 'token') {
        body = h('label', { class: 't-token' }, h('span', {}, 'Authorization: Bearer'), h('textarea', { rows: '3', spellcheck: 'false' })); var ta = body.querySelector('textarea'); ta.value = token; ta.addEventListener('input', function () { token = ta.value.trim(); });
      } else body = h('pre', {}, !r ? T('Local page.', 'Página local.') : r.e ? r.e : pane === 'source' ? r.b : 'GET ' + last.url + '\n' + (token ? 'Authorization: Bearer ' + token + '\n' : '') + '\nHTTP/1.1 ' + r.s + '\nServer: ' + r.h);
      tools.append(h('div', { class: 't-tabs', role: 'group' }, tabs.map(function (x) { return h('button', { type: 'button', 'aria-pressed': String(pane === x[0]), on: { click: function () { pane = x[0]; inspector(); } } }, x[1]); })), body);
    }
    function labels() {
      prox.textContent = 'Proxy'; prox.title = T('Send traffic through the SOCKS tunnel', 'Enviar el tráfico por el túnel SOCKS'); prox.setAttribute('aria-pressed', String(proxy));
      insp.textContent = T('Inspect', 'Inspeccionar'); addr.setAttribute('aria-label', T('Address', 'Dirección')); view.setAttribute('aria-label', T('Page', 'Página'));
      [[back, 'Back', 'Atrás'], [fwd, 'Forward', 'Adelante'], [rel, 'Reload', 'Recargar'], [start, 'Start page', 'Página de inicio']].forEach(function (x) { x[0].title = T(x[1], x[2]); x[0].setAttribute('aria-label', x[0].title); });
      back.disabled = at <= 0; fwd.disabled = at >= hist.length - 1;
    }
    function show(url, quiet) {
      var page, res = null; addr.value = url;
      if (Object.prototype.hasOwnProperty.call(LOCAL, url)) { last = { url: url, res: null }; page = LOCAL[url](); }
      else {
        var o = { token: token, proxy: proxy }; if (creds) { o.user = creds.user; o.pass = creds.pass; }
        var b = api.browse(url, o); res = b.res; last = { url: url, res: res };
        if (res.v === 'login') creds = null;
        page = render(url, res); if (!quiet) api.rows(b.rows);
      }
      view.textContent = ''; view.appendChild(page); view.scrollTop = 0; labels(); inspector();
    }
    function go(url, replace) {
      url = String(url).trim(); if (!url) return;
      if (!/^[a-z]+:\/\//i.test(url)) url = 'http://' + url;
      url = url.replace(/^(http:\/\/[^\/?]+)$/, '$1/');
      if (!replace) { hist = hist.slice(0, at + 1); hist.push(url); at = hist.length - 1; }
      root.classList.remove('loading'); void root.offsetWidth; root.classList.add('loading'); show(url);
    }
    form.addEventListener('submit', function (e) { e.preventDefault(); go(addr.value); });
    addr.addEventListener('focus', function () { addr.select(); });
    back.addEventListener('click', function () { if (at > 0) show(hist[--at]); });
    fwd.addEventListener('click', function () { if (at < hist.length - 1) show(hist[++at]); });
    rel.addEventListener('click', function () { show(hist[at]); });
    start.addEventListener('click', function () { go(HOME); });
    prox.addEventListener('click', function () { proxy = !proxy; labels(); });
    insp.addEventListener('click', function () { pane = pane ? '' : 'source'; inspector(); });
    go(HOME);
    return {
      go: go,
      /* language change or new stage: redraw local pages only, so no request is repeated */
      refresh: function () { labels(); if (last && !last.res) { view.textContent = ''; view.appendChild(LOCAL[last.url]()); } inspector(); },
      reset: function () { hist = []; at = -1; token = ''; proxy = false; creds = null; pane = ''; go(HOME); }
    };
  }
  window.BudaBrowser = { create: create, h: h };
})();

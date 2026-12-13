/* BUDA-SYS CYBERSPACE — comic book art: the sleeping sentinel, Kristal and Koan.
   Ink, flat colour and halftone dots, all drawn here (no image files). Load after fx.js: it adds the scene, portraits and eyes.
   The sentinel robot sleeps while nobody has noticed you, and boots up as the trace rises. Its seven padlocks are the seven stages.
   Colours follow the homepage: near-black, yellow, purple and cyan, with red for danger. */
(function () {
  'use strict';
  var FX = window.BudaFx, still = FX.still, TAU = Math.PI * 2, INK = '#05030d', FONT = 'Bangers, Impact, sans-serif';
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function mix(a, b, t) { return a + (b - a) * t; }

  /* ── Pens ── */
  /* a brush stroke along a Bézier: thin, thick, thin. a and b keep the start or the end thick (0 to 1) */
  function brush(g, p, w, col, a, b) {
    var L = [], R = [], i, n = 22; a = a || 0; b = b || 0;
    for (i = 0; i <= n; i++) {
      var t = i / n, m = 1 - t, x = m * m * m * p[0] + 3 * m * m * t * p[2] + 3 * m * t * t * p[4] + t * t * t * p[6], y = m * m * m * p[1] + 3 * m * m * t * p[3] + 3 * m * t * t * p[5] + t * t * t * p[7];
      var dx = 3 * m * m * (p[2] - p[0]) + 6 * m * t * (p[4] - p[2]) + 3 * t * t * (p[6] - p[4]), dy = 3 * m * m * (p[3] - p[1]) + 6 * m * t * (p[5] - p[3]) + 3 * t * t * (p[7] - p[5]), d = Math.hypot(dx, dy) || 1;
      var k = Math.max(Math.pow(Math.sin(t * Math.PI), .7), t < .5 ? a : b) * w / 2; L.push([x - dy / d * k, y + dx / d * k]); R.unshift([x + dy / d * k, y - dx / d * k]);
    }
    g.fillStyle = col || INK; g.beginPath(); L.concat(R).forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.closePath(); g.fill();
  }
  /* closed shape from [x,y] and [c1x,c1y,c2x,c2y,x,y] steps */
  function path(g, s) { g.beginPath(); s.forEach(function (q, i) { if (!i) g.moveTo(q[0], q[1]); else if (q.length === 2) g.lineTo(q[0], q[1]); else g.bezierCurveTo(q[0], q[1], q[2], q[3], q[4], q[5]); }); g.closePath(); }
  function flip(s) { return s.map(function (q) { return q.map(function (v, i) { return i % 2 ? v : -v; }); }); }
  function paint(g, s, fill, lw) { path(g, s); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } }
  function disc(g, x, y, r, fill, lw, ry) { g.beginPath(); g.ellipse(x, y, r, ry || r, 0, 0, TAU); g.fillStyle = fill; g.fill(); if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.stroke(); } }
  /* printed dots; f(u, v) gives their size from 0 to 1 */
  function dots(g, x, y, w, h, gap, col, f) {
    g.fillStyle = col; g.beginPath();
    for (var j = 0, yy = y; yy < y + h + gap; yy += gap * .5, j++) for (var xx = x + (j % 2) * gap * .5; xx < x + w + gap; xx += gap) { var r = f((xx - x) / w, (yy - y) / h) * gap * .5; if (r > .35) { g.moveTo(xx + r, yy); g.arc(xx, yy, r, 0, TAU); } }
    g.fill();
  }
  function inside(g, s, fn) { g.save(); path(g, s); g.clip(); fn(); g.restore(); }
  function burst(g, x, y, r, n, spin, col) { g.fillStyle = col; g.beginPath(); for (var i = 0; i < n; i++) { var a = i / n * TAU + spin, b = Math.PI / n * .5; g.moveTo(x, y); g.lineTo(x + Math.cos(a - b) * r, y + Math.sin(a - b) * r); g.lineTo(x + Math.cos(a + b) * r, y + Math.sin(a + b) * r); } g.fill(); }
  /* speed lines from the edge of the panel towards x, y */
  function speed(g, x, y, r0, r1, n, col, q) { g.fillStyle = col; g.beginPath(); for (var i = 0; i < n; i++) { var a = (i + q() * .8) / n * TAU, b = .004 + q() * .014, r = r0 * (1 + q() * .55); g.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.lineTo(x + Math.cos(a - b) * r1, y + Math.sin(a - b) * r1); g.lineTo(x + Math.cos(a + b) * r1, y + Math.sin(a + b) * r1); } g.fill(); }
  function letter(g, txt, x, y, size, rot, fill) { g.save(); g.translate(x, y); g.rotate(rot); g.font = size + 'px ' + FONT; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = size * .22; g.strokeStyle = INK; g.strokeText(txt, 0, 0); g.fillStyle = fill; g.fillText(txt, 0, 0); g.restore(); }

  /* ── The sentinel ── */
  /* clouds: fill, shade, outline */
  var PAL = [
    { sky: '#05040f', ray: '#120a2b', dot: '#3b1c80', moon: '#ffe600', moon2: '#f5a800', metal: '#c3bbe4', metal2: '#7467a6', light: '#ffffff', hood: '#3a1d7a', hood2: '#1d0d45', rim: '#a855f7', led: '#22d3ee', c1: ['#43208c', '#2c1462', INK], c2: ['#22104f', '#160935', '#8b45f0'], c3: ['#0c0720', '#1c0e42', '#a855f7'] },
    { sky: '#0d0a02', ray: '#2b2300', dot: '#8a7200', moon: '#ffb300', moon2: '#e06a00', metal: '#d8cfc0', metal2: '#8a7758', light: '#fffbe0', hood: '#3a1d7a', hood2: '#1d0d45', rim: '#ffe600', led: '#ffe600', c1: ['#7a5c00', '#4d3900', INK], c2: ['#33135f', '#1f0a3d', '#ffe600'], c3: ['#100a1c', '#2b1a3f', '#ffe600'] },
    { sky: '#140003', ray: '#3d0009', dot: '#a30d1e', moon: '#ff2a3f', moon2: '#8f0015', metal: '#d1a9b4', metal2: '#7d3d52', light: '#ffe3e6', hood: '#2a0d3d', hood2: '#14051f', rim: '#ff4d4d', led: '#ff2438', c1: ['#8f0a1d', '#570410', INK], c2: ['#3b0714', '#23030b', '#ff3b4a'], c3: ['#120208', '#350713', '#ff3b4a'] }
  ];
  var HOOD = [[0, -238], [74, -232, 152, -170, 168, -60], [180, 30, 172, 120, 206, 192], [120, 226, -120, 226, -206, 192], [-172, 120, -180, 30, -168, -60], [-152, -170, -74, -232, 0, -238]];
  var HOLE = [[0, -160], [66, -158, 120, -112, 127, -30], [132, 50, 114, 130, 66, 182], [30, 200, -30, 200, -66, 182], [-114, 130, -132, 50, -127, -30], [-120, -112, -66, -158, 0, -160]];
  var FACE = [[-94, -88], [-58, -130, 58, -130, 94, -88], [108, -40, 106, 40, 94, 84], [72, 134], [36, 164], [-36, 164], [-72, 134], [-94, 84], [-106, 40, -108, -40, -94, -88]];
  var VISOR = [[-88, -44], [-40, -56, 40, -56, 88, -44], [98, -8, 95, 32, 82, 50], [40, 61, -40, 61, -82, 50], [-95, 32, -98, -8, -88, -44]];
  var BODY = [[-120, 150], [-190, 196, -250, 214, -284, 292], [-322, 382, -334, 520, -344, 700], [344, 700], [334, 520, 322, 382, 284, 292], [250, 214, 190, 196, 120, 150]];
  var PAD = [[170, 196], [230, 176, 306, 214, 326, 300], [336, 372], [252, 356], [242, 280, 216, 230, 170, 196]];

  function padlock(g, open, col) {
    g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.moveTo(-6, -1); g.lineTo(-6, -7); g.arc(0, -7, 6, Math.PI, open ? -.5 : TAU); if (!open) g.lineTo(6, -1); g.stroke();
    g.fillStyle = col; g.fillRect(-10, -2, 20, 15); disc(g, 0, 5, 2.6, open ? '#22d3ee' : '#1b1238');
  }
  function giant(g, p, stage) {
    var i, a; g.lineJoin = g.lineCap = 'round';
    /* aureole */
    disc(g, 0, 0, 250, p.moon2, 9); disc(g, 0, 0, 226, p.moon, 5);
    g.save(); g.beginPath(); g.arc(0, 0, 224, 0, TAU); g.clip(); dots(g, -230, -60, 460, 290, 15, p.moon2, function (u, v) { return v * 1.05; }); g.restore();
    /* body: a hoodie over armour */
    paint(g, BODY, p.hood, 9);
    inside(g, BODY, function () {
      paint(g, [[-240, 170], [-120, 270, 120, 270, 240, 170]], p.hood2); paint(g, [[90, 200], [150, 340, 130, 520, 110, 700], [360, 700], [360, 200]], p.hood2);
      dots(g, 0, 210, 130, 480, 15, p.hood2, function (u) { return u * .95; }); brush(g, [0, 220, 4, 300, 2, 400, 0, 520], 8, INK, 1, 1);
    });
    [-1, 1].forEach(function (z) {
      var q = z > 0 ? PAD : flip(PAD); paint(g, q, z > 0 ? p.metal2 : p.metal, 9);
      brush(g, [z * 206, 206, z * 250, 206, z * 286, 236, z * 302, 290], 9, z > 0 ? p.metal : p.light); brush(g, [z * 250, 322, z * 276, 330, z * 304, 334, z * 328, 336], 6, INK, .5, .5); disc(g, z * 268, 262, 8, p.hood, 4);
    });
    /* status panel and badge */
    g.save(); g.translate(-152, 292); g.rotate(-.1); paint(g, [[-50, -32], [50, -32], [50, 32], [-50, 32]], '#120c24', 6); g.restore();
    g.save(); g.translate(140, 284); g.rotate(.1); paint(g, [[-40, -26], [40, -26], [40, 26], [-40, 26]], '#ffe600', 6); g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.moveTo(-22, -12); g.lineTo(-8, 0); g.lineTo(-22, 12); g.moveTo(2, 13); g.lineTo(22, 13); g.stroke(); g.restore();
    /* antennas, hood, ear pieces */
    [-1, 1].forEach(function (z) { g.beginPath(); g.moveTo(z * 178, 0); g.lineTo(z * 188, -78); g.strokeStyle = INK; g.lineWidth = 17; g.stroke(); g.strokeStyle = p.metal; g.lineWidth = 7; g.stroke(); });
    paint(g, HOOD, p.hood, 9);
    inside(g, HOOD, function () {
      paint(g, [[20, -250], [120, -190, 150, -60, 140, 40], [138, 120, 120, 180, 60, 240], [230, 240], [230, -250]], p.hood2); dots(g, 20, -220, 130, 440, 13, p.hood2, function (u) { return Math.max(0, u * 1.1 - .1); });
      brush(g, [-152, 60, -160, -70, -120, -190, -16, -220], 15, p.rim); brush(g, [-156, 90, -158, 120, -164, 150, -176, 178], 9, p.rim);
      brush(g, [0, -236, 5, -210, 4, -186, 0, -162], 7, INK, 1, 1); brush(g, [-140, 120, -120, 170, -80, 200, -30, 212], 6); brush(g, [140, 120, 120, 170, 80, 200, 30, 212], 6);
    });
    path(g, HOOD); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(); paint(g, HOLE, INK, 12); path(g, HOLE); g.strokeStyle = p.rim; g.lineWidth = 4; g.stroke();
    [-1, 1].forEach(function (z) { disc(g, z * 174, 10, 25, z > 0 ? p.metal2 : p.metal, 7, 33); disc(g, z * 174, 10, 11, p.hood2, 5, 16); });
    /* face plate */
    paint(g, FACE, p.metal, 8);
    inside(g, FACE, function () {
      paint(g, [[40, -140], [74, -60, 80, 60, 20, 170], [130, 170], [130, -140]], p.metal2); dots(g, -6, -130, 90, 300, 11, p.metal2, function (u) { return Math.max(0, u * 1.15 - .1); });
      paint(g, [[-130, -140], [-110, -96, -50, -106, 0, -106], [50, -106, 110, -96, 130, -140]], p.hood2); /* shadow of the hood */
      brush(g, [-92, 40, -90, 70, -80, 104, -62, 126], 9, p.light); brush(g, [-104, 66, -84, 72, -70, 80, -58, 98], 6, INK, .6); brush(g, [104, 66, 84, 72, 70, 80, 58, 98], 6, INK, .6);
      [[-74, 100], [74, 100]].forEach(function (q) { disc(g, q[0], q[1], 5, p.hood, 3); });
    });
    paint(g, VISOR, '#0a0718', 8); inside(g, VISOR, function () { paint(g, [[-70, -60], [-28, -60], [-62, 64], [-104, 64]], 'rgba(168,85,247,.22)'); paint(g, [[-16, -60], [-4, -60], [-38, 64], [-50, 64]], 'rgba(168,85,247,.22)'); });
    paint(g, [[-44, 82], [44, 82], [36, 134], [-36, 134]], '#0a0718', 6);
    /* the seven padlocks */
    for (i = 0; i < 7; i++) {
      a = Math.PI * (1.02 + i * .16); var x = Math.cos(a) * 250, y = Math.sin(a) * 250, on = i < stage;
      if (on) for (var k = 0; k < 10; k++) { var b = k / 10 * TAU; brush(g, [x + Math.cos(b) * 34, y + Math.sin(b) * 34, x + Math.cos(b) * 38, y + Math.sin(b) * 38, x + Math.cos(b) * 42, y + Math.sin(b) * 42, x + Math.cos(b) * 48, y + Math.sin(b) * 48], 6, '#22d3ee', 1); }
      disc(g, x, y, 25, on ? '#22d3ee' : '#1b1238', 6); g.save(); g.translate(x, y - 1); padlock(g, on, on ? INK : '#a48fe0'); g.restore();
    }
  }
  /* the parts of its face that move: visor lights, voice box, sensor, antennas */
  function features(g, p, lv, o, lx, ly, t, wink) {
    g.lineJoin = g.lineCap = 'round'; var i;
    g.save(); path(g, VISOR); g.clip();
    if (lv) { g.globalAlpha = .28; g.fillStyle = p.led; g.fillRect(-100, -60 + (t * 70) % 130, 200, 7); g.globalAlpha = 1; }
    [-1, 1].forEach(function (s) {
      var n = s > 0 ? Math.max(o, wink) : o, x = s * 43 + lx * 11, y = 3 + ly * 7, h = 5 + n * 25, q;
      if (n <= .05) { q = [[s * 43 - 25, 4], [s * 43 - 12, 15, s * 43 + 12, 15, s * 43 + 25, 4]]; g.beginPath(); g.moveTo(q[0][0], q[0][1]); g.bezierCurveTo.apply(g, q[1]); g.strokeStyle = p.led; g.globalAlpha = .25; g.lineWidth = 19; g.stroke(); g.globalAlpha = .65 + Math.sin(t * 1.6) * .3; g.lineWidth = 8; g.stroke(); g.globalAlpha = 1; return; }
      /* angry eyes slope down towards the nose */
      q = lv === 2 ? [[x - s * 25, y + 2], [x + s * 27, y - h], [x + s * 23, y + h * .55], [x - s * 14, y + h * .6]] : [[x - 21, y - h], [x + 21, y - h * (lv ? .8 : 1)], [x + 21, y + h], [x - 21, y + h]];
      path(g, q); g.strokeStyle = p.led; g.globalAlpha = .28; g.lineWidth = 20; g.stroke(); g.globalAlpha = 1; g.lineWidth = 7; g.stroke(); g.fillStyle = p.led; g.fill();
      if (n > .3) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + lx * 7, y + (lv === 2 ? 2 : ly * 5), 7, Math.min(h * .5, 11), 0, 0, TAU); g.fill(); }
    });
    g.restore();
    /* voice box */
    for (i = -3; i < 4; i++) { var v = lv ? 5 + Math.abs(Math.sin(t * (lv * 5) + i * 1.7)) * (lv === 2 ? 17 : 11) : 3 + (Math.sin(t * 1.6) + 1) * 2.2 * (1 - Math.abs(i) / 5); g.fillStyle = p.led; g.fillRect(i * 10 - 3, 108 - v, 6, v * 2); }
    disc(g, 0, -80, lv === 2 ? 14 + Math.sin(t * 9) * 2 : 11, lv === 2 ? '#fff' : lv ? p.led : '#6d28d9', 5); if (lv === 2) disc(g, 0, -80, 6, '#ff2438');
    [-1, 1].forEach(function (s) { disc(g, s * 189, -84, 11, Math.sin(t * (1.6 + lv * 4) + s) > 0 ? p.led : '#1b1238', 5); });
    for (i = 0; i < 6; i++) disc(g, -182 + (i % 3) * 30, 282 + (i > 2 ? 22 : 0) - (i % 3) * 3, 7, Math.sin(t * (2 + i * .7) + i * 9) > 0 ? (lv ? p.led : ['#22d3ee', '#ffe600', '#a855f7'][i % 3]) : '#2a1d4d', 3);
  }

  /* ── You: a hoodie, a laptop and a rock in the sky ── */
  function ghost(g, p, lv, t) {
    g.lineJoin = g.lineCap = 'round';
    paint(g, [[-104, 2], [-60, -10, 70, -12, 112, 0], [100, 30], [62, 44], [44, 92], [12, 70], [-18, 116], [-44, 58], [-84, 40]], '#6b55a8', 8); paint(g, [[112, 0], [100, 30], [62, 44], [44, 92], [12, 70], [-18, 116], [-12, 40], [30, 28], [50, 6]], '#33235f'); brush(g, [-60, 22, -40, 30, -30, 40, -34, 56], 5); brush(g, [60, 14, 50, 24, 40, 28, 36, 46], 5);
    /* laptop light */
    g.fillStyle = 'rgba(34,211,238,.4)'; g.beginPath(); g.moveTo(64, -10); g.lineTo(20, -120); g.lineTo(-30, -70); g.fill();
    paint(g, [[40, -6], [88, -6], [106, -50], [62, -50]], '#4a3a80', 6); disc(g, 78, -28, 5, '#22d3ee', 2);
    paint(g, [[-66, 2], [-84, -26, -30, -38, 0, -36], [40, -36, 74, -20, 58, 2]], '#7c3aed', 7); /* crossed legs */
    paint(g, [[-40, -14], [-56, -60, -34, -88, 0, -88], [34, -88, 50, -54, 38, -14], [14, -4, -20, -4, -40, -14]], '#ffe600', 7);
    paint(g, [[38, -14], [50, -54, 34, -88, 6, -88], [26, -60, 24, -30, 14, -8]], '#c98f00'); brush(g, [30, -64, 52, -52, 56, -34, 50, -18], 8, INK, .4);
    paint(g, [[-34, -84], [-46, -134, -22, -152, 4, -154], [40, -150, 50, -116, 34, -82], [14, -72, -14, -72, -34, -84]], '#ffe600', 7); paint(g, [[34, -82], [50, -116, 40, -150, 10, -153], [30, -130, 28, -100, 12, -78]], '#c98f00'); brush(g, [-30, -112, -32, -134, -16, -144, -2, -146], 6, '#fffbc2');
    paint(g, [[-30, -136], [-40, -172], [-10, -152]], '#ffe600', 6); paint(g, [[18, -150], [38, -170], [38, -132]], '#c98f00', 6); /* cat ears on the hood */
    g.strokeStyle = INK; g.lineWidth = 5; g.beginPath(); g.arc(-4, -46, 15, -1.1, 4.4); g.stroke();
    if (lv) { letter(g, lv > 1 ? '!!' : '!', 2, -206 + Math.sin(t * 12) * 3, lv > 1 ? 66 : 54, -.12, '#ffe600'); [[-58, -128, -.5], [58, -132, .6], [66, -104, .9]].slice(0, lv + 1).forEach(function (d) { g.save(); g.translate(d[0], d[1] + (t * 22) % 12); g.rotate(d[2]); paint(g, [[0, -12], [9, 0, 8, 10, 0, 10], [-8, 10, -9, 0, 0, -12]], '#22d3ee', 4); g.restore(); }); }
  }
  /* Kristal's flying eyes */
  function drone(g, t, lv, ax, ay) {
    var f = Math.sin(t * 26) * 16; g.lineJoin = g.lineCap = 'round'; [-1, 1].forEach(function (s) { paint(g, [[s * 22, -10], [s * 34, -34 + f, s * 64, -36 + f, s * 74, -20 + f], [s * 62, -8, s * 40, 0, s * 22, 2]], '#fffdf2', 5); });
    disc(g, 0, 0, 30, '#fffdf2', 6); var d = Math.hypot(ax, ay) || 1, x = ax / d * 11, y = ay / d * 11; disc(g, x, y, 15, ['#22d3ee', '#ffc800', '#ff2438'][lv], 4); disc(g, x, y, 6, INK); disc(g, x - 5, y - 6, 3.6, '#fff');
    paint(g, [[-31, -6], [-24, -34, 24, -34, 31, -6], [14, -18, -14, -18, -31, -6]], '#7c3aed', 5); if (lv) brush(g, [-18, -12, -8, -8, 8, -8, 18, -12], 5);
  }

  function scene(canvas) {
    var c = canvas.getContext('2d'), W, H, dpr, s, cx, cy, cache = {}, heat = 0, shown = 0, stage = 0, jolt = 0, quiet = false, paused = false, last = 0, mx = 0, my = .4, lx = 0, ly = 0, open = 0, px = 0, py = 0;
    function sheet(w, h) { var e = document.createElement('canvas'); e.width = Math.ceil(w * dpr); e.height = Math.ceil(h * dpr); var g = e.getContext('2d'); g.scale(dpr, dpr); return g; }
    function size() {
      if (!canvas.clientWidth || (W === canvas.clientWidth && H === canvas.clientHeight)) return;
      W = canvas.clientWidth; H = canvas.clientHeight; dpr = Math.min(devicePixelRatio || 1, 1.5); canvas.width = W * dpr; canvas.height = H * dpr; cache = {};
      var slim = W < 900 && W < H * 1.2; s = slim ? Math.min(H / 768, W / 600) : H / 768; cx = W * (slim ? .5 : .7); cy = slim ? Math.max(H * .28, 290 * s) : H * .41; draw(performance.now());
    }
    /* one endless strip of cloud */
    function bank(seed, col, r0, r1, hh) {
      var P = Math.ceil(W * 1.2 + 200), g = sheet(P, hh), r = rnd(seed), list = [], x = 0, q; while (x < P) { q = mix(r0, r1, r()) * s; list.push([x, r1 * s * 1.15 + (r() - .35) * r1 * s * .5, q, r()]); x += q * 1.15; }
      function all(f) { list.forEach(function (b) { [-P, 0, P].forEach(function (o) { f(b[0] + o, b[1], b[2], b[3]); }); }); }
      var top = r1 * s * 1.3; all(function (x, y, r) { disc(g, x, y, r + 4.5 * s, col[2]); }); all(function (x, y, r) { disc(g, x, y, r, col[1]); }); g.fillStyle = col[1]; g.fillRect(0, top, P, hh); all(function (x, y, r) { disc(g, x - r * .1, y - r * .04, r * .84, col[0]); }); all(function (x, y, r) { disc(g, x + r * .4, y + r * .75, r * .95, col[0]); }); g.fillStyle = col[0]; g.fillRect(0, top + r1 * s * .6, P, hh);
      dots(g, 0, top + r1 * s * .2, P, hh - top, 15 * s, col[1], function (u, v) { return Math.sin(Math.min(1, v) * Math.PI) * .7; });
      all(function (x, y, r, k) { if (k > .5) { g.strokeStyle = col[2]; g.lineWidth = 4 * s; g.lineCap = 'round'; g.beginPath(); for (var i = 0; i < 26; i++) { var a = 3.5 + i * .27, d = r * (.54 - i * .016); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } g.stroke(); } });
      return { cv: g.canvas, P: P, h: hh };
    }
    function layer(lv) {
      if (cache[lv]) return cache[lv]; var p = PAL[lv], g = sheet(W, H), b = sheet(W, H), r = rnd(31), i;
      dots(g, 0, H * .12, W, H * .9, 17 * s, p.dot, function (u, v) { return Math.min(.95, v * 1.15); });
      for (i = 0; i < 34; i++) { var x = r() * W, y = r() * H * .5, k = (4 + r() * 11) * s; paint(g, [[x, y - k], [x + k * .2, y - k * .2], [x + k, y], [x + k * .2, y + k * .2], [x, y + k], [x - k * .2, y + k * .2], [x - k, y], [x - k * .2, y - k * .2]], '#ffe600'); }
      b.translate(cx, cy); b.scale(s, s); giant(b, p, stage);
      return cache[lv] = { sky: g.canvas, body: b.canvas, banks: [bank(7, p.c1, 46, 96, 330 * s), bank(19, p.c2, 44, 88, 300 * s), bank(43, p.c3, 52, 112, 300 * s)] };
    }
    function drift(b, y, v, t) { var x = -((t * v * s) % b.P); c.drawImage(b.cv, x, y, b.P, b.h); if (x + b.P < W) c.drawImage(b.cv, x + b.P - 1, y, b.P, b.h); if (y + b.h < H) { c.fillStyle = b.low; c.fillRect(0, y + b.h - 1, W, H); } }
    function at(x, y, k, fn) { c.save(); c.translate(x, y); c.scale(k, k); fn(); c.restore(); }
    function draw(now) {
      var t = still ? 0 : now / 1000, i, p, L, lv, big = Math.max(W, H) * 1.5; shown += (heat - shown) * .07; jolt *= .9; if (still) shown = heat;
      lv = shown < 35 ? 0 : shown < 70 ? 1 : 2; p = PAL[lv]; L = layer(lv); [p.c1, p.c2, p.c3].forEach(function (q, i) { L.banks[i].low = q[0]; });
      var aim = shown < 4 ? 0 : Math.min(1, .16 + shown / 85), breath = Math.sin(t * .8) * 5 * s, gy, gx; open += (aim - open) * (still ? 1 : .1); lx += (mx - lx) * .12; ly += (my - ly) * .12;
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = p.sky; c.fillRect(0, 0, W, H); if (jolt > .05) c.translate((Math.random() - .5) * 46 * jolt, (Math.random() - .5) * 34 * jolt);
      burst(c, cx, cy, big, 18, t * (lv === 2 ? .12 : .025), p.ray); c.drawImage(L.sky, 0, 0, W, H);
      var base = cy + 300 * s; drift(L.banks[0], base - 130 * s, 5, t); c.drawImage(L.body, 0, breath, W, H);
      var blink = open > .1 && Math.sin(t * 1.3) > .992 ? .04 : open, peek = lv === 0 && shown < 4 && Math.sin(t * .42) > .93 ? .4 : 0;
      at(cx, cy + breath, s, function () { features(c, p, lv, blink, lx, ly, t, peek); });
      if (lv === 0 && shown < 4) for (i = 0; i < 3; i++) { var z = still ? (i + 1) / 3.4 : (t * .22 + i / 3) % 1; c.globalAlpha = Math.min(1, (1 - z) * 4, z * 8); letter(c, 'Z', cx + (138 + z * 150 + Math.sin(z * 8) * 14) * s, cy - (70 + z * 190) * s, (26 + z * 54) * s, .25 - z * .4, '#fffdf2'); c.globalAlpha = 1; }
      else letter(c, lv === 2 ? '!!' : lv ? '?!' : '?', Math.min(W - 62 * s, cx + 322 * s), cy - 165 * s + Math.sin(t * 9) * 3 * s, (lv ? 104 : 78) * s, .16, '#ffe600');
      drift(L.banks[1], base - 34 * s, 13, t);
      gx = W * (W < 900 ? .82 : .475); gy = (W < 900 ? base - 20 * s : H * .8) + Math.sin(t * 1.1) * 7 * s;
      if (lv === 2) { /* searchlight */ var ox = cx, oy = cy - 80 * s + breath, tx = (px || gx) + Math.sin(t * 2.1) * 50 * s, ty = (py || gy) + Math.cos(t * 1.7) * 40 * s, an = Math.atan2(ty - oy, tx - ox), w = .055; c.lineJoin = 'round'; [[w + .012, INK], [w, '#ff2438'], [w * .45, '#ffd9dc']].forEach(function (q) { c.fillStyle = q[1]; c.beginPath(); c.moveTo(ox, oy); c.lineTo(ox + Math.cos(an - q[0]) * big, oy + Math.sin(an - q[0]) * big); c.lineTo(ox + Math.cos(an + q[0]) * big, oy + Math.sin(an + q[0]) * big); c.fill(); }); disc(c, ox, oy, 17 * s, '#fffdf2', 5 * s); }
      [[-.31, .16, .62], [.4, .52, .8], [-.28, .45, .7], [.36, .1, .66], [-.4, .33, .5]].slice(0, 1 + lv * 2).forEach(function (d, i) { var x = cx + d[0] * Math.min(W, H * 1.6) + Math.sin(t * .5 + i * 2) * 26 * s, y = d[1] * H + Math.cos(t * .8 + i * 3) * 16 * s; at(x, y, s * d[2], function () { drone(c, t + i, lv, gx - x, gy - y); }); });
      at(gx, gy, s * .86, function () { c.rotate(Math.sin(t * .9) * .025); ghost(c, p, lv, t); });
      drift(L.banks[2], Math.max(base + 60 * s, W < 900 ? 0 : H * .865), 26, t);
      if (jolt > .08) { c.globalAlpha = Math.min(1, jolt); speed(c, cx, cy, Math.min(W, H) * .42, big, 90, INK, Math.random); speed(c, cx, cy, Math.min(W, H) * .5, big, 50, '#fffdf2', Math.random); c.globalAlpha = 1; }
    }
    function loop(now) { requestAnimationFrame(loop); if (paused || document.hidden || now - last < (quiet && jolt < .05 ? 70 : 30)) return; last = now; if (W) draw(now); }
    if (window.ResizeObserver) new ResizeObserver(size).observe(canvas); else addEventListener('resize', size);
    addEventListener('pointermove', function (e) { var b = canvas.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; mx = Math.max(-1, Math.min(1, (px - cx) / (W * .4))); my = Math.max(-1, Math.min(1, (py - cy) / (H * .4))); });
    if (document.fonts && document.fonts.load) document.fonts.load('40px Bangers', 'Z!?').then(function () { if (still && W) draw(0); }, function () {});
    size(); if (!still) requestAnimationFrame(loop);
    return {
      heat: function (h) { heat = h; if (still && W) draw(0); }, kick: function (n) { if (!still) jolt = n; }, quiet: function (q) { quiet = q; }, pause: function (v) { paused = v; },
      stage: function (n) { if (n !== stage) { stage = n; cache = {}; if (still && W) draw(0); } }
    };
  }

  /* ── Portraits, on a 100 by 100 panel ── */
  var MOOD = [{ bg: '#7c3aed', ray: '#9b5cf8', dot: '#4c1d95', skin: '#ffe3cf', shade: '#e59a94', eye: '#12b5d4', shine: '#c084fc' }, { bg: '#ffe600', ray: '#fff27a', dot: '#e0a800', skin: '#ffdcb8', shade: '#e88a5c', eye: '#e09a00', shine: '#ffe600' }, { bg: '#e0142a', ray: '#ff3b4a', dot: '#7d0018', skin: '#ffc9b5', shade: '#d4475c', eye: '#f0101c', shine: '#ff5a6e' }];
  function panel100(cv) { cv.width = cv.height = 224; var g = cv.getContext('2d'); g.scale(2.24, 2.24); g.lineCap = g.lineJoin = 'round'; return g; }
  function portrait(cv, who, mood, talk) {
    var g = panel100(cv), m = MOOD[mood];
    if (who === 'koan') {
      g.fillStyle = '#0e7490'; g.fillRect(0, 0, 100, 100); burst(g, 50, 48, 90, 12, .1, '#1596b5'); dots(g, 0, 50, 100, 50, 6, '#07384a', function (u, v) { return v; });
      var hood = [[-4, 104], [4, 80, 24, 78, 24, 58], [18, 24, 34, 6, 52, 5], [72, 8, 82, 28, 77, 58], [78, 78, 96, 80, 104, 104]]; paint(g, hood, '#33266e', 3.2); paint(g, [[104, 104], [96, 80, 78, 78, 77, 58], [82, 28, 72, 8, 56, 6], [72, 26, 70, 60, 68, 70], [72, 84, 80, 90, 82, 104]], '#1c1445'); brush(g, [26, 50, 24, 26, 36, 12, 48, 10], 3.4, '#a796ff');
      paint(g, [[50, 20], [66, 22, 70, 44, 66, 60], [62, 74, 56, 80, 50, 81], [44, 80, 37, 74, 34, 60], [30, 44, 34, 22, 50, 20]], INK, 2.4); brush(g, [30, 84, 40, 92, 60, 92, 70, 84], 3);
      g.strokeStyle = '#ffe600'; g.lineWidth = 4.2; g.beginPath(); g.arc(50, 48, 11, -1.1, 4.3); g.stroke(); g.lineWidth = 1.4; g.beginPath(); g.arc(50, 48, 14.4, -.6, 2.2); g.stroke(); return;
    }
    g.fillStyle = m.bg; g.fillRect(0, 0, 100, 100); burst(g, 50, 46, 90, mood === 2 ? 22 : 14, .13, m.ray); dots(g, 0, 40, 100, 62, 6, m.dot, function (u, v) { return v * 1.05; }); if (mood === 2) speed(g, 50, 46, 44, 90, 46, INK, rnd(12));
    /* hair behind, neck, jacket */
    paint(g, [[16, 78], [10, 40, 22, 6, 51, 6], [80, 6, 90, 40, 84, 78], [76, 84, 70, 76, 66, 80], [34, 80], [30, 76, 24, 84, 16, 78]], '#241b45', 3);
    paint(g, [[41, 66], [41, 88], [59, 88], [59, 66]], m.shade, 2.4); paint(g, [[-3, 104], [4, 88, 26, 88, 38, 80], [50, 92], [62, 80], [74, 88, 96, 88, 103, 104]], '#33295c', 3); paint(g, [[38, 78], [36, 90], [50, 98], [64, 90], [62, 78], [50, 90]], '#4d4085', 2.4); brush(g, [8, 94, 16, 91, 24, 91, 32, 88], 2.2, m.shine);
    /* face */
    var F = [[28, 40], [28, 58, 34, 68, 50, 80], [66, 68, 72, 58, 72, 40], [70, 18, 30, 18, 28, 40]]; paint(g, F, m.skin, 2.8);
    inside(g, F, function () { paint(g, [[74, 30], [66, 46, 70, 60, 48, 82], [80, 84]], m.shade); paint(g, [[26, 24], [26, 42], [38, 37], [50, 42], [62, 37], [74, 44], [74, 20]], m.shade); dots(g, 52, 52, 18, 26, 3.4, m.shade, function (u, v) { return u * 1.1; }); });
    /* eyes */
    [[39.5, -1], [60.5, 1]].forEach(function (e) {
      var z = e[1], o = [4.2, 6.6, 7.2][mood], k; g.save(); g.translate(e[0], 51); g.scale(z, 1);
      var E = [[-7.4, 1], [-6, -o * 1.3, 4, -o * 1.4, 8.6, -2], [7, 6.4, -4, 7, -7.4, 1]]; paint(g, E, '#fffdf8');
      inside(g, E, function () { k = mood === 2 ? 3.9 : 4.9; disc(g, .2, .2, k, m.eye, 1.1, k * 1.2); disc(g, .2, .2, mood === 2 ? 1.1 : 2.2, INK, 0, mood === 2 ? 1.4 : 2.9); disc(g, -1.6 * z, -2, 1.5, '#fff'); disc(g, 1.8 * z, 2.4, .8, '#fff'); });
      brush(g, [-8, 1.6, -6, -o * 1.42, 4, -o * 1.5, 9.8, -3.4], 3.5, INK, .3, .6); brush(g, [8, -2, 9.6, -3, 10.8, -4.4, 11.6, -6.4], 2, INK, 1); brush(g, [-4, 4.4, -1, 5.6, 4, 5, 7, 1.4], 1.3);
      if (mood === 2) brush(g, [-8, -6, -2, -8.6, 5, -12, 11, -15], 3.6, INK, .6); else if (mood === 1 && z > 0) brush(g, [-7, -13, -1, -18, 6, -18, 10, -13], 2.6, INK, .4); else brush(g, [-7, -9, -1, -11.5, 6, -12, 10, -9], 2.5, INK, .4); g.restore();
    });
    disc(g, 33.6, 60, .9, INK); brush(g, [51, 58, 52.4, 60, 52, 61.5, 50, 61.6], 1.6);
    if (mood === 2) { var G = [[41, 65.4], [46, 68, 54, 68, 60, 64.6], [58.5, 71.5, 54, 73.8, 50.4, 73.8], [46.6, 73.8, 42.6, 71.5, 41, 65.4]]; paint(g, G, '#fffdf8', 1.9); inside(g, G, function () { g.strokeStyle = INK; g.lineWidth = .9; g.beginPath(); for (var i = 41; i < 62; i += 3.6) { g.moveTo(i, 63); g.lineTo(mix(i, 50, .12), 77); } g.stroke(); }); }
    else if (talk) { paint(g, [[45, 67], [48, 66, 53, 66, 56, 66.6], [55, 73, 47, 73, 45, 67]], '#7c1230', 1.5); disc(g, 50.4, 70.4, 2.2, '#ff6f86', 0, 1.1); }
    else brush(g, mood ? [45, 69, 49, 70.6, 53, 70, 57, 66.4] : [45.5, 69, 48, 68, 53, 68, 55.5, 69.4], 1.9, INK, .3, .3);
    /* fringe and side locks */
    paint(g, [[24, 66], [17, 34, 30, 9, 52, 9], [76, 9, 84, 36, 77, 68], [72, 58, 73, 46, 70, 35], [66, 42], [62, 31], [56, 44], [50, 31], [43, 43], [39, 31], [33, 43], [31, 36], [28, 46, 29, 58, 24, 66]], '#241b45', 2.8);
    [[30, 27, 38, 17, 46, 16, 54, 16], [58, 17, 66, 19, 71, 25, 73, 32], [35, 29, 40, 23, 46, 21, 50, 21]].forEach(function (q) { brush(g, q, 3.2, m.shine); }); brush(g, [25, 40, 23, 48, 24, 54, 25, 58], 2.2, m.shine);
    /* headset */
    g.strokeStyle = INK; g.lineWidth = 6.4; g.beginPath(); g.moveTo(19, 47); g.bezierCurveTo(17, -5, 85, -5, 82, 47); g.stroke(); g.strokeStyle = '#fffdf2'; g.lineWidth = 2.8; g.stroke();
    [[19.5, 0], [81.5, 1]].forEach(function (q) { disc(g, q[0], 52, 6, '#fffdf2', 2.4, 10); disc(g, q[0], 52, 3, m.eye, 1.6, 5.6); }); g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.moveTo(80, 62); g.bezierCurveTo(78, 76, 70, 76, 63, 73); g.stroke(); disc(g, 62, 72.6, 2.6, m.eye, 1.5);
  }

  /* ── The big alarm: her eyes, across the whole page ── */
  var kept = [];
  function eyes(cv, lv) { if (!kept[lv]) stare(kept[lv] = document.createElement('canvas'), lv); if (cv) { cv.width = 1600; cv.height = 380; cv.getContext('2d').drawImage(kept[lv], 0, 0); } }
  function stare(cv, lv) {
    cv.width = 1600; cv.height = 380; var g = cv.getContext('2d'), q = rnd(17), skin = lv ? '#ff9c84' : '#ffd29c', shade = lv ? '#c9183c' : '#f0802c', col = lv ? '#f0101c' : '#ffa000', i; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = skin; g.fillRect(0, 0, 1600, 380); paint(g, [[800, 40], [760, 180, 700, 260, 770, 380], [880, 380], [900, 300, 850, 200, 860, 60]], shade); dots(g, 0, 0, 1600, 190, 22, shade, function (u, v) { return 1.15 - v * 1.1; }); dots(g, 0, 300, 1600, 90, 22, shade, function (u, v) { return v; }); brush(g, [846, 250, 900, 300, 880, 350, 830, 352], 13);
    [[430, 1], [1170, -1]].forEach(function (e) {
      var o = lv ? 118 : 96, E = [[-230, -26], [-150, -o * 1.35, 90, -o * 1.2, 226, 52], [120, 118, -120, 122, -230, -26]]; g.save(); g.translate(e[0], 214); g.scale(e[1], 1);
      paint(g, [[-262, -46], [-150, -190, 110, -170, 250, 40], [226, 60], [100, -90, -140, -100, -262, -46]], shade); paint(g, E, '#fffdf2');
      inside(g, E, function () {
        if (lv) for (i = 0; i < 16; i++) { var z = i % 2 ? 1 : -1, y = (i - 8) * 11; brush(g, [z * 235, 20 + y * .4, z * 190, y + 18, z * 160, y - 8, z * (118 + q() * 26), y + 6], 6, '#e8304a', 1); }
        disc(g, 6, -8, 88, col, 13); for (i = 0; i < 30; i++) { var a = i / 30 * TAU; brush(g, [6 + Math.cos(a) * 80, -8 + Math.sin(a) * 80, 6 + Math.cos(a) * 70, -8 + Math.sin(a) * 70, 6 + Math.cos(a) * 60, -8 + Math.sin(a) * 60, 6 + Math.cos(a) * (40 + q() * 14), -8 + Math.sin(a) * 48], 9, lv ? '#7c0620' : '#b84a00', 1); }
        disc(g, 6, -8, lv ? 20 : 34, INK); disc(g, 6 - 34 * e[1], -42, 21, '#fff'); disc(g, 6 + 36 * e[1], 26, 10, '#fff'); g.fillStyle = 'rgba(21,15,36,.42)'; path(g, [[-240, -30], [-150, -o * 1.35 + 34, 90, -o * 1.2 + 34, 236, 62], [240, -160], [-240, -160]]); g.fill();
      });
      brush(g, [-262, -14, -150, -o * 1.45, 90, -o * 1.32, 240, 64], 44, INK, .4, .3); brush(g, [-200, 12, -110, 124, 110, 122, 218, 60], 13); [[-236, -44, 0], [-206, -70, 10], [-172, -92, 18]].forEach(function (k) { brush(g, [k[0], k[1], k[0] - 20, k[1] - 10, k[0] - 42, k[1] - 20, k[0] - 62, k[1] - 44 - k[2]], 20, INK, 1); });
      brush(g, lv ? [-300, -150, -120, -196, 120, -150, 290, -14] : [-300, -130, -140, -206, 100, -190, 270, -90], lv ? 64 : 52, INK, .3, .55); g.restore();
    });
    brush(g, [770, 60, 786, 90, 788, 110, 780, 140], 12); brush(g, [832, 60, 818, 90, 816, 110, 824, 140], 12);
    [[-20, 250, 230], [1620, -270, 220], [140, 130, 120], [1500, -120, 130]].forEach(function (k) { paint(g, [[k[0], -20], [k[0] + k[1] * .7, -20], [k[0] + k[1] * .5, 100, k[0] + k[1] * .2, 200, k[0] + k[1] * .1, 160 + k[2]]], '#241b45', 9); }); /* hair */
    speed(g, 800, 190, 760, 1400, 120, INK, q);
  }

  FX.pens = { INK: INK, PAL: PAL, rnd: rnd, brush: brush, paint: paint, disc: disc, dots: dots, burst: burst, speed: speed, letter: letter, giant: giant, features: features };
  FX.scene = scene; FX.portrait = portrait; FX.eyes = eyes;
})();

/* BUDA-SYS CYBERSPACE — one comic scene for each way of being caught. Load after comic.js.
   Every scene is drawn around 0,0 inside a 360 by 360 square, so it works as a wide panel, a tall one or a corner notice.
   t: seconds since it opened. k: 0 to 1 while the action slams in. */
(function () {
  'use strict';
  var FX = window.BudaFx, P = FX.pens, TAU = Math.PI * 2, INK = P.INK, paint = P.paint, disc = P.disc, brush = P.brush, letter = P.letter;
  var Y = '#ffe600', V = '#a855f7', V2 = '#4c1d95', C = '#22d3ee', R = '#ff2438', R2 = '#8f0015', W = '#fffdf2', M = '#c3bbe4', M2 = '#7467a6', D = '#120c24', G = '#39e27d', O = '#ff9d00';

  /* ── Props ── */
  function box(g, x, y, w, h, fill, lw) { paint(g, [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, lw === undefined ? 7 : lw); }
  function at(g, x, y, a, z, fn) { g.save(); g.translate(x, y); g.rotate(a); g.scale(z, z); fn(); g.restore(); }
  function line(g, pts, col, w) { g.beginPath(); pts.forEach(function (q, i) { if (i) g.lineTo(q[0], q[1]); else g.moveTo(q[0], q[1]); }); g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
  function rope(g, pts, col, w) { line(g, pts, INK, w + 9); line(g, pts, col, w); }
  function star(g, x, y, r, n, fill, lw) { var q = []; for (var i = 0; i < n * 2; i++) { var a = i / n * Math.PI, d = i % 2 ? r * .62 : r; q.push([x + Math.cos(a) * d, y + Math.sin(a) * d]); } paint(g, q, fill, lw); }
  function eye(g, x, y, r, col, lx, ly) { paint(g, [[x - r, y], [x - r * .5, y - r * .9, x + r * .5, y - r * .9, x + r, y], [x + r * .5, y + r * .9, x - r * .5, y + r * .9, x - r, y]], W, 6); disc(g, x + (lx || 0), y + (ly || 0), r * .42, col, 5); disc(g, x + (lx || 0), y + (ly || 0), r * .16, INK); }
  function bird(g, t, col) { /* the canary that sings */
    var b = Math.abs(Math.sin(t * 16)) * 16;
    paint(g, [[-92, 66], [-40, 18], [-30, 60]], O, 6); paint(g, [[0, 92], [-86, 84, -78, -20, -22, -50], [-30, -116, 70, -120, 66, -46], [100, 10, 80, 92, 0, 92]], col, 8); brush(g, [-50, 40, -40, 72, 10, 70, 22, 22], 10, INK, .3);
    paint(g, [[60, -66], [116, -70 - b], [66, -50]], O, 6); paint(g, [[62, -48], [108, -38 + b], [58, -32]], O, 6); disc(g, 32, -66, 9, INK); disc(g, 29, -69, 3, W); brush(g, [12, -86, 24, -92, 38, -90, 50, -80], 8);
    brush(g, [-14, 92, -14, 106, -18, 114, -30, 122], 9, INK, 1, 1); brush(g, [26, 92, 26, 106, 22, 114, 10, 122], 9, INK, 1, 1);
  }
  function sheet(g, x, y, a, z, fill, mark) {
    at(g, x, y, a, z, function () { paint(g, [[-50, -66], [22, -66], [50, -38], [50, 66], [-50, 66]], fill, 7); paint(g, [[22, -66], [22, -38], [50, -38]], M2, 5); [-16, 4, 24, 44].forEach(function (q, i) { line(g, [[-32, q], [i === 3 ? 6 : 32, q]], INK, 6); }); if (mark) letter(g, mark, 0, 10, 92, 0, R); });
  }
  function claw(g, y, o, col) { /* robot pincers, o: 0 shut to 1 open */
    rope(g, [[0, -230], [0, y - 70]], M2, 26);
    [-1, 1].forEach(function (z) { paint(g, [[0, y - 60], [z * (56 + o * 50), y - 74, z * (100 + o * 60), y - 10, z * (74 + o * 60), y + 46], [z * (58 + o * 40), y + 64], [z * (70 + o * 40), y, z * (44 + o * 34), y - 22, 0, y - 24]], z > 0 ? M2 : M, 7); }); disc(g, 0, y - 56, 28, col, 7);
  }
  function ticket(g, col) { paint(g, [[-120, -60], [120, -60], [120, -18], [98, -14, 98, 14, 120, 18], [120, 60], [-120, 60], [-120, 18], [-98, 14, -98, -14, -120, -18]], col, 8); g.setLineDash([9, 12]); line(g, [[58, -52], [58, 52]], INK, 5); g.setLineDash([]); }
  function bricks(g, hole) { for (var j = -4; j < 4; j++) for (var i = -11; i < 11; i++) { var x = i * 74 + (j & 1) * 37, y = j * 46; if (Math.hypot(x + 35, y + 22) > hole) box(g, x, y, 70, 42, (i * 7 + j * 3) % 4 ? V2 : '#6d28d9', 5); } }
  function hand(g, col) {
    [[-74, -62, -.28, 78], [-34, -90, -.1, 96], [10, -92, .06, 98], [52, -72, .2, 84]].forEach(function (f) { at(g, f[0], f[1] + 50, f[2], 1, function () { box(g, -18, -f[3], 36, f[3] + 20, col); line(g, [[-17, -f[3] * .45], [17, -f[3] * .45]], INK, 5); }); });
    at(g, 78, 40, .9, 1, function () { box(g, -18, -76, 36, 90, M2); }); paint(g, [[-92, -30], [70, -30], [84, 60], [50, 120], [-60, 120], [-96, 60]], col, 8); disc(g, -8, 40, 32, D, 7);
  }
  function halfToken(g, z) { paint(g, [[0, -140], [z * 186, -140, z * 186, 140, 0, 140], [z * 22, 84], [z * -14, 40], [z * 18, -20], [z * -12, -76]], z > 0 ? O : Y, 10); brush(g, [z * 52, -94, z * 124, -50, z * 124, 50, z * 52, 94], 9, INK, .3, .3); letter(g, z > 0 ? 'T' : 'JW', z * 66, 2, 66, 0, W); }

  /* ── Scenes. bg: colour, rays, dots. w: what the panel shouts ── */
  var S = {
    canary: { bg: [V2, '#6d28d9', '#2c0f63'], w: 'TWEEET!', d: function (g, t, k) {
      sheet(g, -60, 62, -.35, 1.15, W); at(g, 10, 10 - k * 24 + Math.sin(t * 22) * 4, 0, .6 + k * .5, function () { bird(g, t, Y); });
      [0, 1].forEach(function (i) { g.strokeStyle = W; g.lineWidth = 8; g.beginPath(); g.arc(112, -60, 20 + (t * 60 + i * 24) % 48, -.6, .6); g.stroke(); });
    } },
    alarm: { bg: ['#b3122a', '#d91c36', '#5f0012'], w: 'RIIING!', d: function (g, t, k) { [-1, 1, 0].forEach(function (z) { at(g, z * 104, z ? 34 : -24, Math.sin(t * 24 + z) * .09, (z ? .6 : .9) * k + .05, function () { if (z < 0) g.scale(-1, 1); bird(g, t + z, z ? W : Y); }); }); } },
    badge: { bg: ['#0e7490', '#1596b5', '#07384a'], w: 'BEEP!', d: function (g, t, k) {
      rope(g, [[-60, -230], [0, -110], [60, -230]], V, 14); at(g, 0, 20, Math.sin(t * 5) * .12 * (2 - k), 1, function () {
        box(g, -92, -124, 184, 260, W, 9); box(g, -92, -124, 184, 40, V); box(g, -66, -68, 132, 112, C, 6); at(g, -6, -8, 0, .46, function () { bird(g, t, Y); }); line(g, [[-64, 72], [64, 72]], INK, 9); line(g, [[-64, 98], [24, 98]], INK, 9);
        at(g, 0, 76, -.28, 1.7 - k * .7, function () { box(g, -84, -28, 168, 56, R); letter(g, 'FAKE', 0, 2, 44, 0, W); });
      });
    } },
    tool: { bg: ['#7a5c00', '#a88000', '#3d2d00'], w: 'WANTED!', d: function (g, t, k) {
      at(g, 0, 0, -.06 + (1 - k) * .5, 1, function () {
        box(g, -116, -164, 232, 328, '#f1dfae', 9); letter(g, 'WANTED', 0, -124, 54, 0, R); box(g, -84, -88, 168, 164, V2, 6); paint(g, [[-56, 76], [-74, -10, -50, -56, -46, -76], [-20, -54], [20, -54], [46, -76], [50, -56, 74, -10, 56, 76]], INK, 5);
        paint(g, [[-38, 10], [-6, 20], [-34, 30]], Y); paint(g, [[38, 10], [6, 20], [34, 30]], Y); letter(g, '$45000', 0, 120, 48, 0, Y); [[-100, -150], [100, -150]].forEach(function (q) { disc(g, q[0], q[1], 9, R, 5); });
      });
    } },
    trap: { bg: ['#14532d', '#1b7a41', '#062512'], w: 'SNAP!', d: function (g, t, k) {
      var o = 1 - k; box(g, -42, 20, 84, 70, Y); letter(g, '>_', 0, 56, 44, 0, W);
      [-1, 1].forEach(function (z) { at(g, z * 14, 110, z * (o * 1.15 + .06), 1, function () { paint(g, [[0, 24], [z * 170, 20, z * 168, -150, z * 18, -214], [z * 24, -170], [z * 110, -110, z * 110, -30, 0, -24]], z > 0 ? M2 : M, 9); for (var i = 0; i < 4; i++) paint(g, [[z * (86 - i * 14), -46 - i * 32], [z * (28 - i * 8), -56 - i * 28], [z * (80 - i * 15), -76 - i * 28]], W, 5); }); });
      disc(g, 0, 122, 30, R, 8);
    } },
    sweep: { bg: ['#0b3b52', '#10587a', '#04202e'], w: 'SCAN!', d: function (g, t, k) {
      [-118, 118, 0].forEach(function (x) { sheet(g, x, x ? 20 : -10, x * .0008, x ? .95 : 1.1 + k * .25, x ? W : '#ffb3bb', x ? '' : '?'); });
      var y = Math.sin(t * 3.4) * 130; g.globalAlpha = .35; box(g, -800, y - 26, 1600, 52, C, 0); g.globalAlpha = 1; box(g, -800, y - 4, 1600, 8, W, 0);
    } },
    crash: { bg: ['#1d4ed8', '#2f63f0', '#0d2a80'], w: 'CRASH!', d: function (g, t, k) {
      for (var i = 4; i >= 0; i--) at(g, (2 - i) * 22 * k, (2 - i) * 20 * k, 0, 1, function () { box(g, -112, -88, 224, 176, W); box(g, -112, -88, 224, 34, i ? M2 : R, 6); });
      at(g, 44 * k, 40 * k, 0, 1, function () { [-44, 44].forEach(function (x) { line(g, [[x - 12, -24], [x + 12, 0]], INK, 8); line(g, [[x + 12, -24], [x - 12, 0]], INK, 8); }); brush(g, [-46, 60, -20, 24, 20, 24, 46, 60], 12, INK, .5, .5); });
    } },
    pipe: { bg: ['#0f5f4a', '#14806a', '#063026'], w: 'PSSSH!', d: function (g, t, k) {
      [[-820, 0], [40, 1]].forEach(function (q) { box(g, q[0], -44, 780, 88, M2, 9); box(g, q[0], -36, 780, 22, M, 0); box(g, q[1] ? 40 : -84, -62, 44, 124, M, 8); });
      for (var i = 0; i < 9; i++) { var z = (t * 1.5 + i / 9) % 1, a = -2.3 + i * .18; disc(g, Math.cos(a) * z * 190 * k, -20 + Math.sin(a) * z * 150, 12 + z * 26, i % 2 ? W : C, 5); } star(g, 0, 8, 58, 9, Y, 7); letter(g, '!', 0, 10, 70, 0, R);
    } },
    beat: { bg: ['#4a044e', '#701a75', '#24002a'], w: 'BIP BIP!', d: function (g, t) {
      box(g, -160, -116, 320, 232, D, 10); g.save(); g.beginPath(); g.rect(-154, -110, 308, 220); g.clip(); var q = []; for (var x = -160; x <= 160; x += 4) { var m = (((x + t * 130) % 107) + 107) % 107; q.push([x, m < 8 ? -m * 9 : m < 20 ? -72 + (m - 8) * 11 : m < 28 ? 60 - (m - 20) * 7.5 : 0]); } line(g, q, G, 9); g.restore();
      at(g, 108, -96, 0, 1 + Math.abs(Math.sin(t * 8)) * .2, function () { paint(g, [[0, 44], [-80, -8, -44, -62, 0, -22], [44, -62, 80, -8, 0, 44]], R); });
    } },
    out: { bg: ['#052e2b', '#0b4a45', '#021614'], w: 'PING!', d: function (g, t) {
      [160, 112, 62].forEach(function (r) { disc(g, 0, 0, r, r === 112 ? '#0c5a45' : '#08402f', 6); }); line(g, [[-160, 0], [160, 0]], G, 3); line(g, [[0, -160], [0, 160]], G, 3); g.globalAlpha = .5; g.fillStyle = G; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 157, t * 3 - .9, t * 3); g.fill(); g.globalAlpha = 1;
      star(g, 76, -62, 34 + Math.abs(Math.sin(t * 7)) * 14, 8, Y, 6); disc(g, 76, -62, 11, R, 4);
    } },
    sudo: { bg: ['#9a3412', '#c2410c', '#4a1604'], w: 'STOP!', d: function (g, t, k) { at(g, 0, 18, 0, .5 + k * .5, function () { hand(g, M); letter(g, '#', -8, 42, 42, 0, R); }); } },
    su: { bg: ['#3b0764', '#5b1394', '#1b0030'], w: 'CRACK!', d: function (g, t, k) {
      [-1, 1].forEach(function (z) { at(g, z * k * 22, k * 4, z * k * .16, 1, function () { paint(g, [[0, -140], [z * 80, -140, z * 120, -80, z * 112, 0], [z * 100, 90, z * 50, 140, 0, 150], [14, 90], [-10, 40], [12, -20], [-8, -80]], z > 0 ? M : W, 9); paint(g, [[z * 28, -22], [z * 50, -54, z * 80, -50, z * 92, -20], [z * 70, -8, z * 46, -8, z * 28, -22]], INK); brush(g, [z * 18, 84, z * 40, 92, z * 64, 76, z * 72, 56], 12, INK, .6); }); });
    } },
    egress: { bg: ['#7f1d1d', '#a52323', '#3d0808'], w: 'CLANG!', d: function (g, t, k) {
      at(g, 0, 10, -.2 + Math.sin(t * 20) * .03, 1.1, function () { paint(g, [[-120, 10], [96, -70], [20, 80], [-8, 26]], W, 8); paint(g, [[96, -70], [-8, 26], [-30, 74], [-48, 24]], C, 6); });
      var y = (k - 1) * 320; for (var i = -2; i < 3; i++) box(g, i * 66 - 12, y - 200, 24, 340, i % 2 ? M : M2); box(g, -168, y - 130, 336, 26, M2); box(g, -168, y + 90, 336, 26, M2);
    } },
    path: { bg: ['#5a3a12', '#7d5420', '#2c1b06'], w: 'TAP TAP!', d: function (g, t) {
      for (var i = 0; i < 6 && t * 7 >= i; i++) at(g, -230 + i * 70, 116 - i * 34 + (i % 2 ? 30 : -18), 1.1, .85, function () { paint(g, [[-22, 20], [-34, -40, -20, -64, 4, -62], [30, -58, 30, -20, 18, 20]], Y, 6); paint(g, [[-20, 32], [16, 32], [14, 62, -16, 64, -20, 32]], Y, 6); });
      rope(g, [[112, 4], [154, 70]], V, 22); disc(g, 66, -50, 70, 'rgba(34,211,238,.35)'); g.strokeStyle = INK; g.lineWidth = 24; g.stroke(); g.strokeStyle = M; g.lineWidth = 12; g.stroke();
    } },
    wall: { bg: ['#1e1b4b', '#312e81', '#0d0b26'], w: 'BONK!', d: function (g, t, k) { bricks(g, 62 * k); star(g, 0, 0, 100 * k + 10, 11, O, 8); letter(g, '../', 0, 4, 96, Math.sin(t * 16) * .06, W); } },
    token: { bg: ['#155e75', '#1a7f9c', '#08303d'], w: 'CLINK!', d: function (g, t, k) {
      [-1, 1].forEach(function (z) { at(g, z * k * 18, k * 4, z * k * .16, .95, function () { halfToken(g, z); }); }); for (var i = 0; i < 5; i++) { var z = (t * .9 + i / 5) % 1; disc(g, (i - 2) * 36 * (1 + z), -20 - z * 90 + z * z * 190, 7, Y, 4); }
    } },
    shell: { bg: ['#500724', '#831843', '#2a0212'], w: 'GRAB!', d: function (g, t, k) {
      [['$', -126, 96, -.3], ['|', 130, 88, .3], ['&', -140, -60, .2], ['>', 140, -70, -.2]].forEach(function (q) { letter(g, q[0], q[1], q[2] + Math.sin(t * 5 + q[1]) * 8, 74, q[3], V); }); letter(g, ';', 0, 70 - k * 14, 200, Math.sin(t * 18) * .07, Y); claw(g, -120 + k * 90, 1 - k, R);
    } },
    login: { bg: ['#334155', '#475569', '#172033'], w: 'BZZZT!', d: function (g, t) { box(g, -112, -164, 224, 328, M2, 10); box(g, -88, -140, 176, 64, '#3b0710'); letter(g, 'X X X', 0, -106, 50, 0, Math.sin(t * 18) > -.3 ? R : '#7d1420'); for (var i = 0; i < 9; i++) box(g, -84 + (i % 3) * 60, -54 + (i / 3 | 0) * 66, 48, 50, (t * 9 | 0) % 9 === i ? Y : W, 6); } },
    scan: { bg: ['#0c4a6e', '#0f6596', '#052437'], w: 'KNOCK!', d: function (g, t) {
      for (var j = -2; j < 3; j++) for (var i = -12; i < 13; i++) { if (Math.abs(i) < 2 && Math.abs(j) < 2) continue; var on = Math.abs(i * 5 + j * 3 + (t * 10 | 0)) % 6 === 0; disc(g, i * 70, j * 66, 22, on ? Y : D, 6); if (on) disc(g, i * 70, j * 66, 8, INK); } eye(g, 0, 0, 118, C, Math.sin(t * 4) * 36, 0);
    } },
    brute: { bg: ['#422006', '#713f12', '#211002'], w: 'SLAM!', d: function (g, t, k) {
      [-720, -540, -360, -180, 180, 360, 540, 720, 0].forEach(function (x) {
        box(g, x - 66, -130, 132, 330, x ? '#854d0e' : INK, 8); if (x) { disc(g, x + 42, 40, 9, Y, 4); letter(g, '404', x, -50, 44, 0, W); return; }
        eye(g, -20, -40, 36, R, Math.sin(t * 5) * 8); eye(g, 20, 40, 28, R, Math.sin(t * 5) * 6); paint(g, [[66, -130], [66 + 64 * k, -164], [66 + 64 * k, 230], [66, 200]], '#ca8a04', 8);
      });
    } },
    nokey: { bg: ['#1e3a5f', '#2b5486', '#0b1a30'], w: 'LOCKED!', d: function (g, t, k) {
      g.translate(Math.sin(t * 24) * 7 * (1.2 - k * .7), 0); line(g, [[-64, 0], [-64, -56]], INK, 46); line(g, [[64, 0], [64, -56]], INK, 46); [[INK, 46], [M, 28]].forEach(function (q) { g.strokeStyle = q[0]; g.lineWidth = q[1]; g.beginPath(); g.moveTo(-64, 0); g.lineTo(-64, -56); g.arc(0, -56, 64, Math.PI, TAU); g.lineTo(64, 0); g.stroke(); });
      box(g, -112, -24, 224, 178, Y, 10); disc(g, 0, 46, 44, INK); paint(g, [[-16, 70], [16, 70], [28, 130], [-28, 130]], INK); eye(g, 0, 46, 33, R, Math.sin(t * 3) * 10);
    } },
    badkey: { bg: ['#4a1d7a', '#6a2cab', '#220a3d'], w: 'CRACK!', d: function (g, t, k) {
      at(g, 0, 0, -.35, 1.1, function () { disc(g, -86, 0, 44, Y, 8); disc(g, -86, 0, 17, INK); box(g, -44, -13, 62, 26, Y); at(g, 22 + k * 24, k * 40, k * .6, 1, function () { paint(g, [[0, -13], [100, -13], [100, 46], [78, 46], [78, 14], [60, 14], [60, 36], [38, 36], [38, 13], [0, 13], [12, 0]], Y, 8); }); }); star(g, 22, -8, 46 * (1.4 - k * .4), 8, W, 6); letter(g, '!', 22, -4, 52, 0, R);
    } },
    vault: { bg: ['#1c1440', '#2c2063', '#0b0820'], w: 'THUD!', d: function (g, t, k) {
      var i; disc(g, 0, 0, 164, M2, 10); disc(g, 0, 0, 132, M, 8); for (i = 0; i < 12; i++) disc(g, Math.cos(i / 12 * TAU) * 148, Math.sin(i / 12 * TAU) * 148, 8, Y, 4);
      at(g, 0, 0, (1 - k) * 3, 1, function () { for (i = 0; i < 3; i++) { var a = i / 3 * Math.PI, x = Math.cos(a) * 100, y = Math.sin(a) * 100; rope(g, [[-x, -y], [x, y]], V, 18); disc(g, x, y, 15, Y, 6); disc(g, -x, -y, 15, Y, 6); } }); disc(g, 0, 0, 42, R, 8); letter(g, 'X', 0, 2, 54, 0, W);
    } },
    cerberus: { bg: ['#7c2d12', '#b0401a', '#3b1005'], w: 'GRRRR!', d: function (g, t, k) {
      [[-104, 30, -.2, .72], [104, 30, .2, .72], [0, 14, 0, 1]].forEach(function (q, i) { at(g, q[0] * k, q[1], q[2], q[3], function () {
        var b = 14 + Math.abs(Math.sin(t * 9 + i)) * 20; paint(g, [[-70, -50], [-92, -138], [-34, -96], [34, -96], [92, -138], [70, -50], [86, 20], [44, 80], [-44, 80], [-86, 20]], i === 2 ? '#5b21b6' : '#3b1080', 8); paint(g, [[-40, 60], [40, 60], [28, 84 + b], [-28, 84 + b]], R2);
        paint(g, [[-34, 0], [34, 0], [48, 70], [-48, 70]], V); paint(g, [[-20, 2], [20, 2], [0, 26]], INK); [-34, -12, 12, 34].forEach(function (x) { paint(g, [[x - 9, 70], [x + 9, 70], [x, 94]], W, 4); }); [-1, 1].forEach(function (z) { paint(g, [[z * 16, -24], [z * 62, -52], [z * 54, -18]], Y, 5); });
      }); });
    } },
    rc4: { bg: ['#164e63', '#1d6a85', '#082935'], w: 'HMMM...', d: function (g, t) {
      at(g, 0, 10, -.14, 1.15, function () { ticket(g, Y); letter(g, 'RC4', -26, 2, 78, 0, W); letter(g, '23', 89, 2, 34, 0, V); }); var x = Math.sin(t * 2.4) * 50; rope(g, [[x + 48, 44], [x + 100, 110]], M2, 24); disc(g, x, -8, 62, 'rgba(34,211,238,.3)'); g.strokeStyle = INK; g.lineWidth = 22; g.stroke(); g.strokeStyle = M; g.lineWidth = 11; g.stroke();
    } },
    winrm: { bg: ['#075985', '#0a76b0', '#033048'], w: 'SHUT!', d: function (g, t, k) {
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { box(g, q[0] < 0 ? -146 : 8, q[1] < 0 ? -146 : 8, 138, 138, C, 8); }); for (var i = 0; i < 5; i++) if (k * 5 > i) box(g, -162, -162 + i * 42, 324, 40, i % 2 ? M2 : M, 6);
      if (k > .9) at(g, 0, 0, -.16, 1, function () { box(g, -128, -38, 256, 76, R, 8); letter(g, 'DENIED', 0, 3, 64, 0, W); });
    } },
    jar: { bg: ['#1a2f7a', '#2745ad', '#0a1440'], w: 'GLUP!', d: function (g, t, k) {
      box(g, -92, -118, 184, 246, '#1d8fd1', 9); for (var i = 0; i < 8; i++) disc(g, -70 + i * 20, 110 - ((t * 70 + i * 53) % 210), 5 + i % 3 * 3, '#9fe6ff', 3);
      at(g, Math.sin(t * 3) * 8, 6 + Math.cos(t * 4) * 8, Math.sin(t * 5) * .16, k, function () { for (var i = 0; i < 10; i++) { var a = i / 10 * TAU, x = Math.cos(a), y = Math.sin(a); line(g, [[x * 40, y * 40], [x * 70, y * 70]], INK, 11); disc(g, x * 70, y * 70, 8, R, 4); } disc(g, 0, 0, 52, R, 7); paint(g, [[-32, -18], [-6, -6], [-28, 6]], INK); paint(g, [[32, -18], [6, -6], [28, 6]], INK); brush(g, [-24, 28, -8, 14, 8, 14, 24, 28], 8, INK, .5, .5); });
      brush(g, [-72, -96, -76, -30, -76, 30, -72, 96], 14, W); box(g, -112, -160, 224, 46, M2, 8); box(g, -112, 118, 224, 46, M2, 8);
    } },
    dlp: { bg: ['#3f1d63', '#5c2c90', '#1c0a30'], w: 'DRIP!', d: function (g, t, k) {
      paint(g, [[-120, -110], [120, -110], [98, 60], [-98, 60]], M, 9); box(g, -134, -134, 268, 34, M2, 8); letter(g, 'DATA', 0, -30, 78, 0, Y); [-58, 4, 62].forEach(function (x, i) { var z = (t * 1.1 + i * .33) % 1; disc(g, x, 38, 11, INK); at(g, x, 60 + z * 100, 0, .7 + z * .5, function () { paint(g, [[0, -26], [20, 2, 16, 22, 0, 22], [-16, 22, -20, 2, 0, -26]], C, 5); }); }); eye(g, 0, -120, 38 * k + 1, R, Math.sin(t * 4) * 9);
    } }
  };
  /* her eyes, kept for the trace she finishes herself; the sentinel, for the end of the hunt */
  var stare = document.createElement('canvas'), stared = false;
  S.trace = { bg: ['#b3122a', '#d91c36', '#5f0012'], wide: 1, d: function (g) { if (!stared) { FX.eyes(stare, 1); stared = true; } g.drawImage(stare, -800, -190); } };
  S.burn = { bg: ['#140003', '#7a0012', '#d0101f'], w: 'BUSTED!', wide: 1, d: function (g, t, k) { at(g, 0, 12, 0, .5 + k * .34 + t * .02, function () { P.giant(g, P.PAL[2], 0); P.features(g, P.PAL[2], 2, 1, Math.sin(t * 3) * .6, .2, t, 0); }); } };

  /* ── Staging ── */
  /* a repeated slip keeps its scene but changes colours; the layout changes every time */
  var MIX = [null, [V2, '#6d28d9', '#2c0f63'], [R2, '#bd0a22', '#450009'], ['#0e7490', '#1596b5', '#07384a'], ['#7a5c00', '#a88000', '#3d2d00']], seen = {}, turn = 0, run = 0;
  function layout(id) { return (S[id] || S.sweep).wide ? 0 : turn++ % 4; }
  function play(cv, id, ms) {
    var s = S[id] || S.sweep, n = seen[id] = (seen[id] || 0) + 1, bg = s.wide ? s.bg : MIX[(n - 1) % MIX.length] || s.bg, dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = cv.clientWidth || 92, h = cv.clientHeight || 92, me = ++run, t0 = performance.now();
    cv.width = w * dpr; cv.height = h * dpr; var g = cv.getContext('2d'), z = s.wide ? Math.max(h / 380, w / 1600) : Math.min(h, w) / 372, hw = w / 2 / z, hh = h / 2 / z, back = document.createElement('canvas'), b = back.getContext('2d'), far = Math.min(hw * .6, 540);
    back.width = cv.width; back.height = cv.height; b.scale(dpr * z, dpr * z); b.translate(hw, hh); b.fillStyle = bg[0]; b.fillRect(-hw, -hh, hw * 2, hh * 2); P.burst(b, 0, 0, hw + hh, 12 + (n + turn) % 3 * 4, n * .3, bg[1]); P.dots(b, -hw, -hh, hw * 2, hh * 2, 20, bg[2], function (u, v) { return v * 1.05; });
    if (w > 200) P.speed(b, 0, 0, Math.max(230, Math.max(hw, hh) * .8), hw + hh, 60, INK, P.rnd(n * 13 + 7));
    (function frame() {
      if (me !== run) return;
      var age = performance.now() - t0, t = FX.still ? 1 : age / 1000, k = FX.still ? 1 : 1 - Math.pow(1 - Math.min(1, t / .32), 3), j = FX.still ? 0 : Math.sin(t * 26) * 3 * Math.max(0, 1 - t);
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(back, 0, 0); g.scale(dpr * z, dpr * z); g.translate(hw, hh); g.lineJoin = g.lineCap = 'round'; g.save(); s.d(g, t, k); g.restore();
      if (s.w && hw > 420) { letter(g, s.w, -far, j - 10, 112 * k + 1, -.13, Y); letter(g, '!!!', far, 10 - j, 150 * k + 1, .13, R); } else if (s.w && hh > 260) letter(g, s.w, 0, -hh + 75 + j, 96 * k + 1, -.06, Y);
      if (!FX.still && age < ms) requestAnimationFrame(frame);
    })();
  }
  FX.detection = { play: play, layout: layout, ids: Object.keys(S) };
})();

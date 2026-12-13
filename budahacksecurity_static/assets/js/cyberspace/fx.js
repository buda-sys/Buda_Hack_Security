/* BUDA-SYS CYBERSPACE — night scene, portraits and score.
   Everything is drawn and synthesised here: no image or audio files, no network. */
(function () {
  'use strict';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, TAU = Math.PI * 2;
  function rnd(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function rgba(c, a) { return 'rgba(' + [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }).join() + ',' + a + ')'; }
  function grad(g, x0, y0, x1, y1, stops) { var l = g.createLinearGradient(x0, y0, x1, y1); stops.forEach(function (s) { l.addColorStop(s[0], s[1]); }); return l; }
  function glow(g, x, y, r, c, a) { var l = g.createRadialGradient(x, y, 0, x, y, r); l.addColorStop(0, rgba(c, a)); l.addColorStop(.4, rgba(c, a * .32)); l.addColorStop(1, rgba(c, 0)); g.fillStyle = l; g.fillRect(x - r, y - r, r * 2, r * 2); }

  /* ── Eyes: the moon's, and Kristal's ── */
  function iris(g, x, y, r, col, pupil) {
    var l = g.createRadialGradient(x, y, r * .2, x, y, r), q = rnd(91), i;
    l.addColorStop(0, rgba(col, .75)); l.addColorStop(.6, col); l.addColorStop(.86, rgba(col, .9)); l.addColorStop(1, '#05070c');
    g.fillStyle = '#04060a'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.fillStyle = l; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    for (i = 0; i < 110; i++) { var a = i / 110 * TAU + q() * .05, r0 = r * pupil * (1 + q() * .25), r1 = r * (.62 + q() * .32); g.strokeStyle = q() > .5 ? 'rgba(255,255,255,' + (.08 + q() * .2) + ')' : 'rgba(0,0,0,' + (.12 + q() * .3) + ')'; g.lineWidth = Math.max(.5, r * .014); g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); }
    g.fillStyle = '#020308'; g.beginPath(); g.arc(x, y, r * pupil, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.88)'; g.beginPath(); g.ellipse(x - r * .34, y - r * .36, r * .15, r * .11, -.6, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(x + r * .36, y + r * .34, r * .07, 0, TAU); g.fill();
  }
  function lens(g, x, y, w, up, dn) { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * .5, y - up * 1.33, x + w * .5, y - up * 1.33, x + w, y); g.bezierCurveTo(x + w * .5, y + dn * 1.33, x - w * .5, y + dn * 1.33, x - w, y); g.closePath(); }

  /* ── Scene ──  The seven floors of the pagoda light up as the player clears the seven stages. */
  var PAL = [
    { sky: ['#03060f', '#071426', '#0e2a40', '#2a5560'], mist: '#4d8288', far: '#11293b', mid: '#0a1a29', near: '#050d17', ink: '#02050a', win: '#ffd79a', moon: '#e6ebdf', moon2: '#8fa5a3', iris: '#2d8f9c', rain: '#a9cdd2' },
    { sky: ['#0a0610', '#24101f', '#59271f', '#b8672c'], mist: '#c98243', far: '#43211f', mid: '#261217', near: '#12080d', ink: '#070306', win: '#ffe0a0', moon: '#fbe6bd', moon2: '#c08a52', iris: '#d98a1f', rain: '#e8c49a' },
    { sky: ['#080103', '#24040a', '#5f0a12', '#c3261b'], mist: '#d63a28', far: '#430a10', mid: '#25050a', near: '#120205', ink: '#060102', win: '#ffd0a0', moon: '#f6cdbb', moon2: '#a33a2e', iris: '#d8141a', rain: '#ffa08c' }
  ];
  function scene(canvas) {
    var c = canvas.getContext('2d'), W, H, dpr, hor, cache = [], drops = [], heat = 0, shown = 0, stage = 0, jolt = 0, quiet = false, paused = false, last = 0, mx = 0, my = 0, lx = 0, ly = 0;
    function sheet() { var e = document.createElement('canvas'); e.width = W * dpr; e.height = H * dpr; var g = e.getContext('2d'); g.scale(dpr, dpr); return g; }
    function size() {
      if (!canvas.clientWidth || (W === canvas.clientWidth && H === canvas.clientHeight)) return;
      dpr = Math.min(devicePixelRatio || 1, 1.5); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = W * dpr; canvas.height = H * dpr; hor = H * .77; cache = [];
      var r = rnd(5); drops = []; for (var i = 0; i < W / 9; i++) drops.push([r() * W * 1.2, r() * H, .4 + r() * .6]);
      draw(performance.now());
    }
    function town(g, p, seed, col, top, lo, hi, wide, lit, fog) {
      var r = rnd(seed), x = -20, w, h, i, j, u = H / 768;
      for (; x < W + 20; x += w + (r() > .7 ? r() * 18 * u : 1)) {
        w = (wide + r() * wide) * u; h = (lo + r() * (hi - lo)) * u; var y = hor - h;
        g.fillStyle = grad(g, 0, y, 0, hor, [[0, top], [.25, col], [1, fog]]); g.fillRect(x, y, w, h);
        if (r() > .55) g.fillRect(x + w * .2, y - 9 * u, w * .4, 9 * u); if (r() > .62) { g.fillRect(x + w * .6, y - 34 * u, 1.4 * u, 34 * u); if (lit > .3) { g.fillStyle = '#ff4433'; g.fillRect(x + w * .6 - .6, y - 35 * u, 2.4 * u, 2.4 * u); glow(g, x + w * .6, y - 34 * u, 11 * u, '#ff4433', .5); } }
        if (!lit) continue;
        var sx = 6.5 * u, sy = 9 * u; for (i = x + 5 * u; i < x + w - 6 * u; i += sx) for (j = y + 9 * u; j < hor - 10 * u; j += sy) if (r() < lit * .42) { g.fillStyle = rgba(p.win, .2 + r() * .65); g.fillRect(i, j, 2.8 * u, 4 * u); }
      }
    }
    function pagoda(g, p) {
      var u = H / 768, x = W * (W < 900 ? .78 : .86), y = hor, t, w, h = 37 * u, up, out, lit;
      g.fillStyle = p.ink; g.beginPath(); g.moveTo(x - 150 * u, y); g.lineTo(x - 128 * u, y - 18 * u); g.lineTo(x + 128 * u, y - 18 * u); g.lineTo(x + 150 * u, y); g.fill(); y -= 18 * u;
      for (t = 0; t < 7; t++) {
        w = (84 - t * 8.6) * u; h = (37 - t * 1.6) * u; lit = t < stage; out = w + 36 * u; up = y - h;
        g.fillStyle = grad(g, x - w, 0, x + w, 0, [[0, p.mid], [.5, p.near], [1, p.ink]]); g.fillRect(x - w, up, w * 2, h);
        if (lit) glow(g, x, y - h * .4, w * 1.9, p.win, .34);
        for (var i = -3; i <= 3; i++) { g.fillStyle = lit ? rgba(p.win, .95) : rgba(p.win, .07); g.fillRect(x + i * w * .26 - w * .075, y - h * .66, w * .15, h * .5); if (lit) { g.fillStyle = p.ink; g.fillRect(x + i * w * .26 - .5, y - h * .66, 1, h * .5); } }
        g.fillStyle = grad(g, 0, up - 17 * u, 0, up + 5 * u, [[0, p.far], [1, p.ink]]); g.beginPath(); g.moveTo(x - w * .78, up - 15 * u); g.quadraticCurveTo(x - w * .95, up - 1 * u, x - out, up - 6 * u); g.quadraticCurveTo(x - w * .8, up + 6 * u, x, up + 5 * u); g.quadraticCurveTo(x + w * .8, up + 6 * u, x + out, up - 6 * u); g.quadraticCurveTo(x + w * .95, up - 1 * u, x + w * .78, up - 15 * u); g.closePath(); g.fill();
        g.strokeStyle = rgba(lit ? p.win : p.mist, lit ? .7 : .4); g.lineWidth = 1 * u; g.beginPath(); g.moveTo(x - out, up - 6 * u); g.quadraticCurveTo(x - w * .8, up + 6 * u, x, up + 5 * u); g.quadraticCurveTo(x + w * .8, up + 6 * u, x + out, up - 6 * u); g.stroke();
        if (lit) [-1, 1].forEach(function (s) { g.fillStyle = '#ff7a3c'; g.beginPath(); g.ellipse(x + s * (out - 9 * u), up + 6 * u, 3 * u, 4.2 * u, 0, 0, TAU); g.fill(); glow(g, x + s * (out - 9 * u), up + 6 * u, 20 * u, '#ff8a3c', .55); });
        y = up - 12 * u;
      }
      g.strokeStyle = p.far; g.lineWidth = 2.4 * u; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 62 * u); g.stroke(); g.lineWidth = 1.6 * u; for (t = 0; t < 6; t++) { g.beginPath(); g.ellipse(x, y - (12 + t * 7) * u, (9 - t) * u, 1.8 * u, 0, 0, TAU); g.stroke(); } glow(g, x, y - 62 * u, 16 * u, p.win, .8);
    }
    function layer(lv) {
      if (cache[lv]) return cache[lv]; var p = PAL[lv], sky = sheet(), city = sheet(), r = rnd(31), i, g = sky;
      g.fillStyle = grad(g, 0, 0, 0, hor, [[0, p.sky[0]], [.38, p.sky[1]], [.74, p.sky[2]], [1, p.sky[3]]]); g.fillRect(0, 0, W, H);
      for (i = 0; i < 170; i++) { g.fillStyle = 'rgba(255,255,255,' + r() * .55 + ')'; g.fillRect(r() * W, r() * hor * .6, r() > .9 ? 1.6 : .9, r() > .9 ? 1.6 : .9); }
      g = city; town(g, p, 11, p.far, p.far, 60, 210, 30, 0, rgba(p.mist, .9)); town(g, p, 23, p.mid, p.far, 50, 175, 38, .45, rgba(p.mist, .62)); pagoda(g, p); town(g, p, 57, p.near, p.mid, 20, 92, 52, .8, p.near);
      g.globalCompositeOperation = 'source-atop'; g.fillStyle = grad(g, 0, hor - H * .2, 0, hor, [[0, rgba(p.mist, 0)], [1, rgba(p.mist, .24)]]); g.fillRect(0, hor - H * .2, W, H * .2);
      return cache[lv] = { sky: sky.canvas, city: city.canvas };
    }
    function moon(p, t) {
      var R = Math.min(H * .2, W * .23), x = W * (W < 900 ? .5 : .6), y = H * .32, blink = Math.abs(Math.sin(t * .37)) > .9975 ? .08 : 1, q = rnd(8), i, hot = shown / 100;
      glow(c, x, y, R * 2.7, p.moon, .34); c.save(); c.beginPath(); c.arc(x, y, R, 0, TAU); c.clip();
      var l = c.createRadialGradient(x - R * .4, y - R * .4, R * .1, x, y, R * 1.15); l.addColorStop(0, p.moon); l.addColorStop(.62, p.moon); l.addColorStop(1, p.moon2); c.fillStyle = l; c.fillRect(x - R, y - R, R * 2, R * 2);
      for (i = 0; i < 26; i++) { var a = q() * TAU, d = Math.sqrt(q()) * R, s = R * (.05 + q() * .2); glow(c, x + Math.cos(a) * d, y + Math.sin(a) * d, s, p.moon2, .42); }
      var o = (.3 + Math.min(1, shown / 80) * .7) * blink, w = R * .84, up = o * R * .46, dn = o * R * .34, ir = R * (.34 + hot * .04);
      lx += (mx - lx) * .12; ly += (my - ly) * .12;
      glow(c, x, y, R * .98, p.ink, .5); lens(c, x, y, w, up + 3, dn + 3); c.fillStyle = p.ink; c.fill();
      c.save(); lens(c, x, y, w, up, dn); c.clip(); c.fillStyle = grad(c, 0, y - up, 0, y + dn, [[0, '#8f8a84'], [.45, '#f1eee6'], [1, '#c9c2b8']]); c.fillRect(x - w, y - R, w * 2, R * 2);
      if (shown > 35) { c.strokeStyle = 'rgba(170,20,16,' + Math.min(.65, hot * .8) + ')'; for (i = 0; i < 26; i++) { var sd = i % 2 ? 1 : -1, yy = (q() - .5) * R * .6; c.lineWidth = .5 + q(); c.beginPath(); c.moveTo(x + sd * w, y + yy * .3); c.quadraticCurveTo(x + sd * w * (.7 + q() * .1), y + yy + (q() - .5) * 14, x + sd * w * (.42 + q() * .2), y + yy); c.stroke(); } }
      iris(c, x + lx * w * .4, y + ly * R * .07, ir, p.iris, .42 - hot * .2); glow(c, x, y - up, R * .55, p.ink, .75); c.restore();
      c.strokeStyle = rgba(p.ink, .9); c.lineWidth = R * .022; c.beginPath(); c.moveTo(x - w, y); c.bezierCurveTo(x - w * .5, y - up * 1.33, x + w * .5, y - up * 1.33, x + w, y); c.stroke();
      c.strokeStyle = rgba(p.ink, .28 * blink); c.lineWidth = R * .012; c.beginPath(); c.moveTo(x - w * .86, y - up * .5 - R * .07); c.bezierCurveTo(x - w * .45, y - up * 1.4 - R * .15, x + w * .45, y - up * 1.4 - R * .15, x + w * .9, y - up * .4 - R * .05); c.stroke(); c.restore();
    }
    function ghost(p, t) { /* you, on a rooftop */
      var u = H / 768, x = W * (W < 900 ? .7 : .73), y = H * .905; c.fillStyle = p.ink; c.fillRect(x - 92 * u, y, W, H); c.fillRect(x + 150 * u, y - 46 * u, 74 * u, 46 * u); c.fillRect(x + 196 * u, y - 96 * u, 2 * u, 52 * u);
      glow(c, x - 40 * u, y - 24 * u, 92 * u, p.iris, .4 + Math.sin(t * 5) * .03);
      c.fillStyle = p.ink; c.beginPath(); c.moveTo(x + 24 * u, y); c.bezierCurveTo(x + 27 * u, y - 24 * u, x + 22 * u, y - 44 * u, x + 8 * u, y - 48 * u); c.bezierCurveTo(x + 10 * u, y - 64 * u, x - 14 * u, y - 70 * u, x - 14 * u, y - 52 * u); c.bezierCurveTo(x - 14 * u, y - 45 * u, x - 11 * u, y - 43 * u, x - 11 * u, y - 40 * u); c.lineTo(x - 28 * u, y - 16 * u); c.lineTo(x - 26 * u, y - 11 * u); c.lineTo(x - 11 * u, y - 18 * u); c.lineTo(x - 32 * u, y); c.closePath(); c.fill();
      c.strokeStyle = rgba(p.moon, .55); c.lineWidth = 1.2 * u; c.beginPath(); c.moveTo(x - 14 * u, y - 52 * u); c.bezierCurveTo(x - 14 * u, y - 70 * u, x + 10 * u, y - 64 * u, x + 8 * u, y - 48 * u); c.stroke();
      c.strokeStyle = '#0b1118'; c.lineWidth = 2.4 * u; c.beginPath(); c.moveTo(x - 30 * u, y - 2 * u); c.lineTo(x - 54 * u, y - 2 * u); c.lineTo(x - 63 * u, y - 24 * u); c.stroke(); c.strokeStyle = rgba(p.iris, .95); c.lineWidth = 1.4 * u; c.beginPath(); c.moveTo(x - 52 * u, y - 4 * u); c.lineTo(x - 60 * u, y - 23 * u); c.stroke();
      c.strokeStyle = rgba(p.mist, .5); c.lineWidth = 1; c.beginPath(); c.moveTo(x - 92 * u, y); c.lineTo(W, y); c.stroke();
    }
    function draw(now) {
      var t = now / 1000, i, p, L, lv; shown += (heat - shown) * .07; jolt *= .88; if (still) shown = heat; lv = shown < 35 ? 0 : shown < 70 ? 1 : 2; p = PAL[lv]; L = layer(lv);
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.drawImage(L.sky, 0, 0, W, H); moon(p, t);
      if (lv === 2) { c.globalCompositeOperation = 'lighter'; for (i = 0; i < 2; i++) { var a = Math.sin(t * .7 + i * 2.3) * .8, bx = W * .86, by = hor - H * .3, f = H * 1.3; c.fillStyle = grad(c, bx, by, bx + Math.sin(a) * f, by - Math.cos(a) * f, [[0, 'rgba(255,220,190,.34)'], [1, 'rgba(255,220,190,0)']]); c.beginPath(); c.moveTo(bx, by); c.lineTo(bx + Math.sin(a - .07) * f, by - Math.cos(a - .07) * f); c.lineTo(bx + Math.sin(a + .07) * f, by - Math.cos(a + .07) * f); c.fill(); } c.globalCompositeOperation = 'source-over'; }
      c.drawImage(L.city, 0, 0, W, H);
      for (i = 0; i < 3; i++) { c.save(); c.translate(((t * (7 + i * 4) + i * W * .5) % (W * 1.8)) - W * .4, hor - H * (.03 + i * .045)); c.scale(W * .5, H * .045); glow(c, 0, 0, 1, p.mist, .26); c.restore(); }
      var step = 3, deep = H - hor; for (i = 0; i < deep; i += step) { var src = hor - 1 - i * 1.7; if (src < step) break; c.drawImage(canvas, 0, (src - step) * dpr, W * dpr, step * 1.7 * dpr, Math.sin(t * 1.7 + i * .16) * (1 + i * .05), hor + i, W, step + .5); }
      c.fillStyle = grad(c, 0, hor, 0, H, [[0, rgba(p.sky[1], .3)], [1, rgba(p.sky[0], .86)]]); c.fillRect(0, hor, W, deep); c.fillStyle = rgba(p.mist, .5); c.fillRect(0, hor, W, 1);
      ghost(p, t);
      c.strokeStyle = rgba(p.rain, .3); c.lineWidth = .9; c.beginPath(); drops.forEach(function (d) { if (!still) { d[1] += d[2] * 34; d[0] -= d[2] * 5; if (d[1] > H) { d[1] = -30; d[0] = Math.random() * W * 1.2; } } c.moveTo(d[0], d[1]); c.lineTo(d[0] - d[2] * 3.4, d[1] + d[2] * 23); }); c.stroke();
      c.fillStyle = grad(c, 0, 0, W * .62, 0, [[0, rgba(p.ink, quiet ? 0 : .72)], [1, rgba(p.ink, 0)]]); c.fillRect(0, 0, W * .62, H);
      if (jolt > .05) for (i = 0; i < 8; i++) { var yy = Math.random() * H, hh = 4 + Math.random() * 34; c.drawImage(canvas, 0, yy * dpr, W * dpr, hh * dpr, (Math.random() - .5) * 90 * jolt, yy, W, hh); }
    }
    function loop(now) { requestAnimationFrame(loop); if (paused || document.hidden || now - last < (quiet && jolt < .05 ? 70 : 30)) return; last = now; draw(now); }
    if (window.ResizeObserver) new ResizeObserver(size).observe(canvas); else addEventListener('resize', size); addEventListener('pointermove', function (e) { mx = Math.max(-1, Math.min(1, (e.clientX / innerWidth - .6) * 2)); my = Math.max(-1, Math.min(1, (e.clientY / innerHeight - .32) * 2)); });
    size(); if (!still) requestAnimationFrame(loop);
    return {
      heat: function (h) { heat = h; if (still) draw(0); }, kick: function (n) { if (!still) jolt = n; }, quiet: function (q) { quiet = q; }, pause: function (v) { paused = v; },
      stage: function (n) { if (n !== stage) { stage = n; cache = []; if (still) draw(0); } }
    };
  }

  /* ── Portraits: low light, one lamp ── */
  var MOOD = [{ bg: '#17394a', rim: '#8fd0d6', eye: '#4fd0dc', skin: '#c9a594', dark: '#1c2a34' }, { bg: '#5a3216', rim: '#ffc074', eye: '#ffb43c', skin: '#d8a27c', dark: '#2c1a16' }, { bg: '#6e0d10', rim: '#ff6a50', eye: '#ff2a24', skin: '#d98670', dark: '#2c0a0c' }];
  function sheet100(cv) { cv.width = cv.height = 224; var g = cv.getContext('2d'); g.scale(2.24, 2.24); g.lineCap = g.lineJoin = 'round'; return g; }
  function portrait(cv, who, mood, talk) {
    var g = sheet100(cv), m = MOOD[mood], l;
    if (who === 'koan') {
      g.fillStyle = '#0b0a18'; g.fillRect(0, 0, 100, 100); glow(g, 50, 42, 62, '#5a4ba8', .55);
      g.fillStyle = grad(g, 14, 0, 86, 0, [[0, '#13102a'], [.55, '#2b2457'], [1, '#141029']]); g.beginPath(); g.moveTo(2, 100); g.bezierCurveTo(6, 78, 24, 76, 25, 60); g.bezierCurveTo(22, 26, 36, 9, 51, 8); g.bezierCurveTo(67, 10, 78, 28, 75, 60); g.bezierCurveTo(77, 76, 94, 78, 98, 100); g.fill();
      g.fillStyle = '#030208'; g.beginPath(); g.moveTo(50, 20); g.bezierCurveTo(66, 22, 69, 44, 66, 60); g.bezierCurveTo(62, 74, 56, 80, 50, 81); g.bezierCurveTo(44, 80, 37, 74, 34, 60); g.bezierCurveTo(31, 44, 34, 22, 50, 20); g.fill();
      g.strokeStyle = 'rgba(200,188,255,.5)'; g.lineWidth = 1; g.beginPath(); g.moveTo(51, 8); g.bezierCurveTo(67, 10, 78, 28, 75, 60); g.bezierCurveTo(77, 76, 94, 78, 98, 100); g.stroke();
      glow(g, 50, 48, 26, '#ffe08a', .35); g.strokeStyle = '#ffe9a8'; g.lineWidth = 2.3; g.beginPath(); g.arc(50, 48, 11.5, -1.1, 4.5); g.stroke(); g.lineWidth = 1; g.beginPath(); g.arc(50, 48, 13.2, -.8, 2.4); g.stroke(); return;
    }
    g.fillStyle = '#05070b'; g.fillRect(0, 0, 100, 100); glow(g, 70, 36, 74, m.bg, 1);
    g.fillStyle = '#06070c'; g.beginPath(); g.moveTo(20, 84); g.bezierCurveTo(12, 50, 20, 9, 51, 9); g.bezierCurveTo(82, 9, 89, 48, 80, 84); g.bezierCurveTo(70, 90, 30, 90, 20, 84); g.fill();
    g.fillStyle = grad(g, 40, 0, 62, 0, [[0, m.dark], [1, m.skin]]); g.fillRect(42, 68, 17, 20);
    g.fillStyle = '#090b12'; g.beginPath(); g.moveTo(0, 100); g.bezierCurveTo(12, 86, 34, 88, 42, 80); g.lineTo(50, 92); g.lineTo(59, 80); g.bezierCurveTo(68, 88, 90, 86, 100, 100); g.fill(); g.strokeStyle = rgba(m.rim, .6); g.lineWidth = .8; g.beginPath(); g.moveTo(59, 80); g.bezierCurveTo(68, 88, 90, 86, 100, 100); g.stroke();
    g.save(); g.beginPath(); g.moveTo(50, 20); g.bezierCurveTo(68, 20, 72, 36, 71, 50); g.bezierCurveTo(70, 63, 60, 76, 51, 78); g.bezierCurveTo(42, 76, 31, 63, 30, 50); g.bezierCurveTo(29, 36, 33, 20, 50, 20); g.clip();
    g.fillStyle = grad(g, 30, 0, 72, 0, [[0, m.dark], [.42, m.dark], [.72, m.skin], [1, '#f3d6c2']]); g.fillRect(20, 10, 60, 72); glow(g, 60, 60, 14, m.skin, .5); glow(g, 50, 80, 20, '#05070b', .7);
    g.fillStyle = 'rgba(0,0,0,.28)'; g.beginPath(); g.moveTo(51, 42); g.lineTo(47, 59); g.lineTo(53, 60.5); g.closePath(); g.fill();
    g.fillStyle = talk || mood === 2 ? '#3a0a0e' : '#6e2e30'; g.beginPath(); g.moveTo(43.5, 67); g.quadraticCurveTo(48, 64.8, 51, 66); g.quadraticCurveTo(54, 64.8, 58.5, 67); g.quadraticCurveTo(51, talk || mood === 2 ? 72.5 : 70.4, 43.5, 67); g.fill(); g.restore();
    [[40.5, 1], [61, -1]].forEach(function (e) {
      var x = e[0], s = e[1], open = [2.6, 3, 3.5][mood]; g.save(); g.translate(x, 48); g.rotate(s * (.05 + mood * .05)); glow(g, 0, 0, 11, m.eye, [.25, .4, .75][mood]);
      lens(g, 0, 0, 6.6, open, open * .8); g.fillStyle = s > 0 ? '#a9a8a4' : '#f0ece4'; g.fill(); g.save(); g.clip(); iris(g, .5, 0, 3.3, m.eye, .36); g.restore();
      g.strokeStyle = '#05060a'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(-7.2, .3); g.bezierCurveTo(-3.6, -open * 1.4, 3.6, -open * 1.4, 7.6, -.4); g.stroke();
      g.lineWidth = 1.9; g.beginPath(); g.moveTo(-7.5, -6 + (s < 0 ? mood * 1.3 : 0)); g.quadraticCurveTo(0, -8.6 + mood * .5, 7.5, -6 + (s > 0 ? mood * 1.3 : 0)); g.stroke(); g.restore();
    });
    g.fillStyle = '#07080e'; g.beginPath(); g.moveTo(26, 58); g.bezierCurveTo(22, 26, 34, 13, 52, 13); g.bezierCurveTo(72, 13, 80, 32, 76, 62); g.bezierCurveTo(74, 48, 71, 38, 64, 31); g.bezierCurveTo(58, 37, 42, 38, 34, 36); g.bezierCurveTo(31, 42, 30, 50, 30, 62); g.closePath(); g.fill();
    g.strokeStyle = rgba(m.rim, .55); g.lineWidth = .7; [[60, 14, 80, 24, 80, 52], [56, 13, 76, 24, 77, 46], [64, 15, 86, 30, 82, 70]].forEach(function (q) { g.beginPath(); g.moveTo(q[0], q[1]); g.quadraticCurveTo(q[2], q[3], q[4], q[5]); g.stroke(); });
    g.strokeStyle = '#2a313b'; g.lineWidth = 2.6; g.beginPath(); g.moveTo(22, 47); g.bezierCurveTo(20, -3, 84, -3, 81, 47); g.stroke(); g.strokeStyle = rgba(m.rim, .8); g.lineWidth = .7; g.beginPath(); g.moveTo(56, 8.4); g.bezierCurveTo(74, 10, 83, 24, 82.4, 47); g.stroke();
    g.fillStyle = grad(g, 76, 0, 87, 0, [[0, '#151a22'], [1, '#4a5563']]); g.beginPath(); g.ellipse(81, 53, 5, 9, 0, 0, TAU); g.fill(); g.fillStyle = '#151a22'; g.beginPath(); g.ellipse(22, 53, 4.4, 9, 0, 0, TAU); g.fill();
    g.strokeStyle = '#39424e'; g.lineWidth = 1.3; g.beginPath(); g.moveTo(80, 61); g.bezierCurveTo(78, 73, 68, 74, 62, 71); g.stroke(); g.fillStyle = m.eye; g.beginPath(); g.arc(62, 71, 1.5, 0, TAU); g.fill();
  }
  /* Extreme close-up for the big alarm */
  function eyes(cv, lv) {
    cv.width = 1600; cv.height = 380; var g = cv.getContext('2d'), col = lv ? '#f0140e' : '#e8941c', i, q = rnd(17), lit = lv ? '#c23a24' : '#b9743a', low = lv ? '#2a0506' : '#24120a'; g.lineCap = 'round';
    g.fillStyle = grad(g, 0, 0, 1600, 0, [[0, '#050203'], [.2, low], [.47, '#0a0304'], [.56, low], [.86, low], [1, '#050203']]); g.fillRect(0, 0, 1600, 380);
    [[300, 70, 250, .3], [620, 330, 230, .22], [1190, 60, 330, .6], [1330, 330, 300, .55], [905, 210, 120, .5], [1000, 360, 200, .45]].forEach(function (b) { glow(g, b[0], b[1], b[2], lit, b[3]); });
    for (i = 0; i < 5200; i++) { g.fillStyle = q() > .5 ? 'rgba(255,190,160,' + q() * .05 + ')' : 'rgba(0,0,0,' + q() * .16 + ')'; g.fillRect(q() * 1600, q() * 380, 1 + q() * 1.6, 1 + q() * 1.6); }
    [[440, 1, .55], [1160, -1, 1]].forEach(function (e) {
      var s = e[1], o = 50 + lv * 10, w = 200, d = e[2], k; g.save(); g.translate(e[0], 224); g.scale(s, 1); g.rotate(.07 + lv * .03);
      /* local axes: +x points to the nose */
      glow(g, 10, -18, 260, '#000000', .8); glow(g, 190, -10, 130, '#000000', .7);
      function upper(dy, k2) { g.moveTo(-w - 16, -14 + dy); g.bezierCurveTo(-w * .62, -o * 1.75 + dy * k2, w * .3, -o * 1.7 + dy * k2, w, 22 + dy); }
      function shape() { g.beginPath(); g.moveTo(-w, -8); g.bezierCurveTo(-w * .6, -o * 1.6, w * .3, -o * 1.55, w, 24); g.bezierCurveTo(w * .5, o * .95, -w * .5, o * 1.05, -w, -8); g.closePath(); }
      g.save(); shape(); g.clip(); g.fillStyle = grad(g, -w, 0, w, 0, [[0, rgba('#8d7a72', d)], [.5, rgba('#d8cbc0', d)], [1, rgba('#7c5c54', d)]]); g.fillRect(-w - 20, -150, w * 2 + 40, 300);
      for (k = 0; k < 64; k++) { var z = k % 2 ? 1 : -1, yy = (q() - .5) * 110; g.strokeStyle = 'rgba(150,14,10,' + (.1 + lv * .14 + q() * .24) + ')'; g.lineWidth = .5 + q() * 1.1; g.beginPath(); g.moveTo(z * w, 8 + yy * .2); g.bezierCurveTo(z * 165, yy * .7 + (q() - .5) * 26, z * 130, yy + (q() - .5) * 30, z * (86 + q() * 34), yy + (q() - .5) * 14); g.stroke(); }
      g.globalCompositeOperation = 'lighter'; glow(g, 6, -2, 150, col, .22); g.globalCompositeOperation = 'source-over';
      g.save(); g.scale(s, 1); iris(g, 6 * s, -4, 70, col, .27 - lv * .05); g.restore();
      g.fillStyle = grad(g, 0, -o * 1.2, 0, 14, [[0, 'rgba(0,0,0,.95)'], [.5, 'rgba(0,0,0,.45)'], [1, 'rgba(0,0,0,0)']]); g.fillRect(-w - 20, -150, w * 2 + 40, 170); g.fillStyle = 'rgba(190,90,76,.75)'; g.beginPath(); g.ellipse(w - 10, 22, 15, 9, .3, 0, TAU); g.fill(); g.restore();
      /* lid: a tapered dark edge, soft crease, lashes */
      g.save(); g.shadowColor = '#000'; g.shadowBlur = 14; g.fillStyle = '#060102'; g.beginPath(); upper(-9, 1); g.bezierCurveTo(w * .3, -o * 1.5, -w * .6, -o * 1.5, -w - 16, -14); g.fill(); g.restore();
      for (k = 0; k < 44; k++) { var v = k / 43, lx = -w * .98 + v * w * 1.75, ly = -o * 1.16 * Math.sin(Math.min(1, v * .86 + .1) * Math.PI) - 6, ln = (1 - v * .72) * (20 + q() * 12); g.strokeStyle = 'rgba(4,1,2,.9)'; g.lineWidth = 1.1 + q() * 1.2; g.beginPath(); g.moveTo(lx, ly); g.quadraticCurveTo(lx - ln * .35, ly - ln * .2, lx - ln * (1 - v * .7), ly - ln * .85); g.stroke(); }
      g.save(); g.shadowColor = '#000'; g.shadowBlur = 10; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.beginPath(); upper(-30, 1.25); g.stroke(); g.restore(); g.strokeStyle = rgba(lit, .28 * d); g.lineWidth = 2.5; g.beginPath(); upper(-37, 1.25); g.stroke();
      g.strokeStyle = rgba(lit, .42 * d); g.lineWidth = 2.5; g.beginPath(); g.moveTo(-w * .92, 8); g.bezierCurveTo(-w * .5, o * 1.12, w * .5, o * 1.02, w * .95, 34); g.stroke();
      /* brow: pressed down toward the nose */
      g.save(); g.shadowColor = '#030102'; g.shadowBlur = 16; g.fillStyle = 'rgba(5,2,3,.86)'; g.beginPath(); g.moveTo(-w - 58, -78); g.bezierCurveTo(-w * .7, -152, w * .2, -134, w + 34, -62 + lv * 14); g.bezierCurveTo(w + 30, -34 + lv * 14, w * .9, -38 + lv * 12, w * .7, -58 + lv * 8); g.bezierCurveTo(w * .1, -104, -w * .7, -116, -w - 58, -78); g.fill(); g.restore();
      for (k = 0; k < 230; k++) { var b = q(), hx = -w * 1.15 + b * w * 2.3, hy = -108 - Math.sin(b * Math.PI * .9) * 18 + Math.pow(b, 2.4) * (62 + lv * 14) + (q() - .4) * 22; g.strokeStyle = 'rgba(3,1,2,' + (.4 + q() * .5) + ')'; g.lineWidth = .8 + q() * 1.3; g.beginPath(); g.moveTo(hx, hy); g.quadraticCurveTo(hx - 12, hy - 7, hx - 26 - q() * 14, hy - 5 + (1 - b) * 10); g.stroke(); }
      g.restore();
    });
    glow(g, 800, 190, 190, '#000000', .5); glow(g, 872, 250, 90, lit, .35);
    for (i = 0; i < 90; i++) { var sx = i % 2 ? 1600 - Math.pow(q(), 1.6) * 250 : Math.pow(q(), 1.6) * 230; g.strokeStyle = 'rgba(3,2,4,' + (.35 + q() * .6) + ')'; g.lineWidth = 1 + q() * 6; g.beginPath(); g.moveTo(sx, -10); g.quadraticCurveTo(sx + (q() - .5) * 60, 190, sx + (q() - .5) * 60, 390); g.stroke(); }
    g.fillStyle = grad(g, 0, 0, 0, 380, [[0, 'rgba(0,0,0,.55)'], [.3, 'rgba(0,0,0,0)'], [.75, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.7)']]); g.fillRect(0, 0, 1600, 380);
  }

  /* ── Score: pulse leads, triangle bass, noise drums. Three levels of fear, one clock. ── */
  var ROOT = [40, 40, 41, 40, 36, 38, 35, 35], TRI = [[64, 67, 71], [64, 67, 71], [65, 69, 72], [64, 67, 71], [60, 64, 67], [62, 66, 69], [59, 63, 66], [59, 63, 69]];
  var LEAD = [[[0, 71, 6], [6, 72, 2], [8, 71, 8]], [[0, 67, 6], [6, 69, 2], [8, 66, 4], [12, 67, 4]], [[0, 72, 6], [6, 71, 2], [8, 69, 8]], [[0, 71, 12]], [[0, 76, 6], [6, 74, 2], [8, 72, 8]], [[0, 74, 6], [6, 72, 2], [8, 69, 4], [12, 66, 4]], [[0, 71, 4], [4, 75, 4], [8, 78, 8]], [[0, 75, 8], [8, 71, 6]]];
  var END_ROOT = [36, 38, 40, 40, 36, 38, 43, 43], END_TRI = [[60, 64, 67], [62, 66, 69], [64, 67, 71], [64, 67, 71], [60, 64, 67], [62, 66, 69], [67, 71, 74], [67, 71, 74]];
  var END_LEAD = [[[0, 79, 6], [6, 76, 2], [8, 72, 8]], [[0, 78, 6], [6, 74, 2], [8, 69, 8]], [[0, 71, 4], [4, 76, 4], [8, 79, 8]], [[0, 78, 4], [4, 76, 10]], [[0, 79, 6], [6, 81, 2], [8, 83, 8]], [[0, 81, 6], [6, 78, 2], [8, 74, 8]], [[0, 79, 14]], [[0, 74, 4], [4, 79, 10]]];
  var SHIFT = [0, 0, 2, -2, 3, 1, 5], BPM = [92, 112, 138];
  function engine(ac, dest) {
    var waves = {}, noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), d = noise.getChannelData(0), i;
    for (i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    function pulse(duty) { if (!waves[duty]) { var re = new Float32Array(40), im = new Float32Array(40); for (var n = 1; n < 40; n++) { re[n] = 2 / (n * Math.PI) * Math.sin(2 * Math.PI * n * duty); im[n] = 2 / (n * Math.PI) * (1 - Math.cos(2 * Math.PI * n * duty)); } waves[duty] = ac.createPeriodicWave(re, im); } return waves[duty]; }
    var echo = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain(); echo.delayTime.value = .29; fb.gain.value = .38; wet.gain.value = .5; echo.connect(fb); fb.connect(echo); echo.connect(wet); wet.connect(dest);
    function note(midi, t, len, vol, type, o) {
      o = o || {}; var os = ac.createOscillator(), g = ac.createGain(), f = 440 * Math.pow(2, (midi - 69) / 12);
      if (typeof type === 'number') os.setPeriodicWave(pulse(type)); else os.type = type; os.frequency.setValueAtTime(f, t); if (o.to) os.frequency.exponentialRampToValueAtTime(440 * Math.pow(2, (o.to - 69) / 12), t + len);
      if (o.vib) { var l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .009, t + Math.min(len, .4)); l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t + len + .05); }
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.setValueAtTime(vol, t + len * .55); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      os.connect(g); g.connect(dest); if (o.echo) g.connect(echo); os.start(t); os.stop(t + len + .03);
    }
    function hit(t, len, vol, hp) { var s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = 'highpass'; f.frequency.value = hp; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random() * .5); s.stop(t + len + .02); }
    function kick(t, v) { note(52, t, .16, v, 'sine', { to: 24 }); }
    /* one sixteenth note; n counts from the start of the song */
    function step(n, t, lv, stage, end) {
      var s = n % 16, bar = (n / 16 | 0) % 8, second = (n / 128 | 0) % 2, x = 60 / (end ? 100 : BPM[lv]) / 4, tr = end ? 0 : SHIFT[stage] || 0;
      var root = (end ? END_ROOT : ROOT)[bar] + tr, tri = (end ? END_TRI : TRI)[bar], lead = (end ? END_LEAD : LEAD)[bar];
      if (end) { if (s % 4 === 0) note(root, t, x * 3, .16, 'triangle'); if (s % 2 === 0) note(tri[(s / 2) % 3] + 12, t, x * 1.6, .035, .25, { echo: 1 }); if (s === 0 || s === 10) kick(t, .22); if (s === 4 || s === 12) hit(t, .1, .05, 1800); }
      else if (lv === 0) {
        if (s === 0 || s === 3 || s === 10) note(root, t, x * (s ? 1.6 : 2.6), .2, 'triangle'); if (s === 14 && bar % 2) note(root + 1, t, x * 1.5, .16, 'triangle');
        if (s === 0 || s === 2) kick(t, s ? .13 : .22); if (s % 4 === 2) note(tri[(n / 4 | 0) % 3] + tr, t, x * 1.2, .032, .125, { echo: 1 }); if (s === 12) hit(t, .04, .022, 7000);
      } else if (lv === 1) {
        if (s % 2 === 0) note(root + (s === 6 || s === 14 ? 12 : 0), t, x * 1.4, .2, 'triangle'); note(tri[[0, 1, 2, 1][s % 4]] + tr + (s > 7 ? 12 : 0), t, x * .8, .026, .125, { echo: 1 });
        if (s === 0 || s === 7 || s === 8) kick(t, .28); if (s === 4 || s === 12) hit(t, .12, .1, 1600); if (s % 2 === 0) hit(t, .03, .03, 7500);
      } else {
        note(root + (s % 4 === 3 ? 12 : 0), t, x * .85, .2, 'triangle'); note(root + 12, t, x * .6, .035, .25); note(tri[s % 3] + 12 + tr, t, x * .7, .028, .125, { echo: 1 });
        if (s % 4 === 0 || s === 14) kick(t, .32); if (s === 4 || s === 12 || (bar === 7 && s > 11)) hit(t, .13, .13, 1400); hit(t, .025, s % 2 ? .02 : .04, 8000);
        if (s === 0) { note(tri[2] + 13 + tr, t, x * 2, .03, .5); note(tri[2] + 12 + tr, t + x * 2, x * 2, .03, .5); }
      }
      if (second || lv === 2 || end) lead.forEach(function (l) { if (l[0] === s) { note(l[1] + tr, t, x * l[2] * .95, lv === 2 ? .06 : .05, .25, { vib: 1, echo: 1 }); if (lv === 2) note(l[1] - 12 + tr, t, x * l[2] * .9, .026, .5); } });
      return x;
    }
    return { note: note, hit: hit, kick: kick, step: step };
  }
  function sound() {
    var ac, en, fx, music, sfx, mode = 'off', level = 0, stage = 0, end = false, n = 0, next = 0;
    function start() {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC || ac) return; ac = new AC();
      var comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(ac.destination);
      music = ac.createGain(); sfx = ac.createGain(); music.gain.value = .8; sfx.gain.value = .9; music.connect(comp); sfx.connect(comp); en = engine(ac, music); fx = engine(ac, sfx);
      setInterval(function () {
        if (mode !== 'all' || ac.state !== 'running') return; if (next < ac.currentTime) next = ac.currentTime + .06;
        while (next < ac.currentTime + .3) { next += en.step(n, next, level, stage, end); n++; }
      }, 70);
      document.addEventListener('visibilitychange', function () { if (document.hidden) ac.suspend(); else if (mode !== 'off') ac.resume(); });
    }
    function go(f) { return function (a) { if (mode !== 'off' && ac && ac.state === 'running') f(ac.currentTime + .01, a); }; }
    function duck(t, v, len) { var g = music.gain; g.cancelScheduledValues(t); g.setValueAtTime(v, t); g.setValueAtTime(v, t + len); g.linearRampToValueAtTime(.8, t + len + .7); }
    return {
      mode: function (m) { mode = m; if (m !== 'off') start(); if (ac) { if (m === 'off') ac.suspend(); else ac.resume(); music.gain.cancelScheduledValues(0); music.gain.value = m === 'all' ? .8 : 0; } },
      mood: function (h, hunted, st, done) { var l = hunted || h >= 70 ? 2 : h >= 35 ? 1 : 0; if (done !== end) n = 0; level = l; stage = st; end = done; },
      key: go(function (t) { fx.note(88 + Math.random() * 5, t, .022, .016, .5); }), run: go(function (t) { fx.note(64, t, .05, .05, .25); fx.note(76, t + .05, .07, .05, .25); }),
      talk: go(function (t, who) { for (var i = 0; i < 7; i++) fx.note((who === 'mara' ? 74 : 50) + Math.random() * 6, t + i * .055, .045, .035, who === 'mara' ? .125 : .5); }),
      blip: go(function (t) { fx.note(83, t, .09, .09, .25); fx.note(78, t + .11, .14, .09, .25); }),
      alarm: go(function (t, lv) { duck(t, .12, 1.5); fx.kick(t, .5); fx.hit(t, .5, .22, 500); for (var i = 0; i < 6; i++) { fx.note(i % 2 ? 70 : 76 + lv, t + i * .24, .22, .12, .25); fx.note(i % 2 ? 69 : 75 + lv, t + i * .24, .22, .07, .5); } fx.note(28, t, 1.4, .2, .25); }),
      win: go(function (t) { duck(t, .15, 1.1); [64, 67, 71, 76, 79, 83].forEach(function (k, i) { fx.note(k, t + i * .08, .12, .09, .25); }); [76, 80, 83, 88].forEach(function (k) { fx.note(k, t + .5, .7, .05, .25, { vib: 1, echo: 1 }); }); fx.kick(t + .5, .4); }),
      burn: go(function (t) { duck(t, .01, 2.4); fx.hit(t, 1, .3, 300); [76, 75, 74, 73, 72, 71, 67, 64, 59, 52].forEach(function (k, i) { fx.note(k, t + .1 + i * .15, .17, .11, .25); fx.note(k - 12, t + .1 + i * .15, .17, .08, .5); }); fx.note(40, t + 1.65, 1.1, .28, 'triangle', { to: 24 }); }),
      tick: go(function (t) { fx.note(86, t, .05, .09, .5); })
    };
  }
  window.BudaFx = { scene: scene, portrait: portrait, eyes: eyes, engine: engine, sound: sound, still: still };
})();

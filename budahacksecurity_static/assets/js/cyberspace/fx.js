/* BUDA-SYS CYBERSPACE — music and sound effects, all synthesised here. comic.js adds the drawings. */
(function () {
  'use strict';
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  window.BudaFx = { engine: engine, sound: sound, still: still };
})();

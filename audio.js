/* Chill Farm: all sound is synthesised. Slow felt piano over warm pads in a soft room, with distant waves. */
const Sound = (() => {
  let ac, music, fx, room, felt, next = 0, bar = 0;
  const set = { music: true, fx: true }, VOL = { music: .8, fx: .5 };
  const hz = m => 440 * 2 ** ((m - 69) / 12), any = a => a[Math.floor(Math.random() * a.length)];
  const BAR = 6.4;                                  /* seconds per chord: unhurried */
  /* bass, chord voicing, notes the melody may rest on */
  const CH = [
    [41, [57, 60, 64, 67], [69, 72, 67]], [40, [55, 59, 62, 67], [67, 71, 64]], [38, [53, 57, 60, 64], [65, 69, 64]], [36, [52, 55, 59, 62], [64, 67, 62]],
    [41, [57, 60, 64, 67], [72, 69, 67]], [43, [53, 57, 59, 64], [65, 67, 62]], [45, [55, 60, 64, 71], [64, 67, 60]], [36, [52, 55, 59, 67], [62, 64, 67]],
  ];
  function build(ctx) {
    ac = ctx; const out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 3; out.connect(ac.destination);
    const warm = ac.createBiquadFilter(); warm.type = 'lowpass'; warm.frequency.value = 2600; warm.connect(out);
    music = ac.createGain(); fx = ac.createGain(); music.gain.value = set.music ? VOL.music : 0; fx.gain.value = set.fx ? VOL.fx : 0; music.connect(warm); fx.connect(out);
    /* a soft room: decaying noise, darker as it fades */
    const n = Math.floor(ac.sampleRate * 3.2), ir = ac.createBuffer(2, n, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { const t = i / n; y += (Math.random() * 2 - 1 - y) * (.5 - .42 * t); d[i] = y * (1 - t) ** 2.6 * Math.min(1, i / 400); } }
    room = ac.createGain(); const cv = ac.createConvolver(), wet = ac.createGain(); cv.buffer = ir; wet.gain.value = .85; room.connect(cv); cv.connect(wet); wet.connect(music);
    felt = ac.createPeriodicWave(new Float32Array(7), new Float32Array([0, 1, .32, .12, .05, .02, .008]));
    /* waves on the shore */
    const m = ac.sampleRate * 6, b = ac.createBuffer(1, m, ac.sampleRate), x = b.getChannelData(0); let y = 0; for (let i = 0; i < m; i++) { y = y * .985 + (Math.random() * 2 - 1) * .1; x[i] = y; } for (let i = 0; i < 9000; i++) x[i] = x[i] * i / 9000 + x[m - 9000 + i] * (1 - i / 9000);
    const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(); s.buffer = b; s.loop = true; s.loopEnd = (m - 9000) / ac.sampleRate; g.gain.value = .035; l.frequency.value = .09; lg.gain.value = .024; l.connect(lg); lg.connect(g.gain); s.connect(g); g.connect(music); s.start(); l.start();
  }
  function piano(m, t, v, d = 4.5) {
    const o = ac.createOscillator(), g = ac.createGain(), f = ac.createBiquadFilter(); o.setPeriodicWave(felt); o.frequency.value = hz(m); o.detune.value = Math.random() * 6 - 3;
    f.type = 'lowpass'; f.frequency.setValueAtTime(1500, t); f.frequency.exponentialRampToValueAtTime(420, t + 1.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .025); g.gain.setTargetAtTime(v * .35, t + .03, .45); g.gain.setTargetAtTime(0, t + 1.2, d / 4);
    o.connect(f); f.connect(g); g.connect(music); g.connect(room); o.start(t); o.stop(t + d + 1);
  }
  function pad(m, t, v) {
    const g = ac.createGain(), f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(320, t); f.frequency.linearRampToValueAtTime(620, t + BAR * .5); f.frequency.linearRampToValueAtTime(320, t + BAR + 2);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 2.4); g.gain.setValueAtTime(v, t + BAR - .6); g.gain.linearRampToValueAtTime(0, t + BAR + 2.2);
    for (const k of [-6, 6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = k; o.connect(f); o.start(t); o.stop(t + BAR + 2.4); } f.connect(g); g.connect(music); g.connect(room);
  }
  function playBar(t) {
    const [bass, ch, top] = CH[bar % 8], soft = () => .8 + Math.random() * .3, late = () => Math.random() * .05;
    pad(ch[0], t, .018); pad(ch[2], t, .014); pad(bass + 12, t, .02);
    piano(bass, t + late(), .15 * soft(), 6);
    ch.forEach((m, i) => piano(m, t + .8 + i * (.13 + Math.random() * .05), .05 * soft(), 5));
    if (Math.random() < .55) [ch[1], ch[3]].forEach((m, i) => piano(m, t + BAR * .625 + i * .2 + late(), .036 * soft(), 4));
    /* a few quiet melody notes, and every fourth bar left empty to breathe */
    if (bar % 4 !== 3 && bar > 0) { const a = any(top); piano(a, t + 1.6 + late(), .075 * soft(), 5); if (Math.random() < .7) piano(a - 2 >= 60 && [0, 2, 4, 5, 7, 9, 11].includes((a - 2) % 12) ? a - 2 : any(top), t + 2.4 + late(), .055 * soft(), 5); if (Math.random() < .5) piano(any(top), t + 4.8 + late(), .06 * soft(), 5); }
    bar++;
  }
  function init() {
    if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    build(new A()); if (ac.state !== 'running') ac.resume().catch(() => {});
    next = ac.currentTime + .4; setInterval(loop, 250);
  }
  function loop() { if (ac.state !== 'running' || !set.music) return; if (next < ac.currentTime) next = ac.currentTime + .2; while (next < ac.currentTime + 1) { playBar(next); next += BAR; } }
  /* effects: short, round and quiet */
  function tone(m, t, d, v, a = .012) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = hz(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(fx); o.start(t); o.stop(t + d + .05); return o; }
  function noise(d, v, f0, f1, q = 1) {
    const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * d, ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
    const l = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime; l.type = 'bandpass'; l.Q.value = q; l.frequency.setValueAtTime(f0, t); l.frequency.linearRampToValueAtTime(f1, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + d * .25); g.gain.linearRampToValueAtTime(0, t + d); n.buffer = b; n.connect(l); l.connect(g); g.connect(fx); n.start();
  }
  const roll = (ms, gap, d, v) => ms.forEach((m, i) => tone(m, ac.currentTime + i * gap, d, v));
  const bend = (a, b, d, v) => { const t = ac.currentTime; tone(a, t, d, v).frequency.exponentialRampToValueAtTime(hz(b), t + d * .6); };
  const FX = {
    tap: () => tone(67, ac.currentTime, .12, .07), plant: () => { noise(.14, .16, 420, 260, .8); tone(48, ac.currentTime, .16, .2); }, water: () => noise(.5, .13, 1300, 700, 1.2),
    pick: () => { noise(.1, .1, 1500, 900, .8); tone(any([60, 62, 64, 67]), ac.currentTime + .02, .35, .15); },
    coin: () => roll([72, 76], .09, .7, .08), build: () => roll([55, 60, 64], .12, 1.1, .12), level: () => roll([60, 64, 67, 71], .17, 1.8, .11),
    nope: () => tone(52, ac.currentTime, .22, .12), chirp: () => bend(93, 97, .1, .025), baa: () => { for (let i = 0; i < 6; i++) setTimeout(() => bend(i % 2 ? 66 : 68, i % 2 ? 68 : 65, .075, .05), i * 62); }, moo: () => bend(47, 41, .85, .11), babble: () => { const n = 62 + Math.random() * 11; bend(n, n + Math.random() * 6 - 3, .055, .035); }, cluck: () => { bend(70, 66, .09, .07); setTimeout(() => bend(72, 67, .11, .07), 130); },
  };
  return {
    init, set, build, playBar, BAR, play: n => { if (ac && set.fx && ac.state === 'running') FX[n](); },
    toggle: k => { set[k] = !set[k]; if (ac) (k === 'music' ? music : fx).gain.setTargetAtTime(set[k] ? VOL[k] : 0, ac.currentTime, .4); },
    pause: p => { if (ac) (p ? ac.suspend() : ac.resume()).catch(() => {}); },
  };
})();

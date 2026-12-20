// Music for the Sorting Hat, composed live with the Web Audio API. Each
// ceremony has its own theme, and the melody is improvised over the theme's
// chords, so nothing is downloaded and no two runs play quite the same.
//   const music = createMusic(); music.setTheme('forest'); music.start();
// Browsers only allow sound after a click or tap, so call start() from one.
//
// Themes:
//   hat      a music-box waltz in D minor (the quiz dialog)
//   hall     the Great Hall: a stately processional, horns and timpani, D major
//   wandshop Ollivander's: a curious 6/8 in E minor, harpsichord, celesta, a clock
//   forest   the Forbidden Forest: slow, airy voices and glass bells, D minor
//   owlery   the Owlery: a lullaby with harp and flute, F lydian

const NOTE = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI note → Hz
const pickOne = (arr) => arr[(Math.random() * arr.length) | 0];

// Chords are [bass, ...chord tones] as MIDI notes.
const THEMES = {
  hat: {
    step: 60 / 72 / 2, bar: 6,
    prog: [[38, 62, 65, 69], [34, 62, 65, 70], [43, 62, 67, 70], [45, 61, 64, 69], [38, 62, 65, 69], [41, 65, 69, 72], [36, 64, 67, 72], [45, 61, 64, 69]],
    scale: [62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81], start: 7,
    play(A, i, t, chord, len) {
      if (i === 0) { A.pad([chord[0] + 12, ...chord.slice(1)], t, len * 6, 0.045, 900); A.bell(chord[0] + 24, t, 0.12); }
      const on = i % 2 === 0 ? Math.random() < 0.9 : Math.random() < 0.35;
      if (on) A.bell(A.melody(chord), t + A.humanise(), i % 2 ? 0.12 : 0.18);
    },
  },

  hall: {
    step: 60 / 84 / 2, bar: 8,
    prog: [[38, 62, 66, 69], [43, 62, 67, 71], [47, 62, 66, 71], [45, 61, 64, 69], [43, 62, 67, 71], [42, 62, 66, 69], [40, 64, 67, 71], [45, 61, 64, 69]],
    scale: [62, 64, 66, 67, 69, 71, 73, 74, 76, 78, 79, 81], start: 4,
    play(A, i, t, chord, len) {
      if (i === 0) {
        A.pad([chord[0] + 12, ...chord.slice(1)], t, len * 8, 0.035, 1100);
        A.horn(chord.slice(1).map((n) => n - 12), t, len * 3.6, 0.035);
        A.timp(chord[0], t, 0.55);
      }
      if (i === 4) { A.timp(chord[0] + 7 > 45 ? chord[0] - 5 : chord[0] + 7, t, 0.32); A.horn(chord.slice(1).map((n) => n - 12), t, len * 3.4, 0.025); }
      if (i === 6 && Math.random() < 0.4) A.timp(chord[0], t, 0.18);
      // A broad melody on the beats, doubled by a bell now and then.
      if (i % 2 === 0 && Math.random() < 0.78) {
        const n = A.melody(chord);
        A.horn([n], t, len * (Math.random() < 0.4 ? 3.5 : 1.7), 0.055);
        if (i === 0 && Math.random() < 0.5) A.bell(n + 12, t, 0.07);
      }
      if (i === 7 && Math.random() < 0.3) A.bell(A.melody(chord) + 12, t, 0.05);
    },
  },

  wandshop: {
    step: 0.28, bar: 6,
    prog: [[40, 64, 67, 71], [36, 64, 67, 72], [45, 64, 69, 72], [47, 63, 66, 71], [40, 64, 67, 71], [43, 62, 67, 71], [45, 64, 69, 72], [47, 63, 66, 69]],
    scale: [64, 66, 67, 69, 71, 72, 75, 76, 78, 79, 81, 83], start: 4,
    arp: [1, 2, 3, 2, 1, 2],
    play(A, i, t, chord, len) {
      if (i === 0) { A.pluck(chord[0], t, 0.32, 600); A.pad(chord.slice(1), t, len * 6, 0.018, 700); }
      if (i === 3) A.pluck(chord[0] + 7, t, 0.22, 600);
      // Harpsichord arpeggio, and the shop's clock.
      A.pluck(chord[this.arp[i]], t + A.humanise(), 0.06, 2600);
      A.tick(t, i % 3 === 0 ? 0.05 : 0.025, i % 2 ? 2600 : 1900);
      // Celesta melody, light and a little mischievous.
      const on = i === 0 || i === 3 ? Math.random() < 0.85 : Math.random() < 0.28;
      if (on) A.bell(A.melody(chord) + 12, t + A.humanise(), i % 3 ? 0.07 : 0.11, 1.4);
    },
  },

  forest: {
    step: 0.5, bar: 8,
    prog: [[38, 62, 65, 69], [34, 62, 65, 70], [41, 60, 65, 69], [36, 60, 64, 67], [38, 62, 65, 69], [43, 62, 67, 70], [34, 62, 65, 70], [45, 61, 64, 69]],
    scale: [62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81], start: 6,
    arp: [1, 2, 3, 2, 1, 2, 3, 2],
    play(A, i, t, chord, len) {
      if (i === 0) { A.choir(chord.slice(1), t, len * 8, 0.03); A.heart(chord[0], t, 0.22); }
      if (i === 1) A.heart(chord[0], t, 0.12);
      // A soft harp under everything, with gaps.
      if (Math.random() < 0.62) A.harp(chord[this.arp[i]] + (i > 3 ? 12 : 0), t + A.humanise(), 0.045);
      // Glass bells, high and far away.
      if (Math.random() < (i === 0 ? 0.7 : 0.2)) A.bell(A.melody(chord) + 12, t + A.humanise(), 0.075, 3.2);
    },
  },

  owlery: {
    step: 0.42, bar: 6,
    prog: [[41, 65, 69, 72], [40, 64, 67, 72], [38, 62, 65, 69], [34, 62, 65, 70], [41, 65, 69, 72], [45, 64, 69, 72], [43, 62, 67, 70], [36, 64, 67, 72]],
    scale: [65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84], start: 4,
    arp: [0, 1, 2, 3, 2, 1],
    play(A, i, t, chord, len) {
      if (i === 0) A.pad([chord[0] + 12, ...chord.slice(1)], t, len * 6, 0.022, 800);
      const n = this.arp[i] === 0 ? chord[0] + 12 : chord[this.arp[i]];
      A.harp(n + (i >= 2 && i <= 4 ? 12 : 0), t + A.humanise(), 0.07);
      if (i === 0 && Math.random() < 0.85) A.flute(A.melody(chord), t, len * 3.6, 0.07);
      if (i === 4 && Math.random() < 0.6) A.flute(A.melody(chord), t, len * 1.8, 0.055);
      if (i === 3 && Math.random() < 0.05) A.hoot(t, 0.05);
    },
  },
};

export function createMusic() {
  let ctx = null, master, bus, direct, timer = 0, next = 0, step = 0, chordIndex = 0, melody = 7, playing = false;
  let muted = false;
  let droneNodes = null;
  let theme = THEMES.hat;
  let noiseBuf = null;

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    // Effects bypass the music's fades, but not the mute.
    direct = ctx.createGain();
    direct.gain.value = muted ? 0 : 1;
    direct.connect(comp);

    // A dark, simple reverb: two feedback delays through low-pass filters.
    bus = ctx.createGain();
    bus.connect(master);
    for (const [time, fb] of [[0.31, 0.42], [0.47, 0.36]]) {
      const d = ctx.createDelay(1);
      d.delayTime.value = time;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = 2200;
      const g = ctx.createGain();
      g.gain.value = fb;
      bus.connect(d); d.connect(lp); lp.connect(g); g.connect(d); g.connect(master);
    }
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }

  /* ---------------------------------------------------------- instruments */
  function env(time, attack, peak, release, dest = bus) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(peak, time + attack);
    g.gain.exponentialRampToValueAtTime(0.0008, time + attack + release);
    g.connect(dest);
    return g;
  }
  function osc(type, hz, time, stop, dest, detune = 0) {
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = hz; o.detune.value = detune;
    o.connect(dest); o.start(time); o.stop(stop);
    return o;
  }
  function noise(time, len, dest) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf; src.loop = true;
    src.connect(dest); src.start(time, Math.random()); src.stop(time + len);
    return src;
  }

  const A = {
    humanise: () => (Math.random() - 0.5) * 0.014,
    // Next melody note: a gentle random walk that leans toward chord tones.
    melody(chord) {
      const scale = theme.scale;
      const tones = chord.slice(1).flatMap((n) => [n, n + 12]);
      let i = Math.max(0, Math.min(scale.length - 1, melody + pickOne([-2, -1, -1, 0, 1, 1, 2])));
      if (Math.random() < 0.55) {
        const near = tones.reduce((a, b) => (Math.abs(b - scale[i]) < Math.abs(a - scale[i]) ? b : a));
        const j = scale.indexOf(near);
        if (j >= 0) i = j;
      }
      melody = i;
      return scale[i];
    },
    // Music-box bell: a sine with quiet, quickly fading overtones.
    bell(midi, time, vel = 0.2, decay = 2.4) {
      const f = NOTE(midi);
      const out = env(time, 0.005, vel, decay);
      for (const [ratio, level, d] of [[1, 1, decay], [2, 0.25, 0.8], [3.01, 0.12, 0.35], [4.2, 0.06, 0.2]]) {
        const g = ctx.createGain();
        g.gain.setValueAtTime(level, time);
        g.gain.exponentialRampToValueAtTime(0.0008, time + d);
        g.connect(out);
        osc('sine', f * ratio, time, time + decay + 0.1, g);
      }
    },
    // String pad: detuned saws through a soft low-pass.
    pad(notes, time, length, level = 0.045, cutoff = 900) {
      const out = ctx.createGain();
      out.gain.setValueAtTime(0, time);
      out.gain.linearRampToValueAtTime(level, time + 1.2);
      out.gain.setValueAtTime(level, time + length - 0.6);
      out.gain.linearRampToValueAtTime(0, time + length + 0.8);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = cutoff; lp.Q.value = 0.4;
      lp.connect(out); out.connect(bus);
      for (const n of notes) for (const d of [-7, 6]) osc('sawtooth', NOTE(n), time, time + length + 1, lp, d);
    },
    // Brass: saws whose filter opens as the note speaks.
    horn(notes, time, length, vel = 0.05) {
      const out = ctx.createGain();
      out.gain.setValueAtTime(0, time);
      out.gain.linearRampToValueAtTime(vel, time + 0.09);
      out.gain.setValueAtTime(vel * 0.85, time + Math.max(0.1, length - 0.25));
      out.gain.linearRampToValueAtTime(0, time + length + 0.35);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = 1.2;
      lp.frequency.setValueAtTime(300, time);
      lp.frequency.linearRampToValueAtTime(1500, time + 0.12);
      lp.frequency.linearRampToValueAtTime(950, time + 0.6);
      lp.connect(out); out.connect(bus);
      for (const n of notes) for (const d of [-5, 4]) osc('sawtooth', NOTE(n), time, time + length + 0.4, lp, d);
    },
    // Plucked strings: harpsichord when bright, pizzicato when dark.
    pluck(midi, time, vel = 0.1, bright = 2000) {
      const out = env(time, 0.003, vel, 0.5 + (2600 - bright) / 4000);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass'; lp.Q.value = 2;
      lp.frequency.setValueAtTime(bright, time);
      lp.frequency.exponentialRampToValueAtTime(200, time + 0.4);
      lp.connect(out);
      osc('sawtooth', NOTE(midi), time, time + 1, lp);
    },
    // Harp: a triangle and its octave, ringing softly.
    harp(midi, time, vel = 0.06) {
      const out = env(time, 0.004, vel, 1.8);
      osc('triangle', NOTE(midi), time, time + 2, out);
      const g = ctx.createGain(); g.gain.value = 0.3; g.connect(out);
      osc('sine', NOTE(midi) * 2, time, time + 2, g);
    },
    // Flute: a sine with vibrato and a little breath.
    flute(midi, time, length, vel = 0.06) {
      const out = ctx.createGain();
      out.gain.setValueAtTime(0, time);
      out.gain.linearRampToValueAtTime(vel, time + 0.12);
      out.gain.setValueAtTime(vel * 0.8, time + Math.max(0.15, length - 0.2));
      out.gain.linearRampToValueAtTime(0, time + length + 0.25);
      out.connect(bus);
      const o = osc('sine', NOTE(midi), time, time + length + 0.3, out);
      const vib = ctx.createOscillator(); vib.frequency.value = 5.2;
      const depth = ctx.createGain(); depth.gain.setValueAtTime(0, time); depth.gain.linearRampToValueAtTime(NOTE(midi) * 0.006, time + 0.4);
      vib.connect(depth).connect(o.frequency); vib.start(time); vib.stop(time + length + 0.3);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = NOTE(midi) * 2; bp.Q.value = 3;
      const breath = ctx.createGain(); breath.gain.value = 0.18;
      bp.connect(breath).connect(out);
      noise(time, length + 0.3, bp);
    },
    // Voices: slow-breathing triangles through a vowel-like band.
    choir(notes, time, length, level = 0.03) {
      const out = ctx.createGain();
      out.gain.setValueAtTime(0, time);
      out.gain.linearRampToValueAtTime(level, time + 2);
      out.gain.setValueAtTime(level, time + length - 1);
      out.gain.linearRampToValueAtTime(0, time + length + 1.5);
      const bp = ctx.createBiquadFilter(); bp.type = 'lowpass'; bp.frequency.value = 1300; bp.Q.value = 0.7;
      bp.connect(out); out.connect(bus);
      for (const n of notes) for (const d of [-9, 0, 8]) {
        const o = osc('triangle', NOTE(n), time, time + length + 1.6, bp, d);
        const vib = ctx.createOscillator(); vib.frequency.value = 4.4 + Math.random();
        const depth = ctx.createGain(); depth.gain.value = 3;
        vib.connect(depth).connect(o.detune); vib.start(time); vib.stop(time + length + 1.6);
      }
    },
    // Timpani: a low sine that drops in pitch, with a soft skin noise.
    timp(midi, time, vel = 0.4) {
      const out = env(time, 0.005, vel, 1.4);
      const o = osc('sine', NOTE(midi) * 1.6, time, time + 1.5, out);
      o.frequency.exponentialRampToValueAtTime(NOTE(midi), time + 0.12);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
      lp.connect(env(time, 0.002, vel * 0.25, 0.25));
      noise(time, 0.3, lp);
    },
    // A slow, soft pulse in the bass.
    heart(midi, time, vel = 0.2) {
      const out = env(time, 0.03, vel, 0.6);
      osc('sine', NOTE(midi), time, time + 0.7, out);
    },
    // A clock's tick.
    tick(time, vel = 0.04, hz = 2200) {
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = hz; bp.Q.value = 8;
      bp.connect(env(time, 0.001, vel, 0.05));
      noise(time, 0.06, bp);
    },
    // An owl, far off: two soft falling hoots.
    hoot(time, vel = 0.06, dest = bus) {
      for (const [dt, len] of [[0, 0.3], [0.45, 0.7]]) {
        const out = env(time + dt, 0.06, vel, len, dest);
        const o = osc('sine', 420, time + dt, time + dt + len + 0.1, out);
        o.frequency.setValueAtTime(440, time + dt);
        o.frequency.exponentialRampToValueAtTime(370, time + dt + len);
      }
    },
  };

  // Schedule a little ahead of time.
  function schedule() {
    if (ctx.state !== 'running') return; // the browser is holding audio back until a click
    next = Math.max(next, ctx.currentTime + 0.05);
    while (next < ctx.currentTime + 0.3) {
      const chord = theme.prog[chordIndex];
      theme.play(A, step % theme.bar, next, chord, theme.step);
      next += theme.step;
      step += 1;
      if (step % theme.bar === 0) chordIndex = (chordIndex + 1) % theme.prog.length;
    }
  }

  function ramp(to, seconds) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(to, t + seconds);
  }

  const level = () => (muted ? 0 : 0.8);
  const ready = () => { if (!ctx) setup(); ctx.resume(); return !muted; };

  return {
    get playing() { return playing; },
    // Pick a theme; switching while playing starts it from its first chord.
    setTheme(name) {
      const t = THEMES[name] || THEMES.hat;
      if (t === theme) return;
      theme = t;
      step = 0; chordIndex = 0; melody = t.start;
    },
    start() {
      if (!ctx) setup();
      ctx.resume();
      if (!playing) {
        playing = true;
        next = Math.max(next, ctx.currentTime + 0.1);
        clearInterval(timer);
        timer = setInterval(schedule, 60);
        schedule();
      }
      ramp(level(), 1.5);
    },
    // Fade out and stop scheduling new notes.
    fadeOut(seconds = 1.6) {
      if (!ctx || !playing) return;
      playing = false;
      ramp(0, seconds);
      setTimeout(() => { if (!playing) clearInterval(timer); }, seconds * 1000);
    },
    setMuted(value) {
      muted = value;
      if (!ctx) return;
      ramp(playing ? level() : 0, 0.4);
      direct.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.1);
      if (droneNodes) droneNodes.out.gain.setTargetAtTime(muted ? 0 : 0.09, ctx.currentTime, 0.3);
    },
    // A rising sparkle for a result, in the theme's key.
    chime() {
      if (!ready()) return;
      const t = ctx.currentTime + 0.05;
      const root = theme.scale[0];
      [0, 4, 7, 12, 16, 19, 24].map((n, i) => [theme.scale.find((s) => s >= root + n) || root + n, i])
        .forEach(([n, i]) => {
          const out = env(t + i * 0.09, 0.005, 0.18, 2.2, direct);
          osc('sine', NOTE(n), t + i * 0.09, t + i * 0.09 + 2.3, out);
          const g = ctx.createGain(); g.gain.value = 0.2; g.connect(out);
          osc('sine', NOTE(n) * 2, t + i * 0.09, t + i * 0.09 + 1, g);
        });
    },
    // A cold, low drone (dementors). It plays even after the music has faded.
    drone(on) {
      if (!ctx) setup();
      ctx.resume();
      if (on && !droneNodes && !muted) {
        const out = ctx.createGain();
        out.gain.setValueAtTime(0, ctx.currentTime);
        out.gain.linearRampToValueAtTime(0.09, ctx.currentTime + 3);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass'; lp.frequency.value = 420;
        lp.connect(out).connect(ctx.destination);
        const lfo = ctx.createOscillator();
        lfo.frequency.value = 0.15;
        const depth = ctx.createGain();
        depth.gain.value = 180;
        lfo.connect(depth).connect(lp.frequency);
        const oscs = [[36.71, 'sine', 0], [55.0, 'triangle', -9], [77.78, 'sine', 7]].map(([hz, type, detune]) => {
          const o = ctx.createOscillator();
          o.type = type; o.frequency.value = hz; o.detune.value = detune;
          o.connect(lp); o.start();
          return o;
        });
        lfo.start();
        droneNodes = { out, oscs: [...oscs, lfo] };
      } else if (!on && droneNodes) {
        const { out, oscs } = droneNodes;
        droneNodes = null;
        out.gain.cancelScheduledValues(ctx.currentTime);
        out.gain.setValueAtTime(out.gain.value, ctx.currentTime);
        out.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5);
        oscs.forEach((o) => o.stop(ctx.currentTime + 1.6));
      }
    },
    // A rush of air rising in pitch: a spell leaving the wand.
    swell() {
      if (!ready()) return;
      const t = ctx.currentTime, len = 2.2;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(300, t);
      bp.frequency.exponentialRampToValueAtTime(5200, t + len * 0.8);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.35, t + 0.5);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      bp.connect(g).connect(direct);
      noise(t, len, bp);
    },
    // Crackling sparks: the right wand.
    sparks(seconds = 2.4) {
      if (!ready()) return;
      const t = ctx.currentTime;
      for (let i = 0; i < seconds * 34; i++) {
        const at = t + Math.random() * seconds * (0.4 + 0.6 * Math.random());
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2500 + Math.random() * 4000;
        hp.connect(env(at, 0.001, 0.05 + Math.random() * 0.1, 0.03 + Math.random() * 0.05, direct));
        noise(at, 0.1, hp);
      }
      [0, 4, 7, 12].forEach((n, i) => A.bell(theme.scale[0] + 12 + n, t + 0.15 + i * 0.07, 0.08, 1.6));
    },
    // A misfire: a dull thump, a puff of smoke, a sad falling note.
    misfire() {
      if (!ready()) return;
      const t = ctx.currentTime;
      const out = env(t, 0.004, 0.5, 0.5, direct);
      const o = osc('sine', 160, t, t + 0.6, out);
      o.frequency.exponentialRampToValueAtTime(45, t + 0.4);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(1800, t); lp.frequency.exponentialRampToValueAtTime(200, t + 0.6);
      lp.connect(env(t, 0.01, 0.3, 0.7, direct));
      noise(t, 0.8, lp);
      const sad = env(t + 0.25, 0.02, 0.06, 0.6, direct);
      const s = osc('triangle', 520, t + 0.25, t + 0.9, sad);
      s.frequency.exponentialRampToValueAtTime(260, t + 0.85);
    },
    // A drum roll that builds, for the Hat's decision.
    roll(seconds = 2.6) {
      if (!ready()) return;
      const t = ctx.currentTime;
      for (let x = 0; x < seconds; x += 0.07) A.timp(38, t + x, 0.06 + (x / seconds) * 0.3);
      A.timp(38, t + seconds, 0.8);
    },
    // The hall erupts: a swell of voices and applause.
    cheer(seconds = 3.5) {
      if (!ready()) return;
      const t = ctx.currentTime;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100; bp.Q.value = 0.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.3);
      g.gain.setValueAtTime(0.2, t + seconds * 0.5);
      g.gain.linearRampToValueAtTime(0, t + seconds);
      bp.connect(g).connect(direct);
      noise(t, seconds, bp);
      for (let i = 0; i < seconds * 40; i++) {
        const at = t + 0.1 + Math.random() * seconds * 0.85;
        const hp = ctx.createBiquadFilter(); hp.type = 'bandpass'; hp.frequency.value = 1400 + Math.random() * 1800; hp.Q.value = 1.5;
        hp.connect(env(at, 0.001, 0.08 * (1 - (at - t) / seconds) + 0.02, 0.04, direct));
        noise(at, 0.06, hp);
      }
      A.horn([62, 66, 69], t, 1.6, 0.06); A.horn([74], t + 0.3, 1.4, 0.05);
    },
    // An owl calls (the Owlery's finale).
    hoot() { if (ready()) A.hoot(ctx.currentTime + 0.05, 0.16, direct); },
    // Wing beats.
    flutter(beats = 6) {
      if (!ready()) return;
      const t = ctx.currentTime;
      for (let i = 0; i < beats; i++) {
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 700; bp.Q.value = 0.8;
        bp.connect(env(t + i * 0.16, 0.03, 0.18 * (1 - i / beats) + 0.04, 0.12, direct));
        noise(t + i * 0.16, 0.2, bp);
      }
    },
    pause() { if (ctx) ctx.suspend(); },
    resume() { if (ctx && playing) ctx.resume(); },
  };
}

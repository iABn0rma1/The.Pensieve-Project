// Music for the Sorting Hat, composed live with the Web Audio API: a soft
// string pad under a music-box melody that wanders over a slow minor-key
// waltz. Nothing is downloaded, and no two runs play quite the same.
//   const music = createMusic(); music.start(); music.fadeOut(); music.chime();
// Browsers only allow sound after a click or tap, so call start() from one.

const NOTE = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI note → Hz

// D minor, in 3/4: Dm – B♭ – Gm – A, then Dm – F – C – A.
// Each chord: [bass, ...chord tones] as MIDI notes.
const PROGRESSION = [
  [38, 62, 65, 69], [34, 62, 65, 70], [43, 62, 67, 70], [45, 61, 64, 69],
  [38, 62, 65, 69], [41, 65, 69, 72], [36, 64, 67, 72], [45, 61, 64, 69],
];
const SCALE = [62, 64, 65, 67, 69, 70, 72, 74, 76, 77, 79, 81]; // D minor, two octaves
const BEAT = 60 / 72; // seconds per beat (72 bpm)

export function createMusic() {
  let ctx = null, master, bus, timer = 0, next = 0, step = 0, chordIndex = 0, melody = 7, playing = false;
  let muted = false;

  function setup() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);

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
  }

  // Music-box bell: a sine with a quiet, quickly fading overtone.
  function bell(midi, time, vel = 0.22) {
    const f = NOTE(midi);
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, time);
    out.gain.linearRampToValueAtTime(vel, time + 0.005);
    out.gain.exponentialRampToValueAtTime(0.0008, time + 2.4);
    out.connect(bus);
    for (const [ratio, level, decay] of [[1, 1, 2.4], [2, 0.25, 0.8], [3.01, 0.12, 0.35], [4.2, 0.06, 0.2]]) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * ratio;
      const g = ctx.createGain();
      g.gain.setValueAtTime(level, time);
      g.gain.exponentialRampToValueAtTime(0.0008, time + decay);
      o.connect(g).connect(out);
      o.start(time); o.stop(time + 2.5);
    }
  }

  // String pad for one chord: detuned saws through a soft low-pass.
  function pad(notes, time, length) {
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, time);
    out.gain.linearRampToValueAtTime(0.045, time + 1.2);
    out.gain.setValueAtTime(0.045, time + length - 0.6);
    out.gain.linearRampToValueAtTime(0, time + length + 0.8);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 900; lp.Q.value = 0.4;
    lp.connect(out); out.connect(bus);
    for (const n of notes) {
      for (const detune of [-7, 6]) {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = NOTE(n);
        o.detune.value = detune;
        o.connect(lp);
        o.start(time); o.stop(time + length + 1);
      }
    }
  }

  // Next melody note: a gentle random walk that leans toward chord tones.
  function pickMelody(chord) {
    const tones = chord.slice(1).flatMap((n) => [n, n + 12]);
    const moves = [-2, -1, -1, 0, 1, 1, 2];
    let i = Math.max(0, Math.min(SCALE.length - 1, melody + moves[(Math.random() * moves.length) | 0]));
    if (Math.random() < 0.55) {
      // Snap to the nearest chord tone.
      const near = tones.reduce((a, b) => (Math.abs(b - SCALE[i]) < Math.abs(a - SCALE[i]) ? b : a));
      const j = SCALE.indexOf(near);
      if (j >= 0) i = j;
    }
    melody = i;
    return SCALE[i];
  }

  // One bar of 3/4 = 6 eighth notes. Schedule a little ahead of time.
  function schedule() {
    if (ctx.state !== 'running') return; // the browser is holding audio back until a click
    next = Math.max(next, ctx.currentTime + 0.05);
    while (next < ctx.currentTime + 0.25) {
      const chord = PROGRESSION[chordIndex];
      const eighth = step % 6;
      if (eighth === 0) {
        pad([chord[0] + 12, ...chord.slice(1)], next, BEAT * 3);
        bell(chord[0] + 24, next, 0.12);
      }
      // Melody on most eighths, with rests so it breathes.
      const play = eighth === 0 || eighth === 2 || eighth === 4 ? Math.random() < 0.9 : Math.random() < 0.35;
      if (play) bell(pickMelody(chord), next + (Math.random() - 0.5) * 0.012, eighth % 2 ? 0.12 : 0.18);
      next += BEAT / 2;
      step += 1;
      if (step % 6 === 0) chordIndex = (chordIndex + 1) % PROGRESSION.length;
    }
  }

  function ramp(to, seconds) {
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    master.gain.setValueAtTime(master.gain.value, t);
    master.gain.linearRampToValueAtTime(to, t + seconds);
  }

  const level = () => (muted ? 0 : 0.8);

  return {
    get playing() { return playing; },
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
      if (ctx) ramp(playing ? level() : 0, 0.4);
    },
    // A rising sparkle for a result.
    chime() {
      if (!ctx || muted) return;
      ctx.resume();
      ramp(0.8, 0.05);
      const t = ctx.currentTime + 0.05;
      [62, 65, 69, 74, 77, 81, 86].forEach((n, i) => bell(n, t + i * 0.09, 0.2));
      setTimeout(() => { if (!playing) ramp(0, 2.5); }, 2600);
    },
    pause() { if (ctx) ctx.suspend(); },
    resume() { if (ctx && playing) ctx.resume(); },
  };
}

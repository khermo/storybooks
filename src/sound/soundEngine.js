/**
 * A tiny, dependency-free audio engine. Every sound is synthesized gently
 * with the Web Audio API, so there are no audio files to download and nothing
 * ever plays before a grown-up or little reader taps the screen.
 */

let audioContext = null;
let masterGain = null;
let noiseBuffer = null;

function getContext() {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioContext) {
    audioContext = new AudioCtx();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0.5;
    masterGain.connect(audioContext.destination);
  }
  return audioContext;
}

export function ensureAudio() {
  const ctx = getContext();
  if (!ctx) return null;
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

export function suspendAudio() {
  if (audioContext && audioContext.state === 'running') {
    audioContext.suspend().catch(() => {});
  }
}

function getNoiseBuffer(ctx) {
  if (!noiseBuffer) {
    const length = Math.floor(ctx.sampleRate * 0.5);
    noiseBuffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}

function tone(ctx, { freq, to, start = 0, dur = 0.25, type = 'sine', gain = 0.07, attack = 0.012, filter = null, vibrato = null }) {
  const t0 = ctx.currentTime + start;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);

  if (vibrato) {
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = vibrato.rate || 5.5;
    lfoGain.gain.value = vibrato.depth || 6;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start(t0);
    lfo.stop(t0 + dur + 0.05);
  }

  let node = osc;
  if (filter) {
    const biquad = ctx.createBiquadFilter();
    biquad.type = filter.type || 'lowpass';
    biquad.frequency.value = filter.freq || 1200;
    biquad.Q.value = filter.q || 0.7;
    node.connect(biquad);
    node = biquad;
  }
  node.connect(amp);
  amp.connect(masterGain);

  const peak = Math.max(0.0001, gain);
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(peak, t0 + Math.max(0.005, attack));
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

  osc.start(t0);
  osc.stop(t0 + dur + 0.04);
}

function noise(ctx, { start = 0, dur = 0.16, gain = 0.035, freq = 2400, q = 0.9, type = 'bandpass' }) {
  const t0 = ctx.currentTime + start;
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = freq;
  filter.Q.value = q;
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(filter);
  filter.connect(amp);
  amp.connect(masterGain);
  src.start(t0);
  src.stop(t0 + dur + 0.03);
}

const RECIPES = {
  open(ctx) {
    tone(ctx, { freq: 523.25, start: 0, dur: 0.42, type: 'sine', gain: 0.07 });
    tone(ctx, { freq: 659.25, start: 0.08, dur: 0.46, type: 'sine', gain: 0.065 });
    tone(ctx, { freq: 783.99, start: 0.16, dur: 0.55, type: 'sine', gain: 0.06 });
    tone(ctx, { freq: 1046.5, start: 0.25, dur: 0.6, type: 'triangle', gain: 0.035 });
  },
  chime(ctx) {
    tone(ctx, { freq: 659.25, dur: 0.36, type: 'sine', gain: 0.075 });
    tone(ctx, { freq: 987.77, start: 0.07, dur: 0.5, type: 'sine', gain: 0.05 });
  },
  sparkle(ctx) {
    [1568, 2093, 2637, 3136].forEach((freq, i) => {
      tone(ctx, { freq, start: i * 0.045, dur: 0.32, type: 'sine', gain: 0.035 });
    });
    noise(ctx, { dur: 0.22, gain: 0.018, freq: 5200, q: 1.4 });
  },
  magic(ctx) {
    [880, 1174.66, 1318.5, 1760].forEach((freq, i) => {
      tone(ctx, { freq, start: i * 0.055, dur: 0.4, type: 'triangle', gain: 0.035 });
    });
  },
  benny(ctx) {
    tone(ctx, { freq: 261.63, dur: 0.3, type: 'triangle', gain: 0.08 });
    tone(ctx, { freq: 392, start: 0.1, dur: 0.42, type: 'sine', gain: 0.07 });
    tone(ctx, { freq: 523.25, start: 0.21, dur: 0.5, type: 'sine', gain: 0.045 });
  },
  ruby(ctx) {
    tone(ctx, { freq: 587.33, to: 880, dur: 0.16, type: 'triangle', gain: 0.055 });
    tone(ctx, { freq: 880, start: 0.12, dur: 0.18, type: 'sine', gain: 0.055 });
    tone(ctx, { freq: 1174.66, start: 0.23, dur: 0.3, type: 'sine', gain: 0.05 });
  },
  ollie(ctx) {
    tone(ctx, { freq: 349.23, to: 293.66, start: 0, dur: 0.3, type: 'sine', gain: 0.085, vibrato: { rate: 6, depth: 5 } });
    tone(ctx, { freq: 392, to: 329.63, start: 0.3, dur: 0.36, type: 'sine', gain: 0.075, vibrato: { rate: 6, depth: 5 } });
  },
  snowball(ctx) {
    tone(ctx, { freq: 300, to: 720, dur: 0.18, type: 'sine', gain: 0.075 });
    tone(ctx, { freq: 720, to: 520, start: 0.14, dur: 0.22, type: 'sine', gain: 0.055 });
    tone(ctx, { freq: 1046.5, start: 0.29, dur: 0.36, type: 'triangle', gain: 0.045 });
  },
  santa(ctx) {
    const ho = (start, from, to, gain) => {
      tone(ctx, { freq: from, to, start, dur: 0.26, type: 'sawtooth', gain, filter: { type: 'lowpass', freq: 620, q: 0.7 }, vibrato: { rate: 5, depth: 3 } });
      tone(ctx, { freq: from / 2, to: to / 2, start, dur: 0.26, type: 'sine', gain: gain * 0.8 });
    };
    ho(0, 196, 155, 0.055);
    ho(0.24, 174.6, 138.6, 0.05);
    ho(0.48, 155.6, 123.5, 0.048);
    // A tiny sleigh-bell shimmer after the jolly ho-ho-ho.
    [2093, 2637, 3136].forEach((freq, i) => tone(ctx, { freq, start: 0.76 + i * 0.05, dur: 0.35, type: 'sine', gain: 0.022 }));
  },
  star(ctx) {
    [1046.5, 1318.5, 1568, 2093].forEach((freq, i) => {
      tone(ctx, { freq, start: i * 0.075, dur: 0.62, type: 'sine', gain: 0.055 });
    });
    tone(ctx, { freq: 2093, start: 0.3, dur: 1.1, type: 'sine', gain: 0.028 });
  },
  lights(ctx) {
    [659.25, 783.99, 880, 1046.5, 1174.66, 1318.5].forEach((freq, i) => {
      tone(ctx, { freq, start: i * 0.055, dur: 0.3, type: 'triangle', gain: 0.04 });
    });
  },
  present(ctx) {
    noise(ctx, { dur: 0.2, gain: 0.035, freq: 3200, q: 0.7 });
    tone(ctx, { freq: 523.25, start: 0.09, dur: 0.28, type: 'sine', gain: 0.06 });
    tone(ctx, { freq: 783.99, start: 0.19, dur: 0.35, type: 'sine', gain: 0.055 });
    tone(ctx, { freq: 1046.5, start: 0.28, dur: 0.4, type: 'triangle', gain: 0.035 });
  },
  hug(ctx) {
    [261.63, 329.63, 392, 523.25].forEach((freq, i) => {
      tone(ctx, { freq, start: i * 0.07, dur: 0.95, type: 'sine', gain: 0.045, attack: 0.16 });
    });
  },
  dino(ctx) {
    // A gentle little "rawr" with a friendly wobble.
    tone(ctx, { freq: 300, to: 392, dur: 0.16, type: 'triangle', gain: 0.075, vibrato: { rate: 16, depth: 12 } });
    tone(ctx, { freq: 392, to: 255, start: 0.15, dur: 0.3, type: 'triangle', gain: 0.07, vibrato: { rate: 14, depth: 9 } });
    noise(ctx, { start: 0.02, dur: 0.2, gain: 0.012, freq: 900, q: 0.8 });
  },
  trixie(ctx) {
    // A honky triceratops hello.
    tone(ctx, { freq: 208, to: 262, dur: 0.18, type: 'triangle', gain: 0.08, filter: { type: 'lowpass', freq: 900, q: 0.8 } });
    tone(ctx, { freq: 262, to: 196, start: 0.16, dur: 0.28, type: 'triangle', gain: 0.075, filter: { type: 'lowpass', freq: 900, q: 0.8 } });
  },
  pip(ctx) {
    // A bright pterodactyl chirp.
    tone(ctx, { freq: 880, to: 1318.5, dur: 0.14, type: 'sine', gain: 0.05 });
    tone(ctx, { freq: 1318.5, to: 1046.5, start: 0.12, dur: 0.22, type: 'sine', gain: 0.045 });
    noise(ctx, { start: 0, dur: 0.2, gain: 0.014, freq: 3200, q: 0.8 });
  },
  sprout(ctx) {
    // Tiny happy peeps for the baby dinosaur.
    tone(ctx, { freq: 880, to: 1174.66, dur: 0.12, type: 'sine', gain: 0.055 });
    tone(ctx, { freq: 1046.5, to: 1318.5, start: 0.14, dur: 0.14, type: 'sine', gain: 0.05 });
    tone(ctx, { freq: 1318.5, start: 0.3, dur: 0.26, type: 'triangle', gain: 0.035 });
  },
  stomp(ctx) {
    // A soft, friendly footstep.
    tone(ctx, { freq: 120, to: 48, dur: 0.28, type: 'sine', gain: 0.13 });
    noise(ctx, { dur: 0.14, gain: 0.038, freq: 260, q: 0.7, type: 'lowpass' });
  },
  volcano(ctx) {
    // A sleepy rumble followed by a puff of steam.
    noise(ctx, { dur: 0.8, gain: 0.05, freq: 190, q: 0.6, type: 'lowpass' });
    tone(ctx, { freq: 72, to: 52, dur: 0.7, type: 'sine', gain: 0.075, attack: 0.08 });
    noise(ctx, { start: 0.16, dur: 0.5, gain: 0.022, freq: 1400, q: 0.7 });
  },
  egg(ctx) {
    // Tap, tap on a wobbling eggshell.
    noise(ctx, { dur: 0.06, gain: 0.04, freq: 1800, q: 1.2 });
    tone(ctx, { freq: 520, to: 380, dur: 0.1, type: 'triangle', gain: 0.06 });
    noise(ctx, { start: 0.14, dur: 0.06, gain: 0.035, freq: 1500, q: 1.2 });
    tone(ctx, { freq: 460, to: 340, start: 0.14, dur: 0.1, type: 'triangle', gain: 0.05 });
  },
  soft(ctx) {
    tone(ctx, { freq: 392, dur: 0.24, type: 'sine', gain: 0.06 });
  },
};

export function playSound(name) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const recipe = RECIPES[name] || RECIPES.chime;
  // Schedule immediately after resume() so iOS Safari hears the first tap.
  const run = () => {
    try {
      recipe(ctx);
    } catch {
      // Audio should never interrupt the story.
    }
  };
  if (ctx.state === 'suspended') {
    ctx.resume().then(run).catch(() => {});
  } else {
    run();
  }
}

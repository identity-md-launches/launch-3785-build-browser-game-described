// Every sound in STORM, made from noise and oscillators: the gale, the rain,
// the sea along the hull, the sail flogging, a waterspout's roar, a slow cold
// drone that warms with each buoy lit, and the effects. All of it goes to the
// kit's output, so volume, mute and pause just work.
import type { Kit } from '../platform/kit/types';

export type SoundName = 'thunder' | 'crash' | 'crunch' | 'bail' | 'light' | 'reef' | 'warn' | 'gust' | 'win' | 'lose' | 'tack' | 'tide' | 'patch' | 'surf' | 'salvage' | 'broach' | 'peak' | 'deny' | 'bell' | 'horn' | 'gull' | 'creak' | 'strike';

export interface SoundState {
  /** 0 to 1.5: wind strength now, gusts included. */
  wind: number;
  rain: number;
  /** 0 to 1: boat speed. */
  speed: number;
  /** 0 to 1: how hard the sail is flogging. */
  luff: number;
  /** 0 to 1: how close the nearest waterspout is. */
  spout: number;
  /** 0 to 3: buoys lit. */
  lit: number;
  /** 0 to 1: water in the boat, for the slosh. */
  water: number;
  bailing: boolean;
  /** 0 to 1: how far the storm has built. Drives the pulse under the drone. */
  pressure: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName, strength?: number): void;
}

const D = 73.42;
const note = (n: number): number => D * Math.pow(2, n / 12);
const CHORDS: number[][] = [[0, 7, 12, 15], [-4, 3, 8, 12], [-2, 5, 10, 14], [-5, 2, 7, 10]];

export function createSound(kit: Kit): Sound {
  const { ctx, out } = kit.audio;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 4;
  master.connect(comp).connect(out);

  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.2), ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 3);
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.3;
  reverb.connect(wet).connect(master);

  const noise = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate);
  const nd = noise.getChannelData(0);
  for (let i = 0; i < nd.length; i += 1) {
    const white = Math.random() * 2 - 1;
    nd[i] = white;
  }
  const loop = (): AudioBufferSourceNode => {
    const s = ctx.createBufferSource();
    s.buffer = noise;
    s.loop = true;
    s.loopStart = Math.random();
    s.start(0, Math.random() * 2);
    return s;
  };
  const filter = (type: BiquadFilterType, frequency: number, q: number): BiquadFilterNode => {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = frequency;
    f.Q.value = q;
    return f;
  };
  const gain = (value: number): GainNode => {
    const g = ctx.createGain();
    g.gain.value = value;
    return g;
  };

  // The gale: broad noise plus two whistling bands.
  const windBand = filter('bandpass', 500, 0.6);
  const windGain = gain(0);
  loop().connect(windBand).connect(windGain).connect(master);
  const howlA = filter('bandpass', 720, 14);
  const howlB = filter('bandpass', 1130, 18);
  const howlGain = gain(0);
  const howlSource = loop();
  howlSource.connect(howlA).connect(howlGain);
  howlSource.connect(howlB).connect(howlGain);
  howlGain.connect(master);
  howlGain.connect(reverb);
  // Rain.
  const rainFilter = filter('highpass', 3200, 0.4);
  const rainGain = gain(0);
  loop().connect(rainFilter).connect(rainGain).connect(master);
  // The sea along the hull, and the low surge.
  const washFilter = filter('lowpass', 700, 0.5);
  const washGain = gain(0);
  loop().connect(washFilter).connect(washGain).connect(master);
  const surgeFilter = filter('lowpass', 160, 0.7);
  const surgeGain = gain(0.25);
  loop().connect(surgeFilter).connect(surgeGain).connect(master);
  // The sail flogging: noise chopped by a fast square wave.
  const flapFilter = filter('bandpass', 1400, 0.8);
  const flapGain = gain(0);
  const flapChop = ctx.createOscillator();
  flapChop.type = 'square';
  flapChop.frequency.value = 9;
  const flapDepth = gain(0);
  flapChop.connect(flapDepth).connect(flapGain.gain);
  flapChop.start();
  loop().connect(flapFilter).connect(flapGain).connect(master);
  // A waterspout's roar.
  const roarFilter = filter('lowpass', 260, 1.2);
  const roarGain = gain(0);
  loop().connect(roarFilter).connect(roarGain).connect(master);
  // Slosh in the bilge.
  const sloshFilter = filter('bandpass', 380, 2);
  const sloshGain = gain(0);
  loop().connect(sloshFilter).connect(sloshGain).connect(master);

  // The drone: four voices that change chord slowly and brighten as buoys are lit.
  const padFilter = filter('lowpass', 300, 0.9);
  const padGain = gain(0.05);
  padFilter.connect(padGain);
  padGain.connect(master);
  padGain.connect(reverb);
  const voices: OscillatorNode[] = CHORDS[0].map((n, i) => {
    const o = ctx.createOscillator();
    o.type = i % 2 === 0 ? 'sawtooth' : 'triangle';
    o.frequency.value = note(n);
    o.detune.value = (i - 1.5) * 5;
    o.connect(padFilter);
    o.start();
    return o;
  });
  let chordAt = 0;
  let chord = 0;
  let flapLevel = 0;
  let beatAt = 0;

  const envelope = (node: AudioNode, peak: number, attack: number, hold: number, release: number, at: number): GainNode => {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(peak, at + attack);
    g.gain.setValueAtTime(peak, at + attack + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, at + attack + hold + release);
    node.connect(g);
    return g;
  };
  const burst = (type: BiquadFilterType, from: number, to: number, q: number, peak: number, attack: number, release: number, delay = 0, toReverb = 0.5) => {
    const at = ctx.currentTime + delay;
    const s = ctx.createBufferSource();
    s.buffer = noise;
    const f = filter(type, from, q);
    f.frequency.setValueAtTime(from, at);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, to), at + attack + release);
    s.connect(f);
    const g = envelope(f, peak, attack, 0, release, at);
    g.connect(master);
    if (toReverb > 0) { const r = gain(toReverb); g.connect(r).connect(reverb); }
    s.start(at, Math.random() * 1.5);
    s.stop(at + attack + release + 0.1);
  };
  const tone = (type: OscillatorType, frequency: number, peak: number, attack: number, release: number, delay = 0, glide = 1) => {
    const at = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(frequency, at);
    if (glide !== 1) o.frequency.exponentialRampToValueAtTime(frequency * glide, at + attack + release);
    const g = envelope(o, peak, attack, 0, release, at);
    g.connect(master);
    const r = gain(0.6);
    g.connect(r).connect(reverb);
    o.start(at);
    o.stop(at + attack + release + 0.1);
  };

  const play = (name: SoundName, strength = 1) => {
    switch (name) {
      case 'thunder': {
        const delay = 0.2 + (1 - strength) * 2.2;
        burst('lowpass', 900, 60, 0.7, 0.9 * (0.4 + strength * 0.6), 0.03, 2.8, delay, 0.8);
        burst('lowpass', 300, 40, 1, 0.7 * strength, 0.2, 3.5, delay + 0.15, 0.6);
        break;
      }
      case 'crash':
        burst('lowpass', 2400, 200, 0.6, 0.7 * strength, 0.05, 1.6, 0, 0.7);
        burst('bandpass', 900, 300, 0.8, 0.5 * strength, 0.02, 0.9);
        break;
      case 'crunch':
        burst('bandpass', 400, 120, 2, 0.9 * strength, 0.005, 0.5, 0, 0.3);
        tone('sawtooth', 70, 0.3 * strength, 0.005, 0.4, 0, 0.6);
        tone('square', 140, 0.12 * strength, 0.005, 0.15, 0.04, 0.5);
        break;
      case 'bail':
        burst('bandpass', 700 + Math.random() * 300, 1600, 3, 0.28, 0.02, 0.3, 0, 0.1);
        break;
      case 'light':
        [0, 7, 12, 19].forEach((n, i) => tone('sine', note(n + 36), 0.18, 0.01, 2.4, i * 0.12));
        tone('triangle', note(24), 0.15, 0.02, 3);
        break;
      case 'reef':
        tone('sawtooth', 180, 0.08, 0.01, 0.25, 0, 0.7);
        burst('bandpass', 2200, 900, 4, 0.2, 0.01, 0.2);
        break;
      case 'warn':
        tone('sawtooth', note(12), 0.12, 0.25, 1.2, 0, 0.98);
        tone('sawtooth', note(13), 0.1, 0.25, 1.2, 0, 0.98);
        break;
      case 'gust':
        burst('bandpass', 300, 1500, 1.2, 0.35, 0.6, 1.2, 0, 0.4);
        break;
      case 'tack':
        burst('bandpass', 1800, 700, 1, 0.25, 0.01, 0.3);
        tone('triangle', 220, 0.06, 0.005, 0.12);
        break;
      case 'tide':
        tone('sine', note(19), 0.15, 0.01, 1.2);
        tone('sine', note(15), 0.15, 0.01, 1.4, 0.35);
        break;
      case 'patch':
        // Three knocks of a mallet on a wooden plug, and the plug seating.
        [0, 0.28, 0.56].forEach((d, i) => {
          burst('bandpass', 520 + i * 40, 260, 4, 0.5, 0.003, 0.14, d, 0.2);
          tone('triangle', 160 - i * 10, 0.16, 0.003, 0.12, d, 0.7);
        });
        tone('sine', note(31), 0.08, 0.02, 0.6, 0.9);
        break;
      case 'surf':
        // The roar of the sea under the stern, and a rising rush.
        burst('lowpass', 500, 3200, 0.7, 0.7 * strength, 0.4, 1.6, 0, 0.5);
        burst('bandpass', 1200, 2600, 1.2, 0.35 * strength, 0.3, 1.2, 0.1, 0.3);
        tone('triangle', note(24), 0.1, 0.05, 1.2, 0, 1.5);
        break;
      case 'salvage':
        tone('sine', note(43), 0.16, 0.005, 0.5);
        tone('sine', note(50), 0.14, 0.005, 0.8, 0.09);
        burst('bandpass', 900, 500, 2, 0.3, 0.01, 0.25, 0, 0.2);
        break;
      case 'broach':
        burst('lowpass', 1800, 150, 0.6, 0.8, 0.05, 1.8, 0, 0.6);
        tone('sawtooth', 110, 0.14, 0.02, 0.8, 0, 0.6);
        break;
      case 'peak':
        [0, 1, 0, 1].forEach((n, i) => tone('sawtooth', note(n + 7), 0.09, 0.1, 0.9, i * 0.5, 0.99));
        burst('lowpass', 700, 50, 0.7, 0.9, 0.05, 3.5, 0.1, 0.8);
        break;
      case 'deny':
        tone('square', 150, 0.06, 0.005, 0.12);
        tone('square', 120, 0.06, 0.005, 0.14, 0.1);
        break;
      case 'win':
        [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => tone('triangle', note(n + 24), 0.14, 0.02, 1.8, i * 0.14));
        break;
      case 'lose':
        [12, 8, 5, 0].forEach((n, i) => tone('sawtooth', note(n + 12), 0.1, 0.05, 1.6, i * 0.35, 0.97));
        burst('lowpass', 1200, 80, 0.6, 0.7, 0.2, 3, 0, 0.6);
        break;
      case 'bell': {
        // A bell buoy: an inharmonic clang that rings on, quieter with distance.
        const base = 520 + Math.random() * 30;
        [1, 2.76, 5.4, 8.93].forEach((ratio, i) => tone('sine', base * ratio, (0.09 / (i + 1)) * strength, 0.002, 2.6 - i * 0.5));
        break;
      }
      case 'horn':
        // The lighthouse's foghorn: two long low notes.
        tone('sawtooth', 98, 0.08 * strength, 0.4, 2.2, 0, 0.985);
        tone('sawtooth', 98.6, 0.06 * strength, 0.4, 2.2, 0, 0.985);
        tone('sawtooth', 73.4, 0.08 * strength, 0.4, 2.6, 2.4, 0.985);
        break;
      case 'gull': {
        // A gull's cry: a falling, nasal wail, twice.
        const f = 1300 + Math.random() * 300;
        for (const d of [0, 0.32]) {
          const at = ctx.currentTime + d;
          const o = ctx.createOscillator();
          o.type = 'sawtooth';
          o.frequency.setValueAtTime(f, at);
          o.frequency.linearRampToValueAtTime(f * 1.15, at + 0.06);
          o.frequency.exponentialRampToValueAtTime(f * 0.62, at + 0.28);
          const nasal = filter('bandpass', 1800, 4);
          o.connect(nasal);
          const g = envelope(nasal, 0.12 * strength, 0.02, 0.05, 0.22, at);
          g.connect(master);
          const r = gain(0.4);
          g.connect(r).connect(reverb);
          o.start(at);
          o.stop(at + 0.45);
        }
        break;
      }
      case 'creak':
        // Timber working in a seaway.
        tone('sawtooth', 90 + Math.random() * 40, 0.035 * strength, 0.08, 0.35, 0, 1.25 + Math.random() * 0.3);
        burst('bandpass', 260, 420, 9, 0.08 * strength, 0.1, 0.3, 0, 0.1);
        break;
      case 'strike':
        // A close strike: the crack before the roll.
        burst('highpass', 3000, 600, 0.7, 0.6 * strength, 0.002, 0.25, 0, 0.6);
        burst('lowpass', 1600, 90, 0.8, 0.9 * strength, 0.01, 1.2, 0.05, 0.8);
        break;
      default:
        break;
    }
  };

  const update = (dt: number, s: SoundState) => {
    const now = ctx.currentTime;
    const smooth = 0.25;
    windGain.gain.setTargetAtTime(0.05 + s.wind * 0.16, now, smooth);
    windBand.frequency.setTargetAtTime(320 + s.wind * 520, now, smooth);
    howlGain.gain.setTargetAtTime(Math.max(0, s.wind - 0.6) * 0.5, now, 0.4);
    howlA.frequency.setTargetAtTime(600 + s.wind * 260 + Math.sin(now * 0.7) * 60, now, 0.3);
    howlB.frequency.setTargetAtTime(980 + s.wind * 300 + Math.sin(now * 0.43) * 90, now, 0.3);
    rainGain.gain.setTargetAtTime(0.02 + s.rain * 0.07, now, smooth);
    washGain.gain.setTargetAtTime(0.03 + s.speed * 0.16, now, 0.15);
    washFilter.frequency.setTargetAtTime(400 + s.speed * 1400, now, 0.2);
    surgeGain.gain.setTargetAtTime(0.18 + 0.12 * Math.sin(now * 0.9), now, 0.3);
    flapLevel += (s.luff - flapLevel) * Math.min(1, dt * 6);
    flapGain.gain.setTargetAtTime(flapLevel * 0.08, now, 0.05);
    flapDepth.gain.setTargetAtTime(flapLevel * 0.08, now, 0.05);
    flapChop.frequency.setTargetAtTime(6 + s.wind * 6, now, 0.2);
    roarGain.gain.setTargetAtTime(s.spout * s.spout * 0.6, now, 0.2);
    roarFilter.frequency.setTargetAtTime(160 + s.spout * 380, now, 0.2);
    sloshGain.gain.setTargetAtTime(s.water * 0.12 * (0.6 + 0.4 * Math.sin(now * 3.1)), now, 0.1);
    if (s.bailing && Math.random() < dt * 2.4) play('bail');

    chordAt -= dt;
    if (chordAt <= 0) {
      chordAt = 9;
      chord = (chord + 1) % CHORDS.length;
      const notes = CHORDS[chord];
      voices.forEach((o, i) => o.frequency.setTargetAtTime(note(notes[i] + (s.lit >= i ? 12 : 0)), now, 1.5));
    }
    // The pulse: a low drum under the drone that comes in as the storm builds and quickens towards the peak.
    beatAt -= dt;
    if (beatAt <= 0) {
      const p = Math.max(0, s.pressure - 0.1);
      beatAt = 1.7 - Math.min(1, s.pressure) * 0.85;
      if (p > 0) {
        const at = ctx.currentTime;
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(82, at);
        o.frequency.exponentialRampToValueAtTime(41, at + 0.35);
        const g = envelope(o, Math.min(0.32, p * 0.4), 0.005, 0, 0.5, at);
        g.connect(master);
        o.start(at);
        o.stop(at + 0.6);
        // An off-beat answer once it is severe.
        if (s.pressure > 0.55) {
          const o2 = ctx.createOscillator();
          o2.type = 'triangle';
          o2.frequency.setValueAtTime(note(7), at + beatAt * 0.5);
          const g2 = envelope(o2, 0.05 * s.pressure, 0.005, 0, 0.25, at + beatAt * 0.5);
          g2.connect(master);
          o2.start(at + beatAt * 0.5);
          o2.stop(at + beatAt * 0.5 + 0.35);
        }
      }
    }
    padFilter.frequency.setTargetAtTime(260 + s.lit * 260, now, 1.5);
    padGain.gain.setTargetAtTime(0.035 + s.lit * 0.018, now, 1.5);
  };

  return { update, play };
}

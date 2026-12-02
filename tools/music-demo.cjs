#!/usr/bin/env node
/**
 * Offline renderer for the anime score sketches.
 *
 * The in-game soundtrack is synthesized with WebAudio, so the auditions here use the same
 * building blocks (koto plucks, shakuhachi-ish leads, taiko, pads, bells) rendered to WAV.
 *
 * Usage: node tools/music-demo.cjs [outDir]
 */
const fs = require('fs');
const path = require('path');

const SR = 22050;
const OUT = process.argv[2] || path.join(__dirname, '..', 'music-demos');

/* ---------------------------------------------------------------- dsp helpers */
const TAU = Math.PI * 2;
const midi = n => 440 * Math.pow(2, (n - 69) / 12);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function buf(seconds) { return new Float32Array(Math.ceil(seconds * SR)); }

function add(target, i, v) { if (i >= 0 && i < target.length) target[i] += v; }

// PolyBLEP band-limited saw/square keep the high notes from sounding like a buzzer.
function polyblep(t, dt) {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
}

function osc(type, phase, dt) {
  if (type === 'sine') return Math.sin(TAU * phase);
  if (type === 'triangle') return 2 * Math.abs(2 * (phase % 1) - 1) - 1;
  if (type === 'square') return (phase % 1) < .5 ? 1 : -1, (phase % 1 < .5 ? 1 : -1) - polyblep(phase % 1, dt) + polyblep((phase + .5) % 1, dt);
  // saw
  return 2 * (phase % 1) - 1 - polyblep(phase % 1, dt);
}

function envelope(i, total, attack, decay, sustain, release) {
  const t = i / SR, dur = total / SR;
  if (t < attack) return t / attack;
  if (t < attack + decay) return 1 - (1 - sustain) * ((t - attack) / decay);
  if (t < dur - release) return sustain;
  return Math.max(0, sustain * (1 - (t - (dur - release)) / release));
}

function lowpass(signal, cutoff) {
  const a = 1 - Math.exp(-TAU * cutoff / SR);
  let y = 0;
  for (let i = 0; i < signal.length; i++) { y += a * (signal[i] - y); signal[i] = y; }
  return signal;
}

function noiseBurst(seconds, cutoff = 6000) {
  const b = buf(seconds);
  for (let i = 0; i < b.length; i++) b[i] = (Math.random() * 2 - 1);
  return lowpass(b, cutoff);
}

/* ---------------------------------------------------------------- instruments */
function pad(mix, start, dur, notes, { gain = .12, cutoff = 1400, attack = .35, release = .6, detune = .12 } = {}) {
  const s0 = Math.floor(start * SR), len = Math.floor(dur * SR);
  const voices = [];
  for (const n of notes) {
    const base = midi(n);
    voices.push({ f: base * (1 - detune / 100), p: Math.random() }, { f: base * (1 + detune / 100), p: Math.random() });
  }
  const layer = buf(dur + release);
  for (const v of voices) {
    let phase = v.p;
    const dt = v.f / SR;
    for (let i = 0; i < len; i++) {
      phase += dt;
      layer[i] += (2 * (phase % 1) - 1) * .25;
    }
  }
  lowpass(layer, cutoff);
  for (let i = 0; i < layer.length; i++) {
    const env = envelope(i, layer.length, attack, .3, .85, release);
    add(mix, s0 + i, layer[i] * env * gain);
  }
}

function pluck(mix, start, dur, note, { gain = .18, bright = .5, decay = .996, slide = 0 } = {}) {
  // Karplus-Strong: a short noise burst fed back through a damped delay line.
  const freq = midi(note + slide);
  const len = Math.floor(dur * SR), s0 = Math.floor(start * SR);
  const period = Math.max(2, Math.round(SR / freq));
  const line = new Float32Array(period);
  for (let i = 0; i < period; i++) line[i] = Math.random() * 2 - 1;
  let idx = 0, prev = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[idx];
    const next = line[(idx + 1) % period];
    const filtered = (cur * bright + next * (1 - bright)) * decay;
    line[idx] = filtered;
    idx = (idx + 1) % period;
    const env = Math.exp(-3.1 * (i / len));
    add(mix, s0 + i, (cur * .5 + prev * .5) * env * gain);
    prev = cur;
  }
}

function bell(mix, start, note, { gain = .12, dur = 1.2, ratio = 3.01 } = {}) {
  const f = midi(note), s0 = Math.floor(start * SR), len = Math.floor(dur * SR);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.exp(-4.2 * t) * Math.min(1, t * 220);
    const index = 2.2 * Math.exp(-3.4 * t);
    add(mix, s0 + i, Math.sin(TAU * f * t + index * Math.sin(TAU * f * ratio * t)) * env * gain);
  }
}

function flute(mix, start, dur, note, { gain = .12, slide = 0, vibrato = .004 } = {}) {
  const f = midi(note), s0 = Math.floor(start * SR), len = Math.floor(dur * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const bend = 1 + vibrato * Math.sin(TAU * 5.1 * t) + (slide ? slide * Math.exp(-6 * t) : 0);
    phase += f * bend / SR;
    const env = Math.min(1, t * 9) * Math.exp(-1.5 * t / (dur || 1)) * Math.min(1, (dur - t) * 6);
    const air = Math.sin(TAU * phase) + .12 * Math.sin(TAU * phase * 2) + .05 * Math.sin(TAU * phase * 3);
    add(mix, s0 + i, air * env * gain);
  }
}

function taiko(mix, start, { gain = .5, pitch = 120, big = true } = {}) {
  const s0 = Math.floor(start * SR), len = Math.floor((big ? .5 : .18) * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const f = pitch * Math.exp(-(big ? 5.5 : 9) * t);
    phase += f / SR;
    const env = Math.exp(-(big ? 7 : 16) * t);
    add(mix, s0 + i, Math.sin(TAU * phase) * env * gain + (Math.random() * 2 - 1) * env * .1 * gain);
  }
}

function shaker(mix, start, { gain = .08 } = {}) {
  const s0 = Math.floor(start * SR), len = Math.floor(.06 * SR);
  for (let i = 0; i < len; i++) {
    const env = Math.exp(-55 * (i / SR));
    add(mix, s0 + i, (Math.random() * 2 - 1) * env * gain);
  }
}

function bass(mix, start, dur, note, { gain = .2, type = 'triangle' } = {}) {
  const f = midi(note), s0 = Math.floor(start * SR), len = Math.floor(dur * SR);
  let phase = 0;
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    phase += f / SR;
    const env = Math.min(1, t * 60) * Math.exp(-1.6 * t);
    add(mix, s0 + i, osc(type, phase, f / SR) * env * gain);
  }
}

function lead(mix, start, dur, note, { gain = .12, type = 'saw', cutoff = 2600 } = {}) {
  const f = midi(note), s0 = Math.floor(start * SR), len = Math.floor(dur * SR);
  const layer = buf(dur);
  let phase = 0;
  for (let i = 0; i < len; i++) { phase += f / SR; layer[i] = osc(type, phase, f / SR); }
  lowpass(layer, cutoff);
  for (let i = 0; i < len; i++) {
    const t = i / SR;
    const env = Math.min(1, t * 30) * Math.exp(-2.2 * t / dur) * Math.min(1, (dur - t) * 30);
    add(mix, s0 + i, layer[i] * env * gain);
  }
}

/* ---------------------------------------------------------------- mixdown */
function reverb(signal, { room = .78, damp = .35 } = {}) {
  const out = new Float32Array(signal.length);
  const combs = [1327, 1637, 1913, 2131];
  for (const d of combs) {
    const line = new Float32Array(d);
    let idx = 0, lp = 0;
    for (let i = 0; i < signal.length; i++) {
      const y = line[idx];
      lp = y * (1 - damp) + lp * damp;
      line[idx] = signal[i] + lp * room;
      idx = (idx + 1) % d;
      out[i] += y * .25;
    }
  }
  for (let i = 0; i < signal.length; i++) signal[i] = signal[i] * .75 + out[i];
  return signal;
}

function highpass(signal, cutoff = 45) {
  const rc = 1 / (TAU * cutoff), dt = 1 / SR, a = rc / (rc + dt);
  let prevIn = signal[0] || 0, prevOut = 0;
  for (let i = 0; i < signal.length; i++) {
    const x = signal[i];
    prevOut = a * (prevOut + x - prevIn);
    prevIn = x;
    signal[i] = prevOut;
  }
  return signal;
}

function master(signal, { gain = .9 } = {}) {
  highpass(signal, 42);
  let peak = 0;
  for (let i = 0; i < signal.length; i++) peak = Math.max(peak, Math.abs(signal[i]));
  const norm = peak > 0 ? gain / peak : 1;
  for (let i = 0; i < signal.length; i++) signal[i] = Math.tanh(signal[i] * norm * 1.1);
  return signal;
}

function fade(signal, seconds = .35) {
  const n = Math.floor(seconds * SR);
  for (let i = 0; i < n; i++) {
    const k = i / n;
    signal[i] *= k;
    signal[signal.length - 1 - i] *= k;
  }
  return signal;
}

function writeWav(file, signal) {
  const data = Buffer.alloc(44 + signal.length * 2);
  data.write('RIFF', 0); data.writeUInt32LE(36 + signal.length * 2, 4); data.write('WAVE', 8);
  data.write('fmt ', 12); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 2, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34);
  data.write('data', 36); data.writeUInt32LE(signal.length * 2, 40);
  for (let i = 0; i < signal.length; i++) {
    const v = clamp(signal[i], -1, 1);
    data.writeInt16LE(Math.round(v * 32000), 44 + i * 2);
  }
  fs.writeFileSync(file, data);
}

/* ---------------------------------------------------------------- the ten sketches */
const CH = {
  Am: [57, 60, 64], F: [53, 57, 60], C: [48, 52, 55], G: [55, 59, 62],
  Dm: [50, 53, 57], Em: [52, 55, 59], Bb: [46, 50, 53], Eb: [51, 55, 58],
  Gm: [55, 58, 62]
};

const tracks = [
  /* ------------------------------------------------------------ calm */
  {
    file: '01-sakura-koto', title: 'Сакура · кото и сякухати', mood: 'спокойная',
    desc: 'Медленное кото-арпеджио, длинная флейта, мягкий пэд. Базовый вариант — то, что звучит сейчас.',
    render() {
      const dur = 24, mix = buf(dur), bar = 3, prog = [CH.Am, CH.F, CH.C, CH.G];
      for (let b = 0; b * bar < dur - .5; b++) {
        const chord = prog[b % 4], t0 = b * bar;
        pad(mix, t0, bar, chord, { gain: .07, cutoff: 1100 });
        bass(mix, t0, bar * .9, chord[0] - 24, { gain: .13 });
        for (let i = 0; i < 8; i++) pluck(mix, t0 + i * bar / 8, .9, chord[i % 3] + 12, { gain: .13, decay: .995 });
        if (b % 2 === 0) flute(mix, t0 + .3, bar * 1.6, chord[2] + 12, { gain: .1 });
        if (b % 2 === 1) bell(mix, t0 + bar * .5, chord[0] + 24, { gain: .05 });
      }
      return mix;
    }
  },
  {
    file: '02-terrace-mist', title: 'Туман над террасами · музыкальная шкатулка', mood: 'спокойная',
    desc: 'Высокие колокольчики-шкатулка, редкие басовые ноты, почти без ритма. Очень тихая, медитативная.',
    render() {
      const dur = 24, mix = buf(dur);
      const notes = [72, 76, 79, 84, 79, 76, 72, 69];
      for (let i = 0; i * .75 < dur - .5; i++) {
        bell(mix, i * .75, notes[i % notes.length], { gain: .075, dur: 1.6 });
        if (i % 4 === 0) bass(mix, i * .75, 1.8, CH.Am[0] - 24, { gain: .1 });
      }
      pad(mix, 0, dur - 1, CH.Am, { gain: .05, cutoff: 900, attack: 2 });
      pad(mix, 12, dur - 13, CH.F, { gain: .05, cutoff: 900, attack: 2 });
      return mix;
    }
  },
  {
    file: '03-road-home', title: 'Дорога домой · гитара и флейта', mood: 'спокойная',
    desc: 'Тёплые щипковые аккорды (как акустическая гитара) под спокойную мелодию флейты. Самый «песенный» вариант.',
    render() {
      const dur = 24, mix = buf(dur), bar = 3, prog = [CH.F, CH.C, CH.G, CH.Am];
      for (let b = 0; b * bar < dur - .5; b++) {
        const chord = prog[b % 4], t0 = b * bar;
        for (let i = 0; i < 6; i++) pluck(mix, t0 + i * bar / 6, 1.4, chord[i % 3] + (i > 2 ? 12 : 0), { gain: .12, decay: .997, bright: .62 });
        bass(mix, t0, bar * .8, chord[0] - 24, { gain: .12, type: 'triangle' });
        if (b % 2 === 0) flute(mix, t0 + .2, bar * 1.5, chord[2] + 12, { gain: .09, vibrato: .006 });
      }
      return mix;
    }
  },
  {
    file: '04-stone-garden', title: 'Сад камней · маримба и дрон', mood: 'спокойная',
    desc: 'Минимализм: низкий дрон, редкие удары маримбы, паузы. Хорошо для длинных спокойных миссий на добычу.',
    render() {
      const dur = 24, mix = buf(dur);
      pad(mix, 0, dur - .5, [45, 52, 57], { gain: .09, cutoff: 700, attack: 3, release: 2 });
      const seq = [69, 72, 76, 72, 79, 76, 72, 69, 67, 72, 76, 74];
      for (let i = 0; i * 1.4 < dur - 1; i++) pluck(mix, .4 + i * 1.4, 1.1, seq[i % seq.length], { gain: .14, decay: .998, bright: .75 });
      for (let i = 0; i * 3 < dur - 1; i++) taiko(mix, i * 3, { gain: .18, pitch: 90 });
      return mix;
    }
  },
  {
    file: '05-evening-lantern', title: 'Вечерний фонарь · фортепиано и колокол', mood: 'спокойная',
    desc: 'Тёплые аккорды в стиле фортепиано, тихие колокола, лёгкий бас. Немного грустная, но светлая тема.',
    render() {
      const dur = 24, mix = buf(dur), bar = 4, prog = [CH.Am, CH.Em, CH.F, CH.G];
      for (let b = 0; b * bar < dur - .5; b++) {
        const chord = prog[b % 4], t0 = b * bar;
        for (const n of chord) pluck(mix, t0, 2.6, n, { gain: .09, decay: .999, bright: .45 });
        bass(mix, t0, bar * .85, chord[0] - 12, { gain: .1, type: 'sine' });
        flute(mix, t0 + 1.2, bar * .7, chord[2] + 12, { gain: .07 });
        bell(mix, t0 + bar - .6, chord[0] + 24, { gain: .05, dur: 1.4 });
      }
      return mix;
    }
  },

  /* ------------------------------------------------------------ dynamic */
  {
    file: '06-oni-assault', title: 'Атака Они · тайко и медь', mood: 'динамичная',
    desc: 'Тяжёлые барабаны тайко, рычащие медные стабы и быстрое кото-остинато. Прямой боевой вариант.',
    render() {
      const dur = 22, mix = buf(dur), beat = .4;
      for (let i = 0; i * beat < dur - .3; i++) {
        const t = i * beat;
        if (i % 4 === 0) taiko(mix, t, { gain: .55, pitch: 110 });
        else if (i % 2 === 0) taiko(mix, t, { gain: .3, pitch: 150, big: false });
        shaker(mix, t + beat * .5, { gain: .05 });
        pluck(mix, t, .3, [57, 60, 64, 60][i % 4] + 12, { gain: .13, decay: .99 });
        if (i % 8 === 0) {
          for (const n of [45, 52, 57]) lead(mix, t, .32, n, { gain: .09, type: 'saw', cutoff: 1800 });
          bass(mix, t, .9, 33, { gain: .22, type: 'square' });
        }
      }
      return mix;
    }
  },
  {
    file: '07-shinobi', title: 'Синоби · быстрый арпеджио', mood: 'динамичная',
    desc: 'Скоростное арпеджио в 16-х, шейкеры, пульсирующий бас, редкие акценты флейты. Напряжённая погоня.',
    render() {
      const dur = 22, mix = buf(dur), step = .13;
      const arp = [81, 84, 88, 84, 79, 84, 88, 91];
      for (let i = 0; i * step < dur - .2; i++) {
        pluck(mix, i * step, .3, arp[i % arp.length], { gain: .1, decay: .994, bright: .8 });
        if (i % 2 === 0) shaker(mix, i * step, { gain: .035 });
        if (i % 4 === 0) bass(mix, i * step, .45, 33, { gain: .16, type: 'triangle' });
        if (i % 16 === 0) taiko(mix, i * step, { gain: .42, pitch: 120 });
        if (i % 32 === 16) { flute(mix, i * step, 1.2, 84, { gain: .08 }); flute(mix, i * step + .3, 1.0, 79, { gain: .07 }); }
      }
      return mix;
    }
  },
  {
    file: '08-sky-battle', title: 'Небесный бой · 140 BPM', mood: 'динамичная',
    desc: 'Быстрый ритм, взлетающий синтезаторный лид, мощная бочка. Самый «аниме-опенинг» вариант.',
    render() {
      const dur = 22, mix = buf(dur), beat = .3;
      const leadNotes = [69, 72, 76, 79, 76, 72, 74, 76, 79, 84, 79, 76];
      for (let i = 0; i * beat < dur - .2; i++) {
        const t = i * beat;
        taiko(mix, t, { gain: i % 4 === 0 ? .5 : .22, pitch: i % 4 === 0 ? 100 : 160, big: i % 4 === 0 });
        if (i % 2 === 1) shaker(mix, t, { gain: .07 });
        bass(mix, t, beat * .9, [45, 45, 48, 43][Math.floor(i / 4) % 4] - 12, { gain: .18, type: 'square' });
        if (i % 2 === 0) lead(mix, t, beat * 1.8, leadNotes[(i / 2) % leadNotes.length], { gain: .085, cutoff: 3000 });
        if (i % 8 === 0) pad(mix, t, beat * 7, [57, 60, 64], { gain: .05, cutoff: 2200 });
      }
      return mix;
    }
  },
  {
    file: '09-steel-garden', title: 'Стальной сад · индустриальный пульс', mood: 'динамичная',
    desc: 'Механический пульс, жёсткий бас, сбитый ритм и редкие металлические удары. Для обороны базы.',
    render() {
      const dur = 22, mix = buf(dur), step = .2;
      for (let i = 0; i * step < dur - .2; i++) {
        const t = i * step;
        if (i % 4 === 0) taiko(mix, t, { gain: .5, pitch: 88 });
        if (i % 4 === 2) taiko(mix, t, { gain: .3, pitch: 140, big: false });
        if (i % 8 === 6) taiko(mix, t, { gain: .25, pitch: 120, big: false });
        bass(mix, t, step * .8, [41, 41, 44, 39][Math.floor(i / 4) % 4], { gain: .2, type: 'square' });
        if (i % 2 === 0) pluck(mix, t, .2, [53, 56, 60, 56][i % 4] + 12, { gain: .07, decay: .99, bright: .9 });
        if (i % 16 === 0) bell(mix, t, 88, { gain: .05, dur: .6 });
        if (i % 16 === 8) lead(mix, t, .8, 64, { gain: .07, type: 'square', cutoff: 1600 });
      }
      return mix;
    }
  },
  {
    file: '10-last-petal', title: 'Последний лепесток · финальный бой', mood: 'динамичная',
    desc: 'Эпично и медленнее: хор-пэд, тяжёлые барабаны, нарастающие струнные. Для последней миссии с сёгуном.',
    render() {
      const dur = 24, mix = buf(dur), bar = 2.4, prog = [CH.Dm, CH.Bb, CH.F, CH.C];
      for (let b = 0; b * bar < dur - .5; b++) {
        const chord = prog[b % 4], t0 = b * bar;
        pad(mix, t0, bar, chord.map(n => n + 12), { gain: .1, cutoff: 1800, attack: .2 });
        bass(mix, t0, bar * .9, chord[0] - 24, { gain: .2, type: 'triangle' });
        for (let i = 0; i < 4; i++) taiko(mix, t0 + i * bar / 4, { gain: i === 0 ? .5 : .26, pitch: i === 0 ? 96 : 140, big: i === 0 });
        for (let i = 0; i < 6; i++) pluck(mix, t0 + i * bar / 6, .8, chord[i % 3] + 12, { gain: .09, decay: .996 });
        lead(mix, t0 + bar * .5, bar * 1.2, chord[2] + 12, { gain: .07, type: 'saw', cutoff: 2400 });
        bell(mix, t0, chord[0] + 24, { gain: .04 });
      }
      return mix;
    }
  }
];

fs.mkdirSync(OUT, { recursive: true });
const manifest = [];
for (const track of tracks) {
  const mix = track.render();
  reverb(mix);
  master(mix, { gain: .82 });
  fade(mix, .5);
  const file = path.join(OUT, track.file + '.wav');
  writeWav(file, mix);
  const size = fs.statSync(file).size;
  manifest.push({ file: track.file + '.wav', title: track.title, mood: track.mood, desc: track.desc, seconds: Math.round(mix.length / SR) });
  console.log(`${track.file}.wav  ${(size / 1024).toFixed(0)} KB  ${Math.round(mix.length / SR)}s`);
}
fs.writeFileSync(path.join(OUT, 'tracks.json'), JSON.stringify(manifest, null, 2));
console.log('done:', manifest.length, 'tracks');

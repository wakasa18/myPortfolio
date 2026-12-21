// Music and effects are generated with the Web Audio API, so there are no audio files to load or license.
const MUSIC_VOLUME = 0.5; // 0 to 1
const SFX_VOLUME = 0.6;   // 0 to 1
const CHORD_SECONDS = 8;
// Slow, spacey progression (Hz): Cmaj7, Am7, Fmaj7, Gsus
const CHORDS = [
  [130.81, 196, 246.94, 329.63],
  [110, 164.81, 196, 261.63],
  [87.31, 174.61, 220, 329.63],
  [98, 146.83, 196, 261.63],
];

let ctx: AudioContext | null = null;
let master: GainNode, music: GainNode, sfx: GainNode;
let timer: number | undefined, sleep: number | undefined;
let next = 0, step = 0, enabled = false;

function setup() {
  if (ctx) return ctx;
  ctx = new AudioContext();
  master = ctx.createGain(); music = ctx.createGain(); sfx = ctx.createGain();
  master.gain.value = 0; music.gain.value = MUSIC_VOLUME; sfx.gain.value = SFX_VOLUME;
  music.connect(master); sfx.connect(master); master.connect(ctx.destination);
  return ctx;
}

// One note with a soft fade in and out; `slide` bends the pitch.
function tone(out: GainNode, freq: number, at: number, length: number, peak: number, attack = 0.005, slide = freq, type: OscillatorType = "sine") {
  const osc = ctx!.createOscillator(), gain = ctx!.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  osc.frequency.exponentialRampToValueAtTime(slide, at + length);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(peak, at + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(out);
  osc.start(at); osc.stop(at + length);
}

function schedule() {
  if (!ctx || ctx.currentTime < next - 1.5) return;
  const at = Math.max(next, ctx.currentTime);
  const chord = CHORDS[step++ % CHORDS.length];
  chord.forEach(f => tone(music, f, at, CHORD_SECONDS + 3, 0.05, 3, f, "triangle"));
  [1, 4, 6].forEach(beat => tone(music, chord[Math.floor(Math.random() * chord.length)] * 4, at + beat, 2.5, 0.025, 0.05));
  next = at + CHORD_SECONDS;
}

export async function setSound(on: boolean) {
  enabled = on;
  const audio = setup();
  window.clearTimeout(sleep);
  if (on) await audio.resume();
  if (on !== enabled) return;
  master.gain.cancelScheduledValues(audio.currentTime);
  master.gain.setTargetAtTime(on ? 1 : 0, audio.currentTime, on ? 0.3 : 0.08);
  window.clearInterval(timer);
  if (on) { schedule(); timer = window.setInterval(schedule, 500); }
  else sleep = window.setTimeout(() => void audio.suspend(), 400);
}

export function setHidden(hidden: boolean) {
  if (ctx && enabled) void (hidden ? ctx.suspend() : ctx.resume());
}

export function playSound(name: "hover" | "click" | "whoosh" | "on") {
  if (!ctx || !enabled) return;
  const t = ctx.currentTime;
  if (name === "hover") tone(sfx, 1400, t, 0.06, 0.05);
  else if (name === "click") tone(sfx, 660, t, 0.12, 0.18, 0.005, 330, "triangle");
  else if (name === "whoosh") tone(sfx, 220, t, 0.45, 0.14, 0.15, 880);
  else [523.25, 659.25, 783.99].forEach((f, i) => tone(sfx, f, t + i * 0.08, 0.35, 0.12));
}

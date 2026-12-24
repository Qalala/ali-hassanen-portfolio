type ClickKind = "char" | "space" | "enter" | "backspace";

let audioCtx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  return audioCtx;
}

function getNoiseBuffer(ctx: AudioContext) {
  if (noiseBuffer && noiseBuffer.sampleRate === ctx.sampleRate) return noiseBuffer;
  const length = Math.floor(ctx.sampleRate * 0.12);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBuffer = buffer;
  return buffer;
}

function burst(
  ctx: AudioContext,
  dest: AudioNode,
  start: number,
  options: {
    duration: number;
    frequency: number;
    q: number;
    gain: number;
    type?: BiquadFilterType;
  },
) {
  const source = ctx.createBufferSource();
  source.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = options.type ?? "bandpass";
  filter.frequency.value = options.frequency;
  filter.Q.value = options.q;
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(options.gain, start + 0.0012);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + options.duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(dest);
  source.start(start);
  source.stop(start + options.duration + 0.01);
}

function ping(
  ctx: AudioContext,
  dest: AudioNode,
  start: number,
  frequency: number,
  gainValue: number,
  duration: number,
  type: OscillatorType = "square",
) {
  const osc = ctx.createOscillator();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  osc.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * 0.72), start + duration);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(gainValue, start + 0.001);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(start);
  osc.stop(start + duration + 0.01);
}

export function unlockKeyAudio() {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();
}

export function playKeyClick(kind: ClickKind = "char") {
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();
  if (ctx.state !== "running") return;

  const now = ctx.currentTime;
  const wide = kind === "space" || kind === "enter";
  const variation = 0.92 + Math.random() * 0.16;
  const master = ctx.createGain();
  master.gain.value = (kind === "space" ? 0.28 : kind === "enter" ? 0.26 : kind === "backspace" ? 0.22 : 0.24) * variation;
  master.connect(ctx.destination);

  const clickHz = wide ? 3120 + Math.random() * 160 : 3920 + Math.random() * 240;
  const bottomHz = wide ? 1680 + Math.random() * 120 : 2140 + Math.random() * 140;
  const bottomAt = now + (wide ? 0.013 : 0.01);

  // Click jacket snap: the bright MX Blue click, just before bottom-out.
  burst(ctx, master, now, {
    duration: 0.016,
    frequency: clickHz,
    q: 2.2,
    gain: wide ? 0.9 : 1.12,
    type: "bandpass",
  });
  burst(ctx, master, now, {
    duration: 0.011,
    frequency: 5200,
    q: 0.9,
    gain: wide ? 0.16 : 0.22,
    type: "highpass",
  });
  ping(ctx, master, now, clickHz, wide ? 0.03 : 0.04, 0.01, "triangle");

  // Plastic bottom-out, slightly later and lower than the click.
  burst(ctx, master, bottomAt, {
    duration: wide ? 0.032 : 0.024,
    frequency: bottomHz,
    q: 1.6,
    gain: wide ? 0.74 : 0.66,
  });
  ping(ctx, master, bottomAt, wide ? 210 : 265, wide ? 0.07 : 0.045, wide ? 0.03 : 0.022, "triangle");

  if (wide) {
    burst(ctx, master, now + 0.005, {
      duration: 0.018,
      frequency: 2520 + Math.random() * 160,
      q: 2.0,
      gain: 0.26,
    });
  }
}

export function clickKindFromKey(key: string): ClickKind | null {
  if (key === " " || key === "Spacebar") return "space";
  if (key === "Enter") return "enter";
  if (key === "Backspace") return "backspace";
  if (key.length === 1) return "char";
  return null;
}

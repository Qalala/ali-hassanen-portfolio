import { unlockKeyAudio } from "@/lib/keyClicks";

let audioCtx: AudioContext | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) audioCtx = new Ctor();
  return audioCtx;
}

export function playMouseClick() {
  unlockKeyAudio();
  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();
  if (ctx.state !== "running") return;

  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.11;
  master.connect(ctx.destination);

  const tick = ctx.createOscillator();
  tick.type = "square";
  tick.frequency.setValueAtTime(1680 + Math.random() * 180, now);
  tick.frequency.exponentialRampToValueAtTime(420, now + 0.028);
  const tickGain = ctx.createGain();
  tickGain.gain.setValueAtTime(0.0001, now);
  tickGain.gain.exponentialRampToValueAtTime(0.55, now + 0.001);
  tickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
  tick.connect(tickGain);
  tickGain.connect(master);
  tick.start(now);
  tick.stop(now + 0.035);

  const body = ctx.createOscillator();
  body.type = "triangle";
  body.frequency.setValueAtTime(190, now);
  body.frequency.exponentialRampToValueAtTime(90, now + 0.04);
  const bodyGain = ctx.createGain();
  bodyGain.gain.setValueAtTime(0.0001, now);
  bodyGain.gain.exponentialRampToValueAtTime(0.35, now + 0.002);
  bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
  body.connect(bodyGain);
  bodyGain.connect(master);
  body.start(now);
  body.stop(now + 0.05);
}

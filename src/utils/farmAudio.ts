let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function beep(
  ctx: AudioContext,
  freq: number,
  dur: number,
  delay = 0,
  type: OscillatorType = 'sine',
  vol = 0.08
) {
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

export function playWaterSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 420, 0.08, 0, 'sine', 0.06);
  beep(ctx, 640, 0.12, 0.06, 'sine', 0.07);
}

export function playPlantSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 300, 0.09, 0, 'triangle', 0.07);
  beep(ctx, 390, 0.09, 0.05, 'triangle', 0.06);
}

export function playHarvestSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 523.25, 0.14, 0, 'sine', 0.08);
  beep(ctx, 659.25, 0.14, 0.06, 'sine', 0.08);
  beep(ctx, 783.99, 0.22, 0.12, 'sine', 0.085);
}

export function playHatchSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 587.33, 0.14, 0, 'triangle', 0.08);
  beep(ctx, 739.99, 0.14, 0.07, 'triangle', 0.08);
  beep(ctx, 880, 0.24, 0.14, 'sine', 0.085);
}

export function playCookStartSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 330, 0.1, 0, 'triangle', 0.06);
  beep(ctx, 440, 0.14, 0.06, 'triangle', 0.07);
}

export function playCoinSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 987.77, 0.12, 0, 'sine', 0.08);
  beep(ctx, 1318.51, 0.26, 0.07, 'sine', 0.09);
}

export function playErrorSound(muted: boolean) {
  if (muted) return;
  const ctx = getCtx();
  if (!ctx) return;
  beep(ctx, 220, 0.12, 0, 'triangle', 0.07);
  beep(ctx, 175, 0.16, 0.08, 'triangle', 0.06);
}

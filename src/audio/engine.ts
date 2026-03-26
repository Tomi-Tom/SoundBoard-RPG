import type { SoundHandle } from '../types';

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
  return audioContext;
}

export function getMasterGain(): GainNode {
  const ctx = getAudioContext();
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

export function setMasterVolume(value: number): void {
  const gain = getMasterGain();
  const ctx = getAudioContext();
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(value, ctx.currentTime, 0.03);
}

// ─── Noise utilities ────────────────────────────────────────────────────────

export function createNoiseBuffer(ctx: AudioContext, duration: number): AudioBuffer {
  const length = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

export function createPinkNoiseBuffer(ctx: AudioContext, duration: number): AudioBuffer {
  const length = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  return buffer;
}

export function createBrownNoiseBuffer(ctx: AudioContext, duration: number): AudioBuffer {
  const length = ctx.sampleRate * duration;
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }
  return buffer;
}

function makeNoiseSource(ctx: AudioContext, type: 'white' | 'pink' | 'brown', dur = 2): AudioBufferSourceNode {
  const fn = type === 'brown' ? createBrownNoiseBuffer : type === 'pink' ? createPinkNoiseBuffer : createNoiseBuffer;
  const src = ctx.createBufferSource();
  src.buffer = fn(ctx, dur);
  src.loop = true;
  return src;
}

// ─── Active sounds tracking ─────────────────────────────────────────────────

const activeSounds = new Map<string, { handle: SoundHandle; gainNode: GainNode }>();
const FADE = 0.05;

export function startSound(
  id: string,
  synthesize: (ctx: AudioContext, dest: AudioNode) => SoundHandle,
  volume: number,
): void {
  stopSound(id);
  const ctx = getAudioContext();
  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + FADE);
  gainNode.connect(getMasterGain());
  const handle = synthesize(ctx, gainNode);
  activeSounds.set(id, { handle, gainNode });
}

export function stopSound(id: string): void {
  const entry = activeSounds.get(id);
  if (!entry) return;
  try {
    const ctx = getAudioContext();
    entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
    entry.gainNode.gain.setValueAtTime(entry.gainNode.gain.value, ctx.currentTime);
    entry.gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + FADE);
    setTimeout(() => {
      try { entry.handle.stop(); } catch { /* ok */ }
      try { entry.gainNode.disconnect(); } catch { /* ok */ }
    }, FADE * 1000 + 10);
  } catch {
    try { entry.handle.stop(); } catch { /* ok */ }
    try { entry.gainNode.disconnect(); } catch { /* ok */ }
  }
  activeSounds.delete(id);
}

export function setSoundVolume(id: string, volume: number): void {
  const entry = activeSounds.get(id);
  if (!entry) return;
  const ctx = getAudioContext();
  entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
  entry.gainNode.gain.setTargetAtTime(volume, ctx.currentTime, 0.02);
}

export function isSoundActive(id: string): boolean {
  return activeSounds.has(id);
}

export function stopAllSounds(): void {
  for (const id of Array.from(activeSounds.keys())) stopSound(id);
}

// ─── Re-export noise source helper for synth functions ──────────────────────
export { makeNoiseSource };

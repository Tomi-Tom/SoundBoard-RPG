import { soundMap } from '../data/sounds';
import type { SoundLoadState } from '../types';

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let reverbNode: ConvolverNode | null = null;

// Store raw ArrayBuffers — decode lazily when AudioContext is available via user gesture
const rawBufferCache = new Map<string, ArrayBuffer>();
const decodedBufferCache = new Map<string, AudioBuffer>();
const loadStates = new Map<string, SoundLoadState>();
const activeSounds = new Map<string, { source: AudioBufferSourceNode; gainNode: GainNode }>();

const FADE_TIME = 0.05;
const LOAD_TIMEOUT = 10000;

// ─── Listener system ─────────────────────────────────────────────────────────

type LoadStateListener = (id: string, state: SoundLoadState) => void;
const listeners = new Set<LoadStateListener>();

export function onLoadStateChange(fn: LoadStateListener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function setLoadState(id: string, state: SoundLoadState): void {
  loadStates.set(id, state);
  for (const fn of listeners) {
    fn(id, state);
  }
}

// ─── Audio context + routing (created on first user interaction) ─────────────

function ensureAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

async function resumeContext(): Promise<void> {
  const ctx = ensureAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
}

function createReverbIR(ctx: AudioContext): AudioBuffer {
  const duration = 1.5;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * duration);
  const buffer = ctx.createBuffer(2, length, sampleRate);
  const left = buffer.getChannelData(0);
  const right = buffer.getChannelData(1);
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t / 0.5);
    left[i] = (Math.random() * 2 - 1) * env;
    right[i] = (Math.random() * 2 - 1) * env;
  }
  return buffer;
}

function getMasterGain(): GainNode {
  const ctx = ensureAudioContext();
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.8;
    masterGain.connect(ctx.destination);

    reverbNode = ctx.createConvolver();
    reverbNode.buffer = createReverbIR(ctx);
    reverbNode.connect(ctx.destination);
  }
  return masterGain;
}

// ─── Loading (fetch only — no AudioContext needed) ──────────────────────────

async function fetchSound(id: string): Promise<void> {
  const entry = soundMap.get(id);
  if (!entry) {
    setLoadState(id, 'error');
    return;
  }

  if (rawBufferCache.has(id) || decodedBufferCache.has(id)) {
    setLoadState(id, 'ready');
    return;
  }

  const current = loadStates.get(id);
  if (current === 'loading' || current === 'ready') {
    return;
  }

  setLoadState(id, 'loading');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), LOAD_TIMEOUT);

  try {
    const response = await fetch(`/${entry.filePath}`, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const arrayBuffer = await response.arrayBuffer();
    rawBufferCache.set(id, arrayBuffer);
    setLoadState(id, 'ready');
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn(`[AudioEngine] Failed to fetch "${id}":`, err);
    setLoadState(id, 'error');
  }
}

export async function loadSounds(ids: string[]): Promise<void> {
  await Promise.allSettled(ids.map(id => fetchSound(id)));
}

// Decode a raw buffer on demand (requires AudioContext from user gesture)
async function getDecodedBuffer(id: string): Promise<AudioBuffer | null> {
  if (decodedBufferCache.has(id)) {
    return decodedBufferCache.get(id)!;
  }

  const raw = rawBufferCache.get(id);
  if (!raw) {
    return null;
  }

  try {
    const ctx = ensureAudioContext();
    // Must clone the ArrayBuffer because decodeAudioData detaches it
    const clone = raw.slice(0);
    const decoded = await ctx.decodeAudioData(clone);
    decodedBufferCache.set(id, decoded);
    return decoded;
  } catch (err) {
    console.warn(`[AudioEngine] Failed to decode "${id}":`, err);
    setLoadState(id, 'error');
    return null;
  }
}

// ─── Playback ─────────────────────────────────────────────────────────────────

export async function startSound(id: string, volume: number): Promise<void> {
  stopSound(id);

  // Resume AudioContext (must be in user gesture call stack)
  await resumeContext();

  const buffer = await getDecodedBuffer(id);
  if (!buffer) {
    console.warn(`[AudioEngine] No buffer for "${id}"`);
    return;
  }

  const entry = soundMap.get(id);
  if (!entry) return;

  const ctx = ensureAudioContext();
  const master = getMasterGain();

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + FADE_TIME);

  gainNode.connect(master);

  if (entry.reverb && reverbNode) {
    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.15;
    gainNode.connect(wetGain);
    wetGain.connect(reverbNode);
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = entry.type === 'loop';
  source.connect(gainNode);

  if (entry.type === 'oneshot') {
    source.onended = () => {
      activeSounds.delete(id);
      try { gainNode.disconnect(); } catch { /* ok */ }
    };
  }

  source.start();
  activeSounds.set(id, { source, gainNode });
}

export function stopSound(id: string): void {
  const entry = activeSounds.get(id);
  if (!entry) return;

  activeSounds.delete(id);

  try {
    const ctx = ensureAudioContext();
    entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
    entry.gainNode.gain.setValueAtTime(entry.gainNode.gain.value, ctx.currentTime);
    entry.gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + FADE_TIME);
  } catch {
    // context may have been closed
  }

  setTimeout(() => {
    try { entry.source.stop(); } catch { /* ok */ }
    try { entry.gainNode.disconnect(); } catch { /* ok */ }
  }, FADE_TIME * 1000 + 10);
}

export function setSoundVolume(id: string, volume: number): void {
  const entry = activeSounds.get(id);
  if (!entry) return;
  const ctx = ensureAudioContext();
  entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
  entry.gainNode.gain.setTargetAtTime(volume, ctx.currentTime, 0.02);
}

export function setMasterVolume(value: number): void {
  const gain = getMasterGain();
  const ctx = ensureAudioContext();
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setTargetAtTime(value, ctx.currentTime, 0.03);
}

export function stopAllSounds(): void {
  for (const id of Array.from(activeSounds.keys())) {
    stopSound(id);
  }
}

export function isSoundActive(id: string): boolean {
  return activeSounds.has(id);
}

export function getLoadState(id: string): SoundLoadState {
  return loadStates.get(id) ?? 'idle';
}

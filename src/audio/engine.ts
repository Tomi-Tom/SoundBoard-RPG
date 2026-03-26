import { soundMap } from '../data/sounds';
import type { SoundLoadState } from '../types';

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let reverbNode: ConvolverNode | null = null;

const bufferCache = new Map<string, AudioBuffer>();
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

// ─── Audio context + routing ─────────────────────────────────────────────────

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  if (audioContext.state === 'suspended') {
    void audioContext.resume();
  }
  return audioContext;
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
  const ctx = getAudioContext();
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.8;

    // Reverb node — created once, connected per-sound when entry.reverb is true
    reverbNode = ctx.createConvolver();
    reverbNode.buffer = createReverbIR(ctx);
    reverbNode.connect(ctx.destination);

    // Master goes directly to destination (dry path)
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

// ─── Loading ─────────────────────────────────────────────────────────────────

async function loadSingle(id: string): Promise<void> {
  const entry = soundMap.get(id);
  if (!entry) {
    setLoadState(id, 'error');
    return;
  }

  if (bufferCache.has(id)) {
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
    const ctx = getAudioContext();
    const audioBuffer = await ctx.decodeAudioData(arrayBuffer);

    bufferCache.set(id, audioBuffer);
    setLoadState(id, 'ready');
  } catch (err) {
    clearTimeout(timeoutId);
    console.warn(`[AudioEngine] Failed to load sound "${id}":`, err);
    setLoadState(id, 'error');
  }
}

export async function loadSounds(ids: string[]): Promise<void> {
  await Promise.allSettled(ids.map(id => loadSingle(id)));
}

// ─── Playback ─────────────────────────────────────────────────────────────────

export function startSound(id: string, volume: number): void {
  stopSound(id);

  const buffer = bufferCache.get(id);
  if (!buffer) {
    console.warn(`[AudioEngine] Buffer not ready for "${id}"`);
    return;
  }

  const entry = soundMap.get(id);
  if (!entry) {
    return;
  }

  const ctx = getAudioContext();
  const master = getMasterGain();

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0, ctx.currentTime);
  gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + FADE_TIME);

  // Dry path: gainNode → masterGain → destination
  gainNode.connect(master);

  // Wet path (per-sound reverb): gainNode → wetGain → reverbNode → destination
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
      try { gainNode.disconnect(); } catch { /* already disconnected */ }
    };
  }

  source.start();
  activeSounds.set(id, { source, gainNode });
}

export function stopSound(id: string): void {
  const entry = activeSounds.get(id);
  if (!entry) return;

  activeSounds.delete(id);

  const ctx = getAudioContext();
  try {
    entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
    entry.gainNode.gain.setValueAtTime(entry.gainNode.gain.value, ctx.currentTime);
    entry.gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + FADE_TIME);
  } catch {
    // context may have been closed
  }

  setTimeout(() => {
    try { entry.source.stop(); } catch { /* already stopped */ }
    try { entry.gainNode.disconnect(); } catch { /* already disconnected */ }
  }, FADE_TIME * 1000 + 10);
}

export function setSoundVolume(id: string, volume: number): void {
  const entry = activeSounds.get(id);
  if (!entry) return;
  const ctx = getAudioContext();
  entry.gainNode.gain.cancelScheduledValues(ctx.currentTime);
  entry.gainNode.gain.setTargetAtTime(volume, ctx.currentTime, 0.02);
}

export function setMasterVolume(value: number): void {
  const gain = getMasterGain();
  const ctx = getAudioContext();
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

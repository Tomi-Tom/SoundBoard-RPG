import type { SoundDefinition, SoundHandle } from '../types';
import { makeNoiseSource, createPinkNoiseBuffer, createBrownNoiseBuffer, createNoiseBuffer } from '../audio/engine';

// ─── Helper: schedule random repeating events ──────────────────────────────

function scheduleEvents(
  ctx: AudioContext,
  dest: AudioNode,
  intervalMs: [number, number],
  createEvent: (ctx: AudioContext, dest: AudioNode) => void,
): ReturnType<typeof setInterval> {
  const [min, max] = intervalMs;
  const fire = () => {
    createEvent(ctx, dest);
  };
  fire();
  return setInterval(fire, min + Math.random() * (max - min));
}

// ─── TAVERN ─────────────────────────────────────────────────────────────────

function synthFire(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const noise = ctx.createBufferSource();
  noise.buffer = createBrownNoiseBuffer(ctx, 2);
  noise.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 800; bp.Q.value = 0.8;
  const gain = ctx.createGain(); gain.gain.value = 0.3;
  noise.connect(bp).connect(gain).connect(dest);
  noise.start();

  const crackle = setInterval(() => {
    const o = ctx.createOscillator();
    o.frequency.value = 2000 + Math.random() * 3000;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.08 * Math.random(), ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    o.connect(g).connect(dest);
    o.start(); o.stop(ctx.currentTime + 0.05);
  }, 50 + Math.random() * 100);

  return { stop: () => { noise.stop(); clearInterval(crackle); } };
}

function synthTavernMusic(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const notes = [262, 294, 330, 349, 392, 440, 494, 523];
  const gain = ctx.createGain(); gain.gain.value = 0.12;
  gain.connect(dest);
  let running = true;
  const play = () => {
    if (!running) return;
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    o.connect(g).connect(gain);
    o.start(); o.stop(ctx.currentTime + 0.4);
    setTimeout(play, 200 + Math.random() * 300);
  };
  play();
  return { stop: () => { running = false; } };
}

function synthCrowd(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const noise = ctx.createBufferSource();
  noise.buffer = createBrownNoiseBuffer(ctx, 3);
  noise.loop = true;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass'; bp.frequency.value = 400; bp.Q.value = 0.3;
  const gain = ctx.createGain(); gain.gain.value = 0.2;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.3;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.05;
  lfo.connect(lfoG).connect(gain.gain);
  lfo.start();
  noise.connect(bp).connect(gain).connect(dest);
  noise.start();
  return { stop: () => { noise.stop(); lfo.stop(); } };
}

function synthGlasses(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const gain = ctx.createGain(); gain.gain.value = 0.08; gain.connect(dest);
  const iv = setInterval(() => {
    const freq = 1200 + Math.random() * 2000;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.connect(g).connect(gain);
    o.start(); o.stop(ctx.currentTime + 0.15);
  }, 800 + Math.random() * 2000);
  return { stop: () => clearInterval(iv) };
}

function synthDoor(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 80;
  o.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.5);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  o.connect(g).connect(dest);
  o.start(); o.stop(ctx.currentTime + 0.5);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── DUNGEON ────────────────────────────────────────────────────────────────

function synthDrips(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const gain = ctx.createGain(); gain.gain.value = 0.15; gain.connect(dest);
  const iv = scheduleEvents(ctx, gain, [500, 3000], (c, d) => {
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(1500 + Math.random() * 1500, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(400, c.currentTime + 0.08);
    const g = c.createGain();
    g.gain.setValueAtTime(0.2, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.1);
    o.connect(g).connect(d);
    o.start(); o.stop(c.currentTime + 0.1);
  });
  return { stop: () => clearInterval(iv) };
}

function synthRumble(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 45;
  const g = ctx.createGain(); g.gain.value = 0.15;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08;
  const lfoG = ctx.createGain(); lfoG.gain.value = 10;
  lfo.connect(lfoG).connect(o.frequency);
  lfo.start();
  o.connect(g).connect(dest); o.start();
  return { stop: () => { o.stop(); lfo.stop(); } };
}

function synthTorchCrackle(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const noise = ctx.createBufferSource();
  noise.buffer = createPinkNoiseBuffer(ctx, 2); noise.loop = true;
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000;
  const g = ctx.createGain(); g.gain.value = 0.06;
  noise.connect(hp).connect(g).connect(dest); noise.start();
  return { stop: () => noise.stop() };
}

function synthChains(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const g = ctx.createGain(); g.gain.value = 0.2; g.connect(dest);
  for (let i = 0; i < 4; i++) {
    const o = ctx.createOscillator(); o.type = 'square';
    o.frequency.value = 800 + Math.random() * 2000;
    const eg = ctx.createGain();
    const t = ctx.currentTime + i * 0.06;
    eg.gain.setValueAtTime(0.15, t);
    eg.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(eg).connect(g); o.start(t); o.stop(t + 0.1);
  }
  return { stop: () => {} };
}

function synthRat(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(3000, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + 0.15);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.15, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 0.15);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── FOREST ─────────────────────────────────────────────────────────────────

function synthWind(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'pink');
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500;
  const g = ctx.createGain(); g.gain.value = 0.2;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.1;
  const lfoG = ctx.createGain(); lfoG.gain.value = 200;
  lfo.connect(lfoG).connect(lp.frequency); lfo.start();
  src.connect(lp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthBirds(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const g = ctx.createGain(); g.gain.value = 0.1; g.connect(dest);
  const iv = scheduleEvents(ctx, g, [1000, 4000], (c, d) => {
    const baseF = 2000 + Math.random() * 3000;
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(baseF, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(baseF * (0.8 + Math.random() * 0.4), c.currentTime + 0.1);
    const eg = c.createGain();
    eg.gain.setValueAtTime(0.12, c.currentTime);
    eg.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.12);
    o.connect(eg).connect(d); o.start(); o.stop(c.currentTime + 0.12);
  });
  return { stop: () => clearInterval(iv) };
}

function synthStream(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'white');
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2000; bp.Q.value = 0.3;
  const g = ctx.createGain(); g.gain.value = 0.08;
  src.connect(bp).connect(g).connect(dest); src.start();
  return { stop: () => src.stop() };
}

function synthCampfire(ctx: AudioContext, dest: AudioNode): SoundHandle {
  return synthFire(ctx, dest); // reuse fire synth
}

function synthBranch(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createNoiseBuffer(ctx, 0.1);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 2;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.4, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
  n.connect(bp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

function synthWolf(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 300;
  o.frequency.linearRampToValueAtTime(500, ctx.currentTime + 0.8);
  o.frequency.linearRampToValueAtTime(250, ctx.currentTime + 2);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, ctx.currentTime);
  g.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.3);
  g.gain.setValueAtTime(0.2, ctx.currentTime + 1.5);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
  o.connect(lp).connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 2.5);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── ARENA ──────────────────────────────────────────────────────────────────

function synthArenaMusic(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const notes = [196, 220, 262, 294, 330, 392];
  const g = ctx.createGain(); g.gain.value = 0.1; g.connect(dest);
  let running = true;
  const play = () => {
    if (!running) return;
    const freq = notes[Math.floor(Math.random() * notes.length)];
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = freq;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200;
    const eg = ctx.createGain();
    eg.gain.setValueAtTime(0.12, ctx.currentTime);
    eg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    o.connect(lp).connect(eg).connect(g); o.start(); o.stop(ctx.currentTime + 0.5);
    setTimeout(play, 250 + Math.random() * 250);
  };
  play();
  return { stop: () => { running = false; } };
}

function synthSword(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createNoiseBuffer(ctx, 0.2);
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.5, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  n.connect(hp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

function synthShield(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 150;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.4, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 0.3);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

function synthArrow(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createPinkNoiseBuffer(ctx, 0.3);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2000; bp.Q.value = 3;
  bp.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.2);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  n.connect(bp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

// ─── PORT ───────────────────────────────────────────────────────────────────

function synthWaves(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'brown');
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300;
  const g = ctx.createGain(); g.gain.value = 0.25;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.15;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.1;
  lfo.connect(lfoG).connect(g.gain); lfo.start();
  src.connect(lp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthSeagulls(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const g = ctx.createGain(); g.gain.value = 0.08; g.connect(dest);
  const iv = scheduleEvents(ctx, g, [2000, 6000], (c, d) => {
    const o = c.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(2500, c.currentTime);
    o.frequency.linearRampToValueAtTime(3500, c.currentTime + 0.1);
    o.frequency.linearRampToValueAtTime(2000, c.currentTime + 0.3);
    const eg = c.createGain();
    eg.gain.setValueAtTime(0.1, c.currentTime);
    eg.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.35);
    o.connect(eg).connect(d); o.start(); o.stop(c.currentTime + 0.35);
  });
  return { stop: () => clearInterval(iv) };
}

function synthBell(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 800;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 1.5);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

function synthFoghorn(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 80;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 200;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, ctx.currentTime);
  g.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.3);
  g.gain.setValueAtTime(0.3, ctx.currentTime + 1.5);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
  o.connect(lp).connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 2.5);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── FORGE ──────────────────────────────────────────────────────────────────

function synthFurnace(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'brown');
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
  const g = ctx.createGain(); g.gain.value = 0.25;
  src.connect(lp).connect(g).connect(dest); src.start();
  return { stop: () => src.stop() };
}

function synthBellows(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'pink');
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300;
  const g = ctx.createGain(); g.gain.value = 0.1;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.5;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.08;
  lfo.connect(lfoG).connect(g.gain); lfo.start();
  src.connect(lp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthAnvil(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const g = ctx.createGain(); g.gain.value = 0.15; g.connect(dest);
  const iv = setInterval(() => {
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 400 + Math.random() * 600;
    const eg = ctx.createGain();
    eg.gain.setValueAtTime(0.3, ctx.currentTime);
    eg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
    o.connect(eg).connect(g); o.start(); o.stop(ctx.currentTime + 0.15);
  }, 800 + Math.random() * 500);
  return { stop: () => clearInterval(iv) };
}

function synthQuench(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createNoiseBuffer(ctx, 1);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4000;
  lp.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.8);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);
  n.connect(lp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

function synthClang(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 600;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.4, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 0.2);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── TEMPLE ─────────────────────────────────────────────────────────────────

function synthChoir(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const freqs = [262, 330, 392];
  const oscs: OscillatorNode[] = [];
  const masterG = ctx.createGain(); masterG.gain.value = 0.08; masterG.connect(dest);
  for (const f of freqs) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 4 + Math.random();
    const lfoG = ctx.createGain(); lfoG.gain.value = 2;
    lfo.connect(lfoG).connect(o.frequency); lfo.start();
    o.connect(masterG); o.start();
    oscs.push(o, lfo);
  }
  return { stop: () => oscs.forEach(o => { try { o.stop(); } catch { /* ok */ } }) };
}

function synthEcho(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'brown');
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 200;
  const g = ctx.createGain(); g.gain.value = 0.06;
  src.connect(lp).connect(g).connect(dest); src.start();
  return { stop: () => src.stop() };
}

function synthMysticalWind(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'pink');
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 800; bp.Q.value = 2;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.05;
  const lfoG = ctx.createGain(); lfoG.gain.value = 400;
  lfo.connect(lfoG).connect(bp.frequency); lfo.start();
  const g = ctx.createGain(); g.gain.value = 0.06;
  src.connect(bp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthTempleBell(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const freqs = [523, 659, 784];
  freqs.forEach((f, i) => {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.15 / (i + 1), ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
    o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 2);
  });
  return { stop: () => {} };
}

function synthMagic(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(400, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(2000, ctx.currentTime + 0.3);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 0.5);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

function synthGong(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 100;
  const n = ctx.createBufferSource(); n.buffer = createBrownNoiseBuffer(ctx, 3);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 200;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.4, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 3);
  n.connect(lp).connect(g); n.start(); n.stop(ctx.currentTime + 3);
  return { stop: () => { try { o.stop(); n.stop(); } catch { /* ok */ } } };
}

// ─── CRYPT ──────────────────────────────────────────────────────────────────

function synthWhispers(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'pink');
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1500; bp.Q.value = 5;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.2;
  const lfoG = ctx.createGain(); lfoG.gain.value = 500;
  lfo.connect(lfoG).connect(bp.frequency); lfo.start();
  const g = ctx.createGain(); g.gain.value = 0.04;
  src.connect(bp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthColdWind(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const src = makeNoiseSource(ctx, 'pink');
  const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1000;
  const g = ctx.createGain(); g.gain.value = 0.06;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.08;
  const lfoG = ctx.createGain(); lfoG.gain.value = 0.04;
  lfo.connect(lfoG).connect(g.gain); lfo.start();
  src.connect(hp).connect(g).connect(dest); src.start();
  return { stop: () => { src.stop(); lfo.stop(); } };
}

function synthCryptChains(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const g = ctx.createGain(); g.gain.value = 0.06; g.connect(dest);
  const iv = setInterval(() => {
    for (let i = 0; i < 2; i++) {
      const o = ctx.createOscillator(); o.type = 'square';
      o.frequency.value = 1000 + Math.random() * 3000;
      const eg = ctx.createGain();
      const t = ctx.currentTime + i * 0.03;
      eg.gain.setValueAtTime(0.08, t);
      eg.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
      o.connect(eg).connect(g); o.start(t); o.stop(t + 0.06);
    }
  }, 2000 + Math.random() * 4000);
  return { stop: () => clearInterval(iv) };
}

function synthStoneGrind(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createBrownNoiseBuffer(ctx, 1.5);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 300;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, ctx.currentTime);
  g.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.2);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
  n.connect(lp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

function synthCreak(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 120;
  o.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 0.3);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.2, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  o.connect(lp).connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 0.3);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

function synthScream(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const o = ctx.createOscillator(); o.type = 'sawtooth';
  o.frequency.setValueAtTime(600, ctx.currentTime);
  o.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.2);
  o.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 1);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.2, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
  o.connect(lp).connect(g).connect(dest); o.start(); o.stop(ctx.currentTime + 1.2);
  return { stop: () => { try { o.stop(); } catch { /* ok */ } } };
}

// ─── FX BAR (quick combat effects) ─────────────────────────────────────────

function synthExplosion(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createBrownNoiseBuffer(ctx, 1.5);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.5, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
  n.connect(lp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

function synthThunder(ctx: AudioContext, dest: AudioNode): SoundHandle {
  const n = ctx.createBufferSource(); n.buffer = createBrownNoiseBuffer(ctx, 2);
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2000, ctx.currentTime);
  lp.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 1.5);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.5, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2);
  n.connect(lp).connect(g).connect(dest); n.start();
  return { stop: () => { try { n.stop(); } catch { /* ok */ } } };
}

// ═══════════════════════════════════════════════════════════════════════════
// SOUND CATALOG
// ═══════════════════════════════════════════════════════════════════════════

export const sounds: SoundDefinition[] = [
  // TAVERN
  { id: 'tavern-fire', name: 'Cheminée', playMode: 'loop', synthesize: synthFire },
  { id: 'tavern-music', name: 'Barde', playMode: 'loop', synthesize: synthTavernMusic },
  { id: 'tavern-crowd', name: 'Clients', playMode: 'loop', synthesize: synthCrowd },
  { id: 'tavern-glasses', name: 'Verres', playMode: 'loop', synthesize: synthGlasses },
  { id: 'tavern-door', name: 'Porte', playMode: 'oneshot', synthesize: synthDoor },
  // DUNGEON
  { id: 'dungeon-drips', name: 'Gouttes', playMode: 'loop', synthesize: synthDrips },
  { id: 'dungeon-rumble', name: 'Rumble', playMode: 'loop', synthesize: synthRumble },
  { id: 'dungeon-torches', name: 'Torches', playMode: 'loop', synthesize: synthTorchCrackle },
  { id: 'dungeon-chains', name: 'Chaînes', playMode: 'oneshot', synthesize: synthChains },
  { id: 'dungeon-rat', name: 'Rat', playMode: 'oneshot', synthesize: synthRat },
  // FOREST
  { id: 'forest-wind', name: 'Vent', playMode: 'loop', synthesize: synthWind },
  { id: 'forest-birds', name: 'Oiseaux', playMode: 'loop', synthesize: synthBirds },
  { id: 'forest-stream', name: 'Ruisseau', playMode: 'loop', synthesize: synthStream },
  { id: 'forest-campfire', name: 'Feu de camp', playMode: 'loop', synthesize: synthCampfire },
  { id: 'forest-branch', name: 'Branche', playMode: 'oneshot', synthesize: synthBranch },
  { id: 'forest-wolf', name: 'Loup', playMode: 'oneshot', synthesize: synthWolf },
  // ARENA
  { id: 'arena-crowd', name: 'Foule', playMode: 'loop', synthesize: synthCrowd },
  { id: 'arena-epic', name: 'Musique épique', playMode: 'loop', synthesize: synthArenaMusic },
  { id: 'arena-torches', name: 'Braseros', playMode: 'loop', synthesize: synthTorchCrackle },
  { id: 'arena-sword', name: 'Épée', playMode: 'oneshot', synthesize: synthSword },
  { id: 'arena-shield', name: 'Bouclier', playMode: 'oneshot', synthesize: synthShield },
  { id: 'arena-arrow', name: 'Flèche', playMode: 'oneshot', synthesize: synthArrow },
  // PORT
  { id: 'port-waves', name: 'Vagues', playMode: 'loop', synthesize: synthWaves },
  { id: 'port-wind', name: 'Vent marin', playMode: 'loop', synthesize: synthWind },
  { id: 'port-seagulls', name: 'Mouettes', playMode: 'loop', synthesize: synthSeagulls },
  { id: 'port-bell', name: 'Cloche', playMode: 'oneshot', synthesize: synthBell },
  { id: 'port-foghorn', name: 'Corne de brume', playMode: 'oneshot', synthesize: synthFoghorn },
  // FORGE
  { id: 'forge-furnace', name: 'Fournaise', playMode: 'loop', synthesize: synthFurnace },
  { id: 'forge-bellows', name: 'Soufflet', playMode: 'loop', synthesize: synthBellows },
  { id: 'forge-anvil', name: 'Enclume', playMode: 'loop', synthesize: synthAnvil },
  { id: 'forge-quench', name: 'Trempe', playMode: 'oneshot', synthesize: synthQuench },
  { id: 'forge-clang', name: 'Métal', playMode: 'oneshot', synthesize: synthClang },
  // TEMPLE
  { id: 'temple-choir', name: 'Choeur', playMode: 'loop', synthesize: synthChoir },
  { id: 'temple-echo', name: 'Voûte', playMode: 'loop', synthesize: synthEcho },
  { id: 'temple-wind', name: 'Carillons', playMode: 'loop', synthesize: synthMysticalWind },
  { id: 'temple-bell', name: 'Cloche', playMode: 'oneshot', synthesize: synthTempleBell },
  { id: 'temple-magic', name: 'Sort', playMode: 'oneshot', synthesize: synthMagic },
  { id: 'temple-gong', name: 'Gong', playMode: 'oneshot', synthesize: synthGong },
  // CRYPT
  { id: 'crypt-whispers', name: 'Murmures', playMode: 'loop', synthesize: synthWhispers },
  { id: 'crypt-wind', name: 'Vent glacial', playMode: 'loop', synthesize: synthColdWind },
  { id: 'crypt-chains', name: 'Chaînes', playMode: 'loop', synthesize: synthCryptChains },
  { id: 'crypt-stone', name: 'Pierre', playMode: 'oneshot', synthesize: synthStoneGrind },
  { id: 'crypt-creak', name: 'Craquement', playMode: 'oneshot', synthesize: synthCreak },
  { id: 'crypt-scream', name: 'Cri', playMode: 'oneshot', synthesize: synthScream },
  // FX BAR
  { id: 'fx-sword', name: 'Épée', playMode: 'oneshot', synthesize: synthSword },
  { id: 'fx-arrow', name: 'Flèche', playMode: 'oneshot', synthesize: synthArrow },
  { id: 'fx-explosion', name: 'Explosion', playMode: 'oneshot', synthesize: synthExplosion },
  { id: 'fx-magic', name: 'Magie', playMode: 'oneshot', synthesize: synthMagic },
  { id: 'fx-shield', name: 'Bouclier', playMode: 'oneshot', synthesize: synthShield },
  { id: 'fx-thunder', name: 'Tonnerre', playMode: 'oneshot', synthesize: synthThunder },
];

export const soundMap = new Map(sounds.map(s => [s.id, s]));

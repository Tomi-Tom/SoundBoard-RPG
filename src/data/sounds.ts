import type { SoundCatalogEntry } from '../types';

export const sounds: SoundCatalogEntry[] = [
  // === TAVERN ===
  { id: 'tavern-fire', filePath: 'audio/tavern/fire.mp3', type: 'loop', roomId: 'tavern', reverb: true },
  { id: 'tavern-music', filePath: 'audio/tavern/music.mp3', type: 'loop', roomId: 'tavern', reverb: true },
  { id: 'tavern-crowd', filePath: 'audio/tavern/crowd.mp3', type: 'loop', roomId: 'tavern', reverb: true },
  { id: 'tavern-glasses', filePath: 'audio/tavern/glasses.mp3', type: 'loop', roomId: 'tavern', reverb: true },
  { id: 'tavern-door', filePath: 'audio/tavern/door.mp3', type: 'oneshot', roomId: 'tavern', reverb: false },

  // === DUNGEON ===
  { id: 'dungeon-drips', filePath: 'audio/dungeon/drips.mp3', type: 'loop', roomId: 'dungeon', reverb: true },
  { id: 'dungeon-rumble', filePath: 'audio/dungeon/rumble.mp3', type: 'loop', roomId: 'dungeon', reverb: true },
  { id: 'dungeon-torches', filePath: 'audio/dungeon/torches.mp3', type: 'loop', roomId: 'dungeon', reverb: true },
  { id: 'dungeon-chains', filePath: 'audio/dungeon/chains.mp3', type: 'oneshot', roomId: 'dungeon', reverb: false },
  { id: 'dungeon-rat', filePath: 'audio/dungeon/rat.mp3', type: 'oneshot', roomId: 'dungeon', reverb: false },

  // === FOREST ===
  { id: 'forest-wind', filePath: 'audio/forest/wind.mp3', type: 'loop', roomId: 'forest', reverb: false },
  { id: 'forest-birds', filePath: 'audio/forest/birds.mp3', type: 'loop', roomId: 'forest', reverb: false },
  { id: 'forest-stream', filePath: 'audio/forest/stream.mp3', type: 'loop', roomId: 'forest', reverb: false },
  { id: 'forest-campfire', filePath: 'audio/forest/campfire.mp3', type: 'loop', roomId: 'forest', reverb: false },
  { id: 'forest-branch', filePath: 'audio/forest/branch.mp3', type: 'oneshot', roomId: 'forest', reverb: false },
  { id: 'forest-wolf', filePath: 'audio/forest/wolf.mp3', type: 'oneshot', roomId: 'forest', reverb: false },

  // === ARENA ===
  { id: 'arena-crowd', filePath: 'audio/arena/crowd.mp3', type: 'loop', roomId: 'arena', reverb: true },
  { id: 'arena-epic', filePath: 'audio/arena/epic.mp3', type: 'loop', roomId: 'arena', reverb: true },
  { id: 'arena-torches', filePath: 'audio/arena/torches.mp3', type: 'loop', roomId: 'arena', reverb: true },
  { id: 'arena-sword', filePath: 'audio/arena/sword.mp3', type: 'oneshot', roomId: 'arena', reverb: false },
  { id: 'arena-shield', filePath: 'audio/arena/shield.mp3', type: 'oneshot', roomId: 'arena', reverb: false },
  { id: 'arena-arrow', filePath: 'audio/arena/arrow.mp3', type: 'oneshot', roomId: 'arena', reverb: false },

  // === PORT ===
  { id: 'port-waves', filePath: 'audio/port/waves.mp3', type: 'loop', roomId: 'port', reverb: false },
  { id: 'port-wind', filePath: 'audio/port/wind.mp3', type: 'loop', roomId: 'port', reverb: false },
  { id: 'port-seagulls', filePath: 'audio/port/seagulls.mp3', type: 'loop', roomId: 'port', reverb: false },
  { id: 'port-bell', filePath: 'audio/port/bell.mp3', type: 'oneshot', roomId: 'port', reverb: false },
  { id: 'port-foghorn', filePath: 'audio/port/foghorn.mp3', type: 'oneshot', roomId: 'port', reverb: false },

  // === FORGE ===
  { id: 'forge-furnace', filePath: 'audio/forge/furnace.mp3', type: 'loop', roomId: 'forge', reverb: true },
  { id: 'forge-bellows', filePath: 'audio/forge/bellows.mp3', type: 'loop', roomId: 'forge', reverb: true },
  { id: 'forge-anvil', filePath: 'audio/forge/anvil.mp3', type: 'loop', roomId: 'forge', reverb: true },
  { id: 'forge-quench', filePath: 'audio/forge/quench.mp3', type: 'oneshot', roomId: 'forge', reverb: false },
  { id: 'forge-clang', filePath: 'audio/forge/clang.mp3', type: 'oneshot', roomId: 'forge', reverb: false },

  // === TEMPLE ===
  { id: 'temple-choir', filePath: 'audio/temple/choir.mp3', type: 'loop', roomId: 'temple', reverb: true },
  { id: 'temple-echo', filePath: 'audio/temple/echo.mp3', type: 'loop', roomId: 'temple', reverb: true },
  { id: 'temple-wind', filePath: 'audio/temple/wind.mp3', type: 'loop', roomId: 'temple', reverb: true },
  { id: 'temple-bell', filePath: 'audio/temple/bell.mp3', type: 'oneshot', roomId: 'temple', reverb: false },
  { id: 'temple-magic', filePath: 'audio/temple/magic.mp3', type: 'oneshot', roomId: 'temple', reverb: false },
  { id: 'temple-gong', filePath: 'audio/temple/gong.mp3', type: 'oneshot', roomId: 'temple', reverb: false },

  // === CRYPT ===
  { id: 'crypt-whispers', filePath: 'audio/crypt/whispers.mp3', type: 'loop', roomId: 'crypt', reverb: true },
  { id: 'crypt-wind', filePath: 'audio/crypt/wind.mp3', type: 'loop', roomId: 'crypt', reverb: true },
  { id: 'crypt-chains', filePath: 'audio/crypt/chains.mp3', type: 'loop', roomId: 'crypt', reverb: true },
  { id: 'crypt-stone', filePath: 'audio/crypt/stone.mp3', type: 'oneshot', roomId: 'crypt', reverb: false },
  { id: 'crypt-creak', filePath: 'audio/crypt/creak.mp3', type: 'oneshot', roomId: 'crypt', reverb: false },
  { id: 'crypt-scream', filePath: 'audio/crypt/scream.mp3', type: 'oneshot', roomId: 'crypt', reverb: false },

  // === EFFECTS BAR (global, no room) ===
  { id: 'fx-sword', filePath: 'audio/fx/sword.mp3', type: 'oneshot', reverb: false },
  { id: 'fx-arrow', filePath: 'audio/fx/arrow.mp3', type: 'oneshot', reverb: false },
  { id: 'fx-explosion', filePath: 'audio/fx/explosion.mp3', type: 'oneshot', reverb: false },
  { id: 'fx-magic', filePath: 'audio/fx/magic.mp3', type: 'oneshot', reverb: false },
  { id: 'fx-shield', filePath: 'audio/fx/shield.mp3', type: 'oneshot', reverb: false },
  { id: 'fx-thunder', filePath: 'audio/fx/thunder.mp3', type: 'oneshot', reverb: false },
];

export const soundMap = new Map(sounds.map(s => [s.id, s]));

export function getSoundsForRoom(roomId: string): SoundCatalogEntry[] {
  return sounds.filter(s => s.roomId === roomId);
}

export function getEffectsBarSounds(): SoundCatalogEntry[] {
  return sounds.filter(s => !s.roomId);
}

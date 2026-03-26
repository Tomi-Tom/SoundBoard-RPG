import type { SoundCatalogEntry } from '../types';

export const sounds: SoundCatalogEntry[] = [
  // === TAVERN ===
  { id: 'tavern-fire', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'tavern', reverb: true, placeholder: true },
  { id: 'tavern-music', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'tavern', reverb: true, placeholder: true },
  { id: 'tavern-crowd', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'tavern', reverb: true, placeholder: true },
  { id: 'tavern-glasses', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'tavern', reverb: true, placeholder: true },
  { id: 'tavern-door', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'tavern', reverb: false, placeholder: true },

  // === DUNGEON ===
  { id: 'dungeon-drips', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'dungeon', reverb: true, placeholder: true },
  { id: 'dungeon-rumble', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'dungeon', reverb: true, placeholder: true },
  { id: 'dungeon-torches', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'dungeon', reverb: true, placeholder: true },
  { id: 'dungeon-chains', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'dungeon', reverb: false, placeholder: true },
  { id: 'dungeon-rat', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'dungeon', reverb: false, placeholder: true },

  // === FOREST ===
  { id: 'forest-wind', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forest', reverb: false, placeholder: true },
  { id: 'forest-birds', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forest', reverb: false, placeholder: true },
  { id: 'forest-stream', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forest', reverb: false, placeholder: true },
  { id: 'forest-campfire', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forest', reverb: false, placeholder: true },
  { id: 'forest-branch', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'forest', reverb: false, placeholder: true },
  { id: 'forest-wolf', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'forest', reverb: false, placeholder: true },

  // === ARENA ===
  { id: 'arena-crowd', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'arena', reverb: true, placeholder: true },
  { id: 'arena-epic', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'arena', reverb: true, placeholder: true },
  { id: 'arena-torches', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'arena', reverb: true, placeholder: true },
  { id: 'arena-sword', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'arena', reverb: false, placeholder: true },
  { id: 'arena-shield', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'arena', reverb: false, placeholder: true },
  { id: 'arena-arrow', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'arena', reverb: false, placeholder: true },

  // === PORT ===
  { id: 'port-waves', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'port', reverb: false, placeholder: true },
  { id: 'port-wind', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'port', reverb: false, placeholder: true },
  { id: 'port-seagulls', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'port', reverb: false, placeholder: true },
  { id: 'port-bell', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'port', reverb: false, placeholder: true },
  { id: 'port-foghorn', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'port', reverb: false, placeholder: true },

  // === FORGE ===
  { id: 'forge-furnace', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forge', reverb: true, placeholder: true },
  { id: 'forge-bellows', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forge', reverb: true, placeholder: true },
  { id: 'forge-anvil', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'forge', reverb: true, placeholder: true },
  { id: 'forge-quench', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'forge', reverb: false, placeholder: true },
  { id: 'forge-clang', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'forge', reverb: false, placeholder: true },

  // === TEMPLE ===
  { id: 'temple-choir', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'temple', reverb: true, placeholder: true },
  { id: 'temple-echo', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'temple', reverb: true, placeholder: true },
  { id: 'temple-wind', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'temple', reverb: true, placeholder: true },
  { id: 'temple-bell', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'temple', reverb: false, placeholder: true },
  { id: 'temple-magic', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'temple', reverb: false, placeholder: true },
  { id: 'temple-gong', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'temple', reverb: false, placeholder: true },

  // === CRYPT ===
  { id: 'crypt-whispers', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'crypt', reverb: true, placeholder: true },
  { id: 'crypt-wind', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'crypt', reverb: true, placeholder: true },
  { id: 'crypt-chains', filePath: 'audio/placeholder.mp3', type: 'loop', roomId: 'crypt', reverb: true, placeholder: true },
  { id: 'crypt-stone', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'crypt', reverb: false, placeholder: true },
  { id: 'crypt-creak', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'crypt', reverb: false, placeholder: true },
  { id: 'crypt-scream', filePath: 'audio/placeholder.mp3', type: 'oneshot', roomId: 'crypt', reverb: false, placeholder: true },

  // === EFFECTS BAR (global, no room) ===
  { id: 'fx-sword', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
  { id: 'fx-arrow', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
  { id: 'fx-explosion', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
  { id: 'fx-magic', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
  { id: 'fx-shield', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
  { id: 'fx-thunder', filePath: 'audio/placeholder.mp3', type: 'oneshot', reverb: false, placeholder: true },
];

export const soundMap = new Map(sounds.map(s => [s.id, s]));

export function getSoundsForRoom(roomId: string): SoundCatalogEntry[] {
  return sounds.filter(s => s.roomId === roomId);
}

export function getEffectsBarSounds(): SoundCatalogEntry[] {
  return sounds.filter(s => !s.roomId);
}

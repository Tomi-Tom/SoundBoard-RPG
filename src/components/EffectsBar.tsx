import { useEffect } from 'react';
import type { SoundLoadState } from '../types';
import { getEffectsBarSounds } from '../data/sounds';

interface EffectsBarProps {
  activeSounds: Record<string, { volume: number }>;
  loadStates: Record<string, SoundLoadState>;
  onToggleSound: (soundId: string) => void;
  onLoadSounds: (soundIds: string[]) => void;
}

const FX_ICONS: Record<string, string> = {
  'fx-sword': '⚔️',
  'fx-arrow': '🏹',
  'fx-explosion': '💥',
  'fx-magic': '✨',
  'fx-shield': '🛡️',
  'fx-thunder': '⚡',
};

const FX_NAMES: Record<string, string> = {
  'fx-sword': 'Épée',
  'fx-arrow': 'Flèche',
  'fx-explosion': 'Explosion',
  'fx-magic': 'Magie',
  'fx-shield': 'Bouclier',
  'fx-thunder': 'Tonnerre',
};

const fxSounds = getEffectsBarSounds();
const fxSoundIds = fxSounds.map(s => s.id);

export default function EffectsBar({
  activeSounds,
  loadStates,
  onToggleSound,
  onLoadSounds,
}: EffectsBarProps) {
  useEffect(() => {
    onLoadSounds(fxSoundIds);
  }, [onLoadSounds]);

  return (
    <div role="toolbar" aria-label="Quick effects" className="effects-bar">
      {fxSounds.map(sound => {
        const isActive = sound.id in activeSounds;
        const loadState = loadStates[sound.id] ?? 'idle';
        const isError = loadState === 'error';
        const isLoading = loadState === 'loading';

        return (
          <button
            key={sound.id}
            className={`fx-btn${isActive ? ' fx-active' : ''}${isError ? ' fx-error' : ''}`}
            onClick={() => onToggleSound(sound.id)}
            disabled={isLoading}
            aria-pressed={isActive}
            aria-label={FX_NAMES[sound.id] ?? sound.id}
          >
            <span aria-hidden="true">{FX_ICONS[sound.id]}</span>
            <span>{FX_NAMES[sound.id] ?? sound.id}</span>
          </button>
        );
      })}
    </div>
  );
}

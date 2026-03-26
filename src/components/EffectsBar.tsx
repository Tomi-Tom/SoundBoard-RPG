import { sounds } from '../data/sounds';

interface EffectsBarProps {
  activeSounds: Record<string, { volume: number }>;
  onToggleSound: (soundId: string) => void;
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

// FX sounds are those with id starting with 'fx-'
const fxSounds = sounds.filter(s => s.id.startsWith('fx-'));

export default function EffectsBar({ activeSounds, onToggleSound }: EffectsBarProps) {
  return (
    <div role="toolbar" aria-label="Quick effects" className="effects-bar">
      {fxSounds.map(fx => {
        const isActive = fx.id in activeSounds;
        return (
          <button
            key={fx.id}
            className={`fx-btn ${isActive ? 'fx-active' : ''}`}
            onClick={() => onToggleSound(fx.id)}
            aria-label={`${FX_NAMES[fx.id] ?? fx.id}${isActive ? ' (playing)' : ''}`}
          >
            <span className="fx-icon">{FX_ICONS[fx.id] ?? '🔊'}</span>
            <span className="fx-name">{FX_NAMES[fx.id] ?? fx.id}</span>
          </button>
        );
      })}
    </div>
  );
}

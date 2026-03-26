import { useState, useCallback } from 'react';
import type { RoomObject, SoundLoadState } from '../types';
import { soundMap } from '../data/sounds';

interface SoundButtonProps {
  object: RoomObject;
  isActive: boolean;
  volume: number;
  loadState: SoundLoadState;
  roomColor: string;
  onToggle: (soundId: string) => void;
  onVolumeChange: (soundId: string, volume: number) => void;
}

export default function SoundButton({
  object,
  isActive,
  volume,
  loadState,
  roomColor,
  onToggle,
  onVolumeChange,
}: SoundButtonProps) {
  const [showVolume, setShowVolume] = useState(false);
  const sound = soundMap.get(object.soundId);
  const isLoop = sound?.type === 'loop';
  const isLoading = loadState === 'loading';
  const isError = loadState === 'error';

  const handleClick = useCallback(() => {
    if (isLoading) return;
    onToggle(object.soundId);
  }, [isLoading, onToggle, object.soundId]);

  return (
    <div
      className={`sound-btn ${isActive ? 'sound-btn-active' : ''} ${isLoading ? 'sound-btn-loading' : ''} ${isError ? 'sound-btn-error' : ''}`}
      style={{ '--btn-color': roomColor } as React.CSSProperties}
      role="button"
      tabIndex={isLoading ? -1 : 0}
      aria-label={`${object.name} — ${isLoop ? 'loop' : 'one-shot'}${isActive ? ', playing' : ''}`}
      aria-pressed={isLoop ? isActive : undefined}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}
      onMouseEnter={() => isActive && isLoop && setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      {/* Active indicator */}
      {isActive && <div className="sound-btn-pulse" aria-hidden="true" />}

      {/* Main content */}
      <div className="sound-btn-content">
        <span className="sound-btn-name">{object.name}</span>
        <span className="sound-btn-type">{isLoop ? '◉ Loop' : '◈ One-shot'}</span>
      </div>

      {/* Status indicators */}
      {isLoading && <div className="sound-btn-shimmer" aria-hidden="true" />}
      {isError && <span className="sound-btn-error-badge" title="Erreur — cliquer pour réessayer">⚠</span>}

      {/* Volume slider */}
      {showVolume && isActive && isLoop && (
        <div className="sound-btn-volume" onClick={(e) => e.stopPropagation()}>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            aria-label={`Volume ${object.name}: ${Math.round(volume * 100)}%`}
            onChange={(e) => onVolumeChange(object.soundId, parseFloat(e.target.value))}
          />
        </div>
      )}
    </div>
  );
}

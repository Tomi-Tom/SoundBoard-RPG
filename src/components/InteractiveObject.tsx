import { useState, useCallback, type KeyboardEvent } from 'react';
import type { RoomObject, SoundLoadState } from '../types';
import { soundMap } from '../data/sounds';

interface InteractiveObjectProps {
  object: RoomObject;
  isActive: boolean;
  volume: number;
  loadState: SoundLoadState;
  roomColor: string;
  onToggle: (soundId: string) => void;
  onVolumeChange: (soundId: string, volume: number) => void;
}

export function InteractiveObject({
  object,
  isActive,
  volume,
  loadState,
  roomColor,
  onToggle,
  onVolumeChange,
}: InteractiveObjectProps) {
  const [showVolume, setShowVolume] = useState(false);

  const soundEntry = soundMap.get(object.soundId);
  const isLoop = soundEntry?.type === 'loop';
  const isLoading = loadState === 'loading';
  const isError = loadState === 'error';

  const handleClick = useCallback(() => {
    if (isLoading) return;
    onToggle(object.soundId);
  }, [isLoading, onToggle, object.soundId]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick]
  );

  const classNames = [
    'interactive-object',
    isActive ? 'active' : '',
    isLoading || isError ? 'disabled' : '',
    `anim-${object.animationType}`,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classNames}
      style={{ '--room-color': roomColor } as React.CSSProperties}
      role="button"
      tabIndex={isLoading ? -1 : 0}
      aria-label={`${object.name} — ${isLoop ? 'loop' : 'one-shot'}${isActive ? ', playing' : ''}`}
      aria-pressed={isLoop ? isActive : undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => { if (isActive && isLoop) setShowVolume(true); }}
      onMouseLeave={() => setShowVolume(false)}
    >
      {isLoading && <div className="loading-shimmer" aria-hidden="true" />}

      {isError && (
        <span className="error-icon" aria-label="Error loading sound">⚠️</span>
      )}

      <div className={`object-visual${isActive ? ' glow' : ''}`} aria-hidden="true">
        {object.name}
      </div>

      <span className="type-badge">{isLoop ? 'LOOP' : 'ONE-SHOT'}</span>

      {showVolume && isActive && isLoop && (
        <input
          className="volume-slider"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          aria-label={`Volume for ${object.name}`}
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            e.stopPropagation();
            onVolumeChange(object.soundId, parseFloat(e.target.value));
          }}
        />
      )}
    </div>
  );
}

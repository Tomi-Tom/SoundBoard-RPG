import { useState, useCallback } from 'react';
import type { RoomObject } from '../types';
import { soundMap } from '../data/sounds';

interface SoundButtonProps {
  object: RoomObject;
  isActive: boolean;
  volume: number;
  roomColor: string;
  onToggle: (soundId: string) => void;
  onVolumeChange: (soundId: string, volume: number) => void;
}

export default function SoundButton({
  object,
  isActive,
  volume,
  roomColor,
  onToggle,
  onVolumeChange,
}: SoundButtonProps) {
  const [showVolume, setShowVolume] = useState(false);
  const sound = soundMap.get(object.soundId);
  const isLoop = sound?.playMode === 'loop';

  const handleClick = useCallback(() => {
    onToggle(object.soundId);
  }, [onToggle, object.soundId]);

  return (
    <div
      className={`sound-btn ${isActive ? 'sound-btn-active' : ''}`}
      style={{ '--btn-color': roomColor } as React.CSSProperties}
      role="button"
      tabIndex={0}
      aria-label={`${object.name} — ${isLoop ? 'loop' : 'one-shot'}${isActive ? ', playing' : ''}`}
      aria-pressed={isLoop ? isActive : undefined}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } }}
      onMouseEnter={() => isActive && isLoop && setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      {isActive && <div className="sound-btn-pulse" aria-hidden="true" />}

      <div className="sound-btn-content">
        <span className="sound-btn-name">{object.name}</span>
        <span className="sound-btn-type">{isLoop ? '◉ Loop' : '◈ One-shot'}</span>
      </div>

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

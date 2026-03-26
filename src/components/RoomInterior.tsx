import { useEffect } from 'react';
import type { RoomDefinition, SoundLoadState, ActiveSound } from '../types';
import { InteractiveObject } from './InteractiveObject';
import { Particles } from './Particles';

interface RoomInteriorProps {
  room: RoomDefinition;
  activeSounds: Record<string, ActiveSound>;
  loadStates: Record<string, SoundLoadState>;
  onToggleSound: (soundId: string) => void;
  onVolumeChange: (soundId: string, volume: number) => void;
  onBack: () => void;
  onLoadSounds: (soundIds: string[]) => void;
}

type ParticleType = 'embers' | 'leaves' | 'drips' | 'dust' | 'mist';

const ROOM_PARTICLES: Record<string, ParticleType> = {
  tavern: 'embers',
  dungeon: 'drips',
  forest: 'leaves',
  arena: 'embers',
  port: 'mist',
  forge: 'embers',
  temple: 'dust',
  crypt: 'mist',
};

export function RoomInterior({
  room,
  activeSounds,
  loadStates,
  onToggleSound,
  onVolumeChange,
  onBack,
  onLoadSounds,
}: RoomInteriorProps) {
  useEffect(() => {
    const soundIds = room.objects.map((obj) => obj.soundId);
    onLoadSounds(soundIds);
  }, [room.id, room.objects, onLoadSounds]);

  const particleType = ROOM_PARTICLES[room.id];

  return (
    <div
      className="room-interior"
      style={{ '--room-color': room.color } as React.CSSProperties}
    >
      {particleType && <Particles type={particleType} />}

      <header className="room-interior-header">
        <button className="back-button" onClick={onBack} aria-label="Back to map">
          ← Map
        </button>
        <h2 className="room-title">
          <span className="room-icon" aria-hidden="true">{room.icon}</span>
          {room.name}
        </h2>
      </header>

      <div className="objects-grid">
        {room.objects.map((obj) => (
          <InteractiveObject
            key={obj.id}
            object={obj}
            isActive={Boolean(activeSounds[obj.soundId])}
            volume={activeSounds[obj.soundId]?.volume ?? 1}
            loadState={loadStates[obj.soundId] ?? 'idle'}
            roomColor={room.color}
            onToggle={onToggleSound}
            onVolumeChange={onVolumeChange}
          />
        ))}
      </div>
    </div>
  );
}

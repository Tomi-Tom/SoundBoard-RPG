import { useState, useCallback, useEffect, useMemo } from 'react';
import './App.css';
import { useAudioEngine } from './hooks/useAudioEngine';
import { rooms, roomMap } from './data/rooms';
import { soundMap } from './data/sounds';
import RoomTabs from './components/RoomTabs';
import SoundButton from './components/SoundButton';
import EffectsBar from './components/EffectsBar';
import MasterControls from './components/MasterControls';

function App() {
  const [activeRoomId, setActiveRoomId] = useState(rooms[0].id);

  const {
    activeSounds, masterVolume, activeCount,
    toggleSound, changeVolume, changeMasterVolume, stopAll,
  } = useAudioEngine();

  const activeRoom = roomMap.get(activeRoomId)!;

  // Count active sounds per room (for tab badges)
  const activeSoundsByRoom = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const soundId of Object.keys(activeSounds)) {
      // Find which room this sound belongs to
      const room = rooms.find(r => r.objects.some(o => o.soundId === soundId));
      if (room) {
        counts[room.id] = (counts[room.id] ?? 0) + 1;
      }
    }
    return counts;
  }, [activeSounds]);

  const handleTimerEnd = useCallback(() => {
    toggleSound('fx-magic');
  }, [toggleSound]);

  // Escape to stop all
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (e.key === 'Escape') stopAll();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [stopAll]);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">
          <span className="title-icon">🎲</span>
          SoundBoard RPG
        </h1>
        <MasterControls
          masterVolume={masterVolume}
          activeCount={activeCount}
          onMasterVolumeChange={changeMasterVolume}
          onStopAll={stopAll}
          onTimerEnd={handleTimerEnd}
        />
      </header>

      <RoomTabs
        activeRoomId={activeRoomId}
        activeSoundsByRoom={activeSoundsByRoom}
        onSelectRoom={setActiveRoomId}
      />

      <main className="sound-panel" style={{ '--room-color': activeRoom.color } as React.CSSProperties}>
        <div className="sound-panel-header">
          <span className="panel-icon">{activeRoom.icon}</span>
          <h2 className="panel-title">{activeRoom.name}</h2>
          <span className="panel-count">
            {activeRoom.objects.filter(o => soundMap.get(o.soundId)?.playMode === 'loop').length} loops
            {' · '}
            {activeRoom.objects.filter(o => soundMap.get(o.soundId)?.playMode === 'oneshot').length} effets
          </span>
        </div>

        <div className="sound-grid">
          {activeRoom.objects.map((obj) => (
            <SoundButton
              key={obj.id}
              object={obj}
              isActive={!!activeSounds[obj.soundId]}
              volume={activeSounds[obj.soundId]?.volume ?? 0.7}
              roomColor={activeRoom.color}
              onToggle={toggleSound}
              onVolumeChange={changeVolume}
            />
          ))}
        </div>
      </main>

      <EffectsBar
        activeSounds={activeSounds}
        onToggleSound={toggleSound}
      />
    </div>
  );
}

export default App;

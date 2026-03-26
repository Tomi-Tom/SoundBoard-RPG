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
    activeSounds, loadStates, masterVolume, activeCount,
    loadRoomSounds, toggleSound, changeVolume, changeMasterVolume, stopAll,
  } = useAudioEngine();

  const activeRoom = roomMap.get(activeRoomId)!;

  // Load sounds when switching rooms
  useEffect(() => {
    const soundIds = activeRoom.objects.map(o => o.soundId);
    loadRoomSounds(soundIds);
  }, [activeRoomId, activeRoom.objects, loadRoomSounds]);

  // Count active sounds per room
  const activeSoundsByRoom = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const soundId of Object.keys(activeSounds)) {
      const entry = soundMap.get(soundId);
      if (entry?.roomId) {
        counts[entry.roomId] = (counts[entry.roomId] ?? 0) + 1;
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
      {/* Header */}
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

      {/* Room tabs */}
      <RoomTabs
        activeRoomId={activeRoomId}
        activeSoundsByRoom={activeSoundsByRoom}
        onSelectRoom={setActiveRoomId}
      />

      {/* Sound grid for selected room */}
      <main className="sound-panel" style={{ '--room-color': activeRoom.color } as React.CSSProperties}>
        <div className="sound-panel-header">
          <span className="panel-icon">{activeRoom.icon}</span>
          <h2 className="panel-title">{activeRoom.name}</h2>
          <span className="panel-count">
            {activeRoom.objects.filter(o => soundMap.get(o.soundId)?.type === 'loop').length} loops
            {' · '}
            {activeRoom.objects.filter(o => soundMap.get(o.soundId)?.type === 'oneshot').length} effects
          </span>
        </div>

        <div className="sound-grid">
          {activeRoom.objects.map((obj) => (
            <SoundButton
              key={obj.id}
              object={obj}
              isActive={!!activeSounds[obj.soundId]}
              volume={activeSounds[obj.soundId]?.volume ?? 0.7}
              loadState={loadStates[obj.soundId] ?? 'idle'}
              roomColor={activeRoom.color}
              onToggle={toggleSound}
              onVolumeChange={changeVolume}
            />
          ))}
        </div>
      </main>

      {/* Effects bar */}
      <EffectsBar
        activeSounds={activeSounds}
        loadStates={loadStates}
        onToggleSound={toggleSound}
        onLoadSounds={loadRoomSounds}
      />
    </div>
  );
}

export default App;

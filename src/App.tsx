import { useState, useCallback, useEffect, useMemo } from 'react';
import './App.css';
import { useAudioEngine } from './hooks/useAudioEngine';
import { rooms, roomMap } from './data/rooms';
import { soundMap } from './data/sounds';
import DungeonMap from './components/DungeonMap';
import RoomInterior from './components/RoomInterior';
import EffectsBar from './components/EffectsBar';
import MasterControls from './components/MasterControls';
import type { ViewState } from './types';

const ZOOM_DURATION = 500;
const FADE_DURATION = 200;

function App() {
  const [view, setView] = useState<ViewState>('map');
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [zoomingTo, setZoomingTo] = useState<string | null>(null);

  const {
    activeSounds, loadStates, masterVolume, activeCount,
    loadRoomSounds, toggleSound, changeVolume, changeMasterVolume, stopAll,
  } = useAudioEngine();

  // Count active sounds per room for map indicators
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

  // Zoom into room
  const handleRoomClick = useCallback((roomId: string) => {
    if (view !== 'map') return;
    setZoomingTo(roomId);
    setView('transitioning');
    setTimeout(() => {
      setActiveRoomId(roomId);
      setView('room');
      setZoomingTo(null);
    }, ZOOM_DURATION + FADE_DURATION);
  }, [view]);

  // Zoom back to map
  const handleBackToMap = useCallback(() => {
    setView('transitioning');
    setTimeout(() => {
      setActiveRoomId(null);
      setView('map');
    }, FADE_DURATION);
  }, []);

  // Timer end: play magic FX
  const handleTimerEnd = useCallback(() => {
    toggleSound('fx-magic');
  }, [toggleSound]);

  // Global Escape key: back to map or stop all
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        if (view === 'room') {
          handleBackToMap();
        } else if (view === 'map') {
          stopAll();
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [view, handleBackToMap, stopAll]);

  const activeRoom = activeRoomId ? roomMap.get(activeRoomId) : null;

  return (
    <div className="app dungeon-app">
      <header className="app-header">
        <h1 className="app-title">SoundBoard RPG</h1>
        <MasterControls
          masterVolume={masterVolume}
          activeCount={activeCount}
          onMasterVolumeChange={changeMasterVolume}
          onStopAll={stopAll}
          onTimerEnd={handleTimerEnd}
        />
      </header>

      <main className="dungeon-main">
        {/* Map always mounted but hidden when in room view (for zoom-out animation) */}
        <div className={`map-wrapper ${view === 'room' ? 'map-hidden' : ''}`}>
          <DungeonMap
            activeSoundsByRoom={activeSoundsByRoom}
            onRoomClick={handleRoomClick}
            zoomingTo={zoomingTo}
          />
        </div>

        {(view === 'room' || (view === 'transitioning' && activeRoomId)) && activeRoom && (
          <RoomInterior
            room={activeRoom}
            activeSounds={activeSounds}
            loadStates={loadStates}
            onToggleSound={toggleSound}
            onVolumeChange={changeVolume}
            onBack={handleBackToMap}
            onLoadSounds={loadRoomSounds}
          />
        )}
      </main>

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

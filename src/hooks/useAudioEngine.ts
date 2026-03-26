import { useState, useEffect, useRef, useCallback } from 'react';
import {
  onLoadStateChange,
  loadSounds,
  startSound,
  stopSound,
  setSoundVolume,
  setMasterVolume,
  stopAllSounds,
  isSoundActive,
  getLoadState,
} from '../audio/engine';
import { soundMap } from '../data/sounds';
import type { ActiveSound, SoundLoadState } from '../types';

export function useAudioEngine() {
  const [activeSounds, setActiveSounds] = useState<Record<string, ActiveSound>>({});
  const [loadStates, setLoadStates] = useState<Record<string, SoundLoadState>>({});
  const [masterVolume, setMasterVol] = useState(0.8);

  // Track oneshot auto-deactivate timers: soundId → timer handle
  const oneshotTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Subscribe to engine load state changes
  useEffect(() => {
    const unsub = onLoadStateChange((id, state) => {
      setLoadStates(prev => ({ ...prev, [id]: state }));
    });
    return unsub;
  }, []);

  const loadRoomSounds = useCallback(async (soundIds: string[]): Promise<void> => {
    // Optimistically mark all as loading in local state
    setLoadStates(prev => {
      const updates: Record<string, SoundLoadState> = {};
      for (const id of soundIds) {
        if (!prev[id] || prev[id] === 'idle') {
          updates[id] = 'loading';
        }
      }
      return { ...prev, ...updates };
    });
    await loadSounds(soundIds);
  }, []);

  const toggleSound = useCallback((id: string): void => {
    if (getLoadState(id) !== 'ready') {
      return;
    }

    if (isSoundActive(id)) {
      stopSound(id);
      setActiveSounds(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      // Cancel any pending oneshot timer
      if (oneshotTimers.current[id] !== undefined) {
        clearTimeout(oneshotTimers.current[id]);
        delete oneshotTimers.current[id];
      }
    } else {
      const volume = activeSounds[id]?.volume ?? 0.8;
      startSound(id, volume);
      setActiveSounds(prev => ({ ...prev, [id]: { volume } }));

      // For oneshots: auto-deactivate after 500ms
      // (the engine cleans up the source via onended; we just update UI state)
      const entry = soundMap.get(id);
      if (entry?.type === 'oneshot') {
        if (oneshotTimers.current[id] !== undefined) {
          clearTimeout(oneshotTimers.current[id]);
        }
        oneshotTimers.current[id] = setTimeout(() => {
          setActiveSounds(prev => {
            const next = { ...prev };
            delete next[id];
            return next;
          });
          delete oneshotTimers.current[id];
        }, 500);
      }
    }
  }, [activeSounds]);

  const changeVolume = useCallback((id: string, volume: number): void => {
    setSoundVolume(id, volume);
    setActiveSounds(prev => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { ...prev[id], volume } };
    });
  }, []);

  const changeMasterVolume = useCallback((volume: number): void => {
    setMasterVolume(volume);
    setMasterVol(volume);
  }, []);

  const stopAll = useCallback((): void => {
    stopAllSounds();
    // Cancel all pending oneshot timers
    for (const id of Object.keys(oneshotTimers.current)) {
      clearTimeout(oneshotTimers.current[id]);
    }
    oneshotTimers.current = {};
    setActiveSounds({});
  }, []);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      for (const id of Object.keys(oneshotTimers.current)) {
        clearTimeout(oneshotTimers.current[id]);
      }
    };
  }, []);

  const activeCount = Object.keys(activeSounds).length;

  return {
    activeSounds,
    loadStates,
    masterVolume,
    activeCount,
    loadRoomSounds,
    toggleSound,
    changeVolume,
    changeMasterVolume,
    stopAll,
  };
}

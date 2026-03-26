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

  const oneshotTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Subscribe to engine load state changes
  useEffect(() => {
    return onLoadStateChange((id, state) => {
      setLoadStates(prev => ({ ...prev, [id]: state }));
    });
  }, []);

  const loadRoomSounds = useCallback(async (soundIds: string[]): Promise<void> => {
    await loadSounds(soundIds);
  }, []);

  const toggleSound = useCallback((id: string): void => {
    const state = getLoadState(id);
    if (state !== 'ready') {
      console.warn(`[useAudioEngine] Sound "${id}" not ready (state: ${state})`);
      return;
    }

    if (isSoundActive(id)) {
      stopSound(id);
      setActiveSounds(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      if (oneshotTimers.current[id] !== undefined) {
        clearTimeout(oneshotTimers.current[id]);
        delete oneshotTimers.current[id];
      }
    } else {
      const volume = 0.7;
      // startSound is async (resumes AudioContext + decodes on first play)
      void startSound(id, volume).then(() => {
        setActiveSounds(prev => ({ ...prev, [id]: { volume } }));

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
      }).catch(err => {
        console.error(`[useAudioEngine] Failed to play "${id}":`, err);
      });
    }
  }, []);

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
    for (const id of Object.keys(oneshotTimers.current)) {
      clearTimeout(oneshotTimers.current[id]);
    }
    oneshotTimers.current = {};
    setActiveSounds({});
  }, []);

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

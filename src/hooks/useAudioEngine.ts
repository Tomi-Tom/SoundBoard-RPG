import { useState, useRef, useCallback, useEffect } from 'react';
import { startSound, stopSound, setSoundVolume, setMasterVolume, stopAllSounds, isSoundActive } from '../audio/engine';
import { soundMap } from '../data/sounds';
import type { ActiveSound } from '../types';

export function useAudioEngine() {
  const [activeSounds, setActiveSounds] = useState<Record<string, ActiveSound>>({});
  const [masterVolume, setMasterVol] = useState(0.8);
  const oneshotTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  const toggleSound = useCallback((id: string): void => {
    const def = soundMap.get(id);
    if (!def) return;

    if (isSoundActive(id)) {
      stopSound(id);
      setActiveSounds(prev => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      if (oneshotTimers.current[id]) {
        clearTimeout(oneshotTimers.current[id]);
        delete oneshotTimers.current[id];
      }
    } else {
      const volume = 0.7;
      startSound(id, def.synthesize, volume);
      setActiveSounds(prev => ({ ...prev, [id]: { volume } }));

      if (def.playMode === 'oneshot') {
        if (oneshotTimers.current[id]) clearTimeout(oneshotTimers.current[id]);
        oneshotTimers.current[id] = setTimeout(() => {
          setActiveSounds(prev => {
            const next = { ...prev };
            delete next[id];
            return next;
          });
          delete oneshotTimers.current[id];
        }, 600);
      }
    }
  }, []);

  const changeVolume = useCallback((id: string, volume: number): void => {
    setSoundVolume(id, volume);
    setActiveSounds(prev => {
      if (!prev[id]) return prev;
      return { ...prev, [id]: { volume } };
    });
  }, []);

  const changeMasterVolume = useCallback((volume: number): void => {
    setMasterVolume(volume);
    setMasterVol(volume);
  }, []);

  const stopAll = useCallback((): void => {
    stopAllSounds();
    for (const t of Object.values(oneshotTimers.current)) clearTimeout(t);
    oneshotTimers.current = {};
    setActiveSounds({});
  }, []);

  useEffect(() => {
    return () => {
      for (const t of Object.values(oneshotTimers.current)) clearTimeout(t);
    };
  }, []);

  const activeCount = Object.keys(activeSounds).length;

  return { activeSounds, masterVolume, activeCount, toggleSound, changeVolume, changeMasterVolume, stopAll };
}

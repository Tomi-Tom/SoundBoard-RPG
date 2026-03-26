import { useState, useCallback, useRef, useEffect } from 'react';

interface CombatTimerProps {
  onTimerEnd?: () => void;
}

type TimerState = 'idle' | 'running' | 'paused' | 'finished';

const PRESET_DURATIONS = [
  { label: '30s', seconds: 30 },
  { label: '1m', seconds: 60 },
  { label: '2m', seconds: 120 },
  { label: '3m', seconds: 180 },
  { label: '5m', seconds: 300 },
  { label: '10m', seconds: 600 },
];

export default function CombatTimer({ onTimerEnd }: CombatTimerProps) {
  const [timerState, setTimerState] = useState<TimerState>('idle');
  const [totalSeconds, setTotalSeconds] = useState(60);
  const [remaining, setRemaining] = useState(60);
  const [round, setRound] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const startTimer = useCallback(() => {
    clearTimer();
    setTimerState('running');
    setRemaining(totalSeconds);
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearTimer();
          setTimerState('finished');
          onTimerEnd?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [totalSeconds, clearTimer, onTimerEnd]);

  const pauseTimer = useCallback(() => {
    clearTimer();
    setTimerState('paused');
  }, [clearTimer]);

  const resumeTimer = useCallback(() => {
    setTimerState('running');
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearTimer();
          setTimerState('finished');
          onTimerEnd?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [clearTimer, onTimerEnd]);

  const resetTimer = useCallback(() => {
    clearTimer();
    setTimerState('idle');
    setRemaining(totalSeconds);
  }, [clearTimer, totalSeconds]);

  const nextRound = useCallback(() => {
    setRound((r) => r + 1);
    startTimer();
  }, [startTimer]);

  const resetRounds = useCallback(() => {
    setRound(1);
    resetTimer();
  }, [resetTimer]);

  const selectDuration = useCallback((seconds: number) => {
    setTotalSeconds(seconds);
    setRemaining(seconds);
    setTimerState('idle');
    clearTimer();
  }, [clearTimer]);

  const formatTime = (sec: number): string => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPct = totalSeconds > 0 ? (remaining / totalSeconds) * 100 : 0;
  const isUrgent = timerState === 'running' && remaining <= 10;
  const isFinished = timerState === 'finished';

  if (!isExpanded) {
    return (
      <button
        className="combat-timer-toggle"
        onClick={() => setIsExpanded(true)}
        title="Combat Timer"
        aria-label="Open combat timer"
      >
        {'\u{23F1}'} Timer {timerState === 'running' && `(${formatTime(remaining)})`}
      </button>
    );
  }

  return (
    <div className={`combat-timer ${isUrgent ? 'urgent' : ''} ${isFinished ? 'finished' : ''}`}>
      <div className="combat-timer-header">
        <h3 className="combat-timer-title">{'\u{2694}'} Combat Timer</h3>
        <span className="combat-timer-round">Round {round}</span>
        <button
          className="combat-timer-close"
          onClick={() => setIsExpanded(false)}
          title="Minimize timer"
          aria-label="Minimize timer"
        >
          {'\u{2715}'}
        </button>
      </div>

      <div className="combat-timer-display">
        <div className="combat-timer-hourglass" aria-hidden="true">
          <svg viewBox="0 0 60 80" className="hourglass-svg" width="40" height="54">
            {/* Top frame */}
            <rect x="8" y="0" width="44" height="4" rx="2" fill="url(#brassGrad)" />
            {/* Bottom frame */}
            <rect x="8" y="76" width="44" height="4" rx="2" fill="url(#brassGrad)" />
            {/* Glass outline */}
            <path d="M12,4 L12,28 Q12,40 30,40 Q48,40 48,28 L48,4" fill="none" stroke="#8a7530" strokeWidth="1.5" />
            <path d="M12,76 L12,52 Q12,40 30,40 Q48,40 48,52 L48,76" fill="none" stroke="#8a7530" strokeWidth="1.5" />
            {/* Sand in top (diminishing) */}
            <clipPath id="topClip">
              <path d="M14,6 L14,27 Q14,38 30,38 Q46,38 46,27 L46,6 Z" />
            </clipPath>
            <rect
              x="14" y="6"
              width="32"
              height={32 * (progressPct / 100)}
              fill="url(#sandGrad)"
              clipPath="url(#topClip)"
              style={{ transition: 'height 1s linear' }}
            />
            {/* Sand in bottom (filling) */}
            <clipPath id="bottomClip">
              <path d="M14,74 L14,53 Q14,42 30,42 Q46,42 46,53 L46,74 Z" />
            </clipPath>
            <rect
              x="14"
              y={74 - 32 * ((100 - progressPct) / 100)}
              width="32"
              height={32 * ((100 - progressPct) / 100)}
              fill="url(#sandGrad)"
              clipPath="url(#bottomClip)"
              style={{ transition: 'y 1s linear, height 1s linear' }}
            />
            {/* Falling stream */}
            {timerState === 'running' && (
              <line x1="30" y1="38" x2="30" y2="42" stroke="#d4a843" strokeWidth="1" opacity="0.6" />
            )}
            <defs>
              <linearGradient id="brassGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7a6420" />
                <stop offset="50%" stopColor="#d4a843" />
                <stop offset="100%" stopColor="#7a6420" />
              </linearGradient>
              <linearGradient id="sandGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4a843" />
                <stop offset="100%" stopColor="#a07c2e" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="combat-timer-progress" style={{ '--progress': `${progressPct}%` } as React.CSSProperties}>
          <span className={`combat-timer-time ${isUrgent ? 'urgent-text' : ''}`}>
            {formatTime(remaining)}
          </span>
        </div>
      </div>

      {timerState === 'idle' && (
        <div className="combat-timer-presets">
          {PRESET_DURATIONS.map((d) => (
            <button
              key={d.seconds}
              className={`combat-timer-preset-btn ${totalSeconds === d.seconds ? 'active' : ''}`}
              onClick={() => selectDuration(d.seconds)}
            >
              {d.label}
            </button>
          ))}
        </div>
      )}

      <div className="combat-timer-controls">
        {timerState === 'idle' && (
          <button className="combat-timer-btn start" onClick={startTimer}>
            Start
          </button>
        )}
        {timerState === 'running' && (
          <button className="combat-timer-btn pause" onClick={pauseTimer}>
            Pause
          </button>
        )}
        {timerState === 'paused' && (
          <>
            <button className="combat-timer-btn start" onClick={resumeTimer}>
              Resume
            </button>
            <button className="combat-timer-btn reset" onClick={resetTimer}>
              Reset
            </button>
          </>
        )}
        {timerState === 'finished' && (
          <>
            <button className="combat-timer-btn start" onClick={nextRound}>
              Next Round
            </button>
            <button className="combat-timer-btn reset" onClick={resetRounds}>
              End Combat
            </button>
          </>
        )}
      </div>
    </div>
  );
}

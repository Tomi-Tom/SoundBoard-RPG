import CombatTimer from './CombatTimer';

interface MasterControlsProps {
  masterVolume: number;
  activeCount: number;
  onMasterVolumeChange: (volume: number) => void;
  onStopAll: () => void;
  onTimerEnd: () => void;
}

export default function MasterControls({
  masterVolume,
  activeCount,
  onMasterVolumeChange,
  onStopAll,
  onTimerEnd,
}: MasterControlsProps) {
  return (
    <div className="master-controls">
      <label>
        Volume
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={masterVolume}
          aria-label="Master volume"
          onChange={e => onMasterVolumeChange(Number(e.target.value))}
        />
        <span>{Math.round(masterVolume * 100)}%</span>
      </label>

      <span
        className={activeCount > 0 ? 'has-active' : undefined}
        aria-live="polite"
        aria-label={`${activeCount} active sound${activeCount !== 1 ? 's' : ''}`}
      >
        {activeCount} active
      </span>

      <button
        onClick={onStopAll}
        disabled={activeCount === 0}
        aria-label="Stop all sounds"
      >
        Stop All
      </button>

      <CombatTimer onTimerEnd={onTimerEnd} />
    </div>
  );
}

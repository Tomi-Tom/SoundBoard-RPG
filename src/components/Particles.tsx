import { useMemo } from 'react';

interface ParticlesProps {
  type: 'embers' | 'leaves' | 'drips' | 'dust' | 'mist';
  count?: number;
}

// Pre-compute deterministic positions to avoid Math.random in render
function seededValue(index: number, offset: number): number {
  const x = Math.sin(index * 9301 + offset * 4973) * 49297;
  return x - Math.floor(x);
}

export function Particles({ type, count = 8 }: ParticlesProps) {
  const particles = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      left: 10 + seededValue(i, 0) * 70,
      delay: seededValue(i, 1) * 5,
      duration: 3 + seededValue(i, 2) * 4,
    })),
  [count]);

  return (
    <div className={`particles particles-${type}`} aria-hidden="true">
      {particles.map((p, i) => (
        <div
          key={i}
          className={`particle particle-${type}`}
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

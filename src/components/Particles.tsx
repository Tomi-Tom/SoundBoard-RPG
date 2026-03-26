interface ParticlesProps {
  type: 'embers' | 'leaves' | 'drips' | 'dust' | 'mist';
  count?: number;
}

export function Particles({ type, count = 8 }: ParticlesProps) {
  const particles = Array.from({ length: count }, (_, i) => {
    const left = 10 + Math.random() * 70; // 10–80%
    const delay = Math.random() * 5;      // 0–5s
    const duration = 3 + Math.random() * 4; // 3–7s

    return (
      <div
        key={i}
        className={`particle particle-${type}`}
        style={{
          left: `${left}%`,
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
        aria-hidden="true"
      />
    );
  });

  return (
    <div className={`particles particles-${type}`} aria-hidden="true">
      {particles}
    </div>
  );
}

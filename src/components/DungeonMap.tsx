import { useMemo } from 'react';
import { rooms } from '../data/rooms';
import Room from './Room';
import { isoToPixel } from '../utils/iso';
import Torch from './Torch';

interface DungeonMapProps {
  activeSoundsByRoom: Record<string, number>; // roomId -> count
  onRoomClick: (roomId: string) => void;
  zoomingTo: string | null;
}

// Corridor connections as [roomIdA, roomIdB]
const CORRIDORS: [string, string][] = [
  ['tavern', 'dungeon'],
  ['tavern', 'forest'],
  ['tavern', 'port'],
  ['dungeon', 'arena'],
  ['dungeon', 'crypt'],
  ['forest', 'temple'],
  ['crypt', 'temple'],
  ['port', 'forge'],
  ['arena', 'forge'],
];

// Dust particles: 12 divs with randomised delays
const DUST_COUNT = 12;
const dustParticles = Array.from({ length: DUST_COUNT }, (_, i) => ({
  id: i,
  style: {
    left: `${(i * 8.3) % 100}%`,
    top: `${(i * 7.7 + 10) % 90}%`,
    animationDelay: `${(i * 0.47) % 4}s`,
    animationDuration: `${3 + (i * 0.31) % 3}s`,
    width: `${2 + (i % 3)}px`,
    height: `${2 + (i % 3)}px`,
    opacity: 0.3 + (i % 4) * 0.1,
  },
}));

const MARGIN = 120;
const TILE_WIDTH = 160;
const TILE_HEIGHT = 80;

export default function DungeonMap({
  activeSoundsByRoom,
  onRoomClick,
  zoomingTo,
}: DungeonMapProps) {
  // Pre-compute pixel positions for all rooms
  const roomPixels = useMemo(() => {
    const map: Record<string, { px: number; py: number }> = {};
    for (const room of rooms) {
      map[room.id] = isoToPixel(room.position.x, room.position.y, TILE_WIDTH, TILE_HEIGHT);
    }
    return map;
  }, []);

  // Compute viewBox from all pixel positions
  const viewBox = useMemo(() => {
    const allPx = Object.values(roomPixels);
    const minX = Math.min(...allPx.map((p) => p.px)) - MARGIN;
    const minY = Math.min(...allPx.map((p) => p.py)) - MARGIN;
    const maxX = Math.max(...allPx.map((p) => p.px)) + MARGIN;
    const maxY = Math.max(...allPx.map((p) => p.py)) + MARGIN;
    return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
  }, [roomPixels]);

  // Build corridor data: start, end, midpoint
  const corridors = useMemo(() => {
    return CORRIDORS.flatMap(([aId, bId]) => {
      const a = roomPixels[aId];
      const b = roomPixels[bId];
      if (!a || !b) return [];
      return [{
        key: `${aId}-${bId}`,
        x1: a.px,
        y1: a.py,
        x2: b.px,
        y2: b.py,
        mx: (a.px + b.px) / 2,
        my: (a.py + b.py) / 2,
      }];
    });
  }, [roomPixels]);

  // Zoom transform
  const svgStyle = useMemo(() => {
    if (!zoomingTo) return {};
    const pos = roomPixels[zoomingTo];
    if (!pos) return {};
    return {
      transform: `translate(${-pos.px}px, ${-pos.py}px) scale(2.5)`,
      transformOrigin: '50% 50%',
      transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
    };
  }, [zoomingTo, roomPixels]);

  return (
    <div className="dungeon-map-container" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Dust particles overlay */}
      {dustParticles.map((p) => (
        <div
          key={p.id}
          className="dust-particle"
          style={{
            position: 'absolute',
            borderRadius: '50%',
            background: 'rgba(212, 168, 67, 0.6)',
            pointerEvents: 'none',
            ...p.style,
          }}
        />
      ))}

      <svg
        className="dungeon-map-svg"
        viewBox={viewBox}
        style={{
          width: '100%',
          height: '100%',
          ...svgStyle,
        }}
        aria-label="Isometric dungeon map"
      >
        <defs>
          {/* Torch glow radial gradient referenced by Torch components */}
          <radialGradient id="torchGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.6" />
            <stop offset="40%" stopColor="#f97316" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Corridors (dashed lines between connected rooms) */}
        <g className="dungeon-corridors">
          {corridors.map((c) => (
            <line
              key={c.key}
              x1={c.x1}
              y1={c.y1}
              x2={c.x2}
              y2={c.y2}
              stroke="#4a3728"
              strokeWidth={2}
              strokeDasharray="6 4"
              opacity={0.6}
            />
          ))}
        </g>

        {/* Torches at corridor midpoints */}
        <g className="dungeon-torches">
          {corridors.map((c) => (
            <Torch key={`torch-${c.key}`} x={c.mx} y={c.my} scale={0.85} />
          ))}
        </g>

        {/* Room tiles */}
        <g className="dungeon-rooms">
          {rooms.map((room) => (
            <Room
              key={room.id}
              room={room}
              isActive={(activeSoundsByRoom[room.id] ?? 0) > 0}
              onClick={onRoomClick}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

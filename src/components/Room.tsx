import type { RoomDefinition } from '../types';

interface RoomProps {
  room: RoomDefinition;
  isActive: boolean;
  onClick: (roomId: string) => void;
}

export function isoToPixel(
  x: number,
  y: number,
  tileWidth = 160,
  tileHeight = 80,
): { px: number; py: number } {
  return {
    px: (x - y) * (tileWidth / 2),
    py: (x + y) * (tileHeight / 2),
  };
}

export default function Room({ room, isActive, onClick }: RoomProps) {
  const { px, py } = isoToPixel(room.position.x, room.position.y);

  // Tile dimensions
  const tw = 140; // top-face width
  const th = 70;  // top-face height
  const depth = 12;

  // Isometric diamond points (top face)
  // Center of tile is (px, py)
  const topFacePoints = [
    `${px},${py - th / 2}`,           // top
    `${px + tw / 2},${py}`,           // right
    `${px},${py + th / 2}`,           // bottom
    `${px - tw / 2},${py}`,           // left
  ].join(' ');

  // Left side face (bottom-left of top face going down)
  const leftFacePoints = [
    `${px - tw / 2},${py}`,
    `${px},${py + th / 2}`,
    `${px},${py + th / 2 + depth}`,
    `${px - tw / 2},${py + depth}`,
  ].join(' ');

  // Right side face (bottom-right of top face going down)
  const rightFacePoints = [
    `${px},${py + th / 2}`,
    `${px + tw / 2},${py}`,
    `${px + tw / 2},${py + depth}`,
    `${px},${py + th / 2 + depth}`,
  ].join(' ');

  const handleClick = () => onClick(room.id);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(room.id);
    }
  };

  // Darken the room color slightly for inactive top face
  const topFaceFill = isActive ? `${room.color}44` : '#1a1614';
  const leftFaceFill = '#0d0b0a';
  const rightFaceFill = '#161210';

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${room.name} room`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      style={{ cursor: 'pointer' }}
    >
      {/* Active glow behind tile */}
      {isActive && (
        <polygon
          points={topFacePoints}
          fill={room.color}
          opacity={0.25}
          className="room-glow-pulse"
          style={{ filter: `blur(8px)` }}
        />
      )}

      {/* Left side face */}
      <polygon
        points={leftFacePoints}
        fill={leftFaceFill}
        stroke={room.color}
        strokeWidth={0.5}
        opacity={0.8}
      />

      {/* Right side face */}
      <polygon
        points={rightFacePoints}
        fill={rightFaceFill}
        stroke={room.color}
        strokeWidth={0.5}
        opacity={0.8}
      />

      {/* Top face */}
      <polygon
        points={topFacePoints}
        fill={topFaceFill}
        stroke={room.color}
        strokeWidth={isActive ? 1.5 : 1}
        opacity={isActive ? 0.95 : 0.75}
      />

      {/* Room icon */}
      <text
        x={px}
        y={py - 4}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={22}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {room.icon}
      </text>

      {/* Room name */}
      <text
        x={px}
        y={py + th / 2 + depth + 14}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={11}
        fill={room.color}
        fontFamily="Cinzel, serif"
        fontWeight={isActive ? 700 : 400}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
      >
        {room.name}
      </text>
    </g>
  );
}

import { rooms } from '../data/rooms';

interface RoomTabsProps {
  activeRoomId: string;
  activeSoundsByRoom: Record<string, number>;
  onSelectRoom: (roomId: string) => void;
}

export default function RoomTabs({ activeRoomId, activeSoundsByRoom, onSelectRoom }: RoomTabsProps) {
  return (
    <nav className="room-tabs" role="tablist" aria-label="Dungeon rooms">
      {rooms.map((room) => {
        const isSelected = room.id === activeRoomId;
        const activeCount = activeSoundsByRoom[room.id] ?? 0;

        return (
          <button
            key={room.id}
            role="tab"
            aria-selected={isSelected}
            aria-label={`${room.name}${activeCount > 0 ? ` (${activeCount} active)` : ''}`}
            className={`room-tab ${isSelected ? 'room-tab-active' : ''} ${activeCount > 0 ? 'room-tab-playing' : ''}`}
            style={{ '--tab-color': room.color } as React.CSSProperties}
            onClick={() => onSelectRoom(room.id)}
          >
            <span className="room-tab-icon">{room.icon}</span>
            <span className="room-tab-name">{room.name}</span>
            {activeCount > 0 && (
              <span className="room-tab-badge">{activeCount}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

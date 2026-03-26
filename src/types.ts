export interface IsoPosition {
  x: number;
  y: number;
}

export type AnimationType = 'flame' | 'pulse' | 'sway' | 'bubble' | 'ripple' | 'none';

export interface RoomObject {
  id: string;
  name: string;
  soundId: string;
  position: IsoPosition;
  animationType: AnimationType;
}

export interface RoomDefinition {
  id: string;
  name: string;
  icon: string;
  color: string;
  position: IsoPosition;
  objects: RoomObject[];
}

export type PlayMode = 'loop' | 'oneshot';

export interface SoundHandle {
  stop: () => void;
}

export interface SoundDefinition {
  id: string;
  name: string;
  playMode: PlayMode;
  synthesize: (ctx: AudioContext, destination: AudioNode) => SoundHandle;
}

export interface ActiveSound {
  volume: number;
}

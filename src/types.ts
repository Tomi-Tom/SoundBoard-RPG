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

export interface SoundCatalogEntry {
  id: string;
  filePath: string;
  type: 'loop' | 'oneshot';
  roomId?: string;
  reverb: boolean;
  placeholder?: boolean;
}

export type SoundLoadState = 'idle' | 'loading' | 'ready' | 'error';

export type ViewState = 'map' | 'room' | 'transitioning';

export interface ActiveSound {
  volume: number;
}

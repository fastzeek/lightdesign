import { create } from 'zustand';

export interface Point { x: number; y: number; }

export interface Wall {
  id: string;
  start: Point;
  end: Point;
  thickness?: number;
}

export interface Room {
  id: string;
  walls: string[];
  ceilingHeight: number;
}

export interface FloorObj {
  id: string;
  name: string;
  position: Point;
  width: number;
  depth: number;
  height: number;
  isReflective: boolean;
}

export interface WallObj {
  id: string;
  wallId: string;
  name: string;
  positionOnWall: Point;
  width: number;
  height: number;
  isReflective: boolean;
}

export interface Light {
  id: string;
  position: Point;
  lumen: number;
  beamAngle: number;
  tiltAngle: number;
}

export interface SessionState {
  rooms: Room[];
  walls: Wall[];
  objects: FloorObj[];
  wallObjects: WallObj[];
  lights: Light[];
  settings: {
    defaultCeilingHeight: number;
  };
}

interface AppState extends SessionState {
  addWall: (wall: Wall) => void;
  updateWall: (id: string, updates: Partial<Wall>) => void;
  removeWall: (id: string) => void;
  addObject: (obj: FloorObj) => void;
  updateObject: (id: string, updates: Partial<FloorObj>) => void;
  addWallObject: (obj: WallObj) => void;
  addLight: (light: Light) => void;
  updateLight: (id: string, updates: Partial<Light>) => void;
  loadState: (state: SessionState) => void;
}

export const useStore = create<AppState>()((set) => ({
  rooms: [], walls: [], objects: [], wallObjects: [], lights: [],
  settings: { defaultCeilingHeight: 108 },
  addWall: (wall) => set((state) => ({ walls: [...state.walls, wall] })),
  updateWall: (id, updates) => set((state) => ({
    walls: state.walls.map((w) => (w.id === id ? { ...w, ...updates } : w)),
  })),
  removeWall: (id) => set((state) => ({ walls: state.walls.filter((w) => w.id !== id) })),
  addObject: (obj) => set((state) => ({ objects: [...state.objects, obj] })),
  updateObject: (id, updates) => set((state) => ({
    objects: state.objects.map((o) => (o.id === id ? { ...o, ...updates } : o)),
  })),
  addWallObject: (obj) => set((state) => ({ wallObjects: [...state.wallObjects, obj] })),
  addLight: (light) => set((state) => ({ lights: [...state.lights, light] })),
  updateLight: (id, updates) => set((state) => ({
    lights: state.lights.map((l) => (l.id === id ? { ...l, ...updates } : l)),
  })),
  loadState: (newState) => set(newState),
}));

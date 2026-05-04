import { Light, WallObj, Point } from '../store';

export interface Viewpoint {
  position: Point;
  height: number;
}

export const detectGlare = (viewpoint: Viewpoint, lights: Light[], wallObjects: WallObj[], ceilingHeight: number): boolean => {
  for (const light of lights) {
    const dx = viewpoint.position.x - light.position.x;
    const dy = viewpoint.position.y - light.position.y;
    const distFloor = Math.sqrt(dx * dx + dy * dy);
    if (distFloor < 24 && light.lumen > 1000) return true;
  }
  return false;
};

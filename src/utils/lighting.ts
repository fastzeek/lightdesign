import { Light } from '../store';

export const calculateLuxAtPoint = (targetX: number, targetY: number, light: Light, ceilingHeight: number): number => {
  const dx = targetX - light.position.x;
  const dy = targetY - light.position.y;
  const dFloor = Math.sqrt(dx * dx + dy * dy);
  const distance = Math.sqrt(dFloor * dFloor + ceilingHeight * ceilingHeight);
  const cosTheta = ceilingHeight / distance;
  const angleRad = Math.acos(cosTheta);
  const angleDeg = angleRad * (180 / Math.PI);
  const halfBeamAngle = light.beamAngle / 2;

  if (angleDeg <= halfBeamAngle) {
    const beamSolidAngle = 2 * Math.PI * (1 - Math.cos(halfBeamAngle * (Math.PI / 180)));
    const peakCandela = light.lumen / beamSolidAngle;
    const lux = (peakCandela * cosTheta / (distance * distance)) * 1550;
    const falloff = 1 - Math.pow(angleDeg / halfBeamAngle, 2);
    return Math.max(0, lux * falloff);
  }
  return 0;
};

export const calculateBeamRadius = (ceilingHeight: number, beamAngle: number): number => {
  const halfBeamRad = (beamAngle / 2) * (Math.PI / 180);
  return ceilingHeight * Math.tan(halfBeamRad);
};

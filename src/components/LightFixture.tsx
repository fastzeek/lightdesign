import React, { useState } from 'react';
import { Group, Circle } from 'react-konva';
import { useStore } from '../store';
import { inchesToPixels, pixelsToInches } from '../utils/units';
import { calculateBeamRadius } from '../utils/lighting';
import Konva from 'konva';

interface LightFixtureProps { id: string; }

const LightFixture: React.FC<LightFixtureProps> = ({ id }) => {
  const light = useStore(state => state.lights.find(l => l.id === id));
  const settings = useStore(state => state.settings);
  const updateLight = useStore(state => state.updateLight);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  if (!light) return null;

  const xPx = inchesToPixels(light.position.x);
  const yPx = inchesToPixels(light.position.y);
  const beamRadiusPx = inchesToPixels(calculateBeamRadius(settings.defaultCeilingHeight, light.beamAngle));

  const handleDragStart = () => setIsDragging(true);
  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(false);
    updateLight(id, { position: { x: pixelsToInches(e.target.x()), y: pixelsToInches(e.target.y()) } });
  };

  return (
    <Group x={xPx} y={yPx} draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <Circle x={0} y={0} radius={beamRadiusPx} fill={isHovered ? "rgba(255, 255, 100, 0.4)" : "rgba(255, 255, 150, 0.2)"} stroke={isHovered ? "rgba(255, 200, 0, 0.8)" : "transparent"} strokeWidth={2} listening={false} />
      <Circle x={0} y={0} radius={inchesToPixels(3)} fill="#ffffff" stroke={isHovered || isDragging ? "#ff9900" : "#333333"} strokeWidth={2} />
      <Circle x={0} y={0} radius={inchesToPixels(2)} fill="#ffffcc" />
    </Group>
  );
};
export default LightFixture;

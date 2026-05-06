import React, { useState } from 'react';
import { Group, Circle, Arc } from 'react-konva';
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
    <Group
      x={xPx}
      y={yPx}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Beam Spread */}
      <Circle
        x={0}
        y={0}
        radius={beamRadiusPx}
        fill={isHovered ? "rgba(253, 224, 71, 0.4)" : "rgba(253, 224, 71, 0.15)"}
        stroke={isHovered ? "rgba(251, 191, 36, 0.8)" : "transparent"}
        strokeWidth={1}
        listening={false}
      />

      {/* Outer Trim */}
      <Circle
        x={0}
        y={0}
        radius={inchesToPixels(3)}
        fill="#ffffff"
        stroke={isHovered || isDragging ? "#3b82f6" : "#cbd5e1"}
        strokeWidth={isHovered || isDragging ? 3 : 2}
        shadowColor="black"
        shadowBlur={4}
        shadowOpacity={0.15}
        shadowOffset={{x: 0, y: 2}}
      />
      {/* Inner Baffle */}
      <Circle
        x={0}
        y={0}
        radius={inchesToPixels(2.2)}
        fill="#f8fafc"
      />
      {/* Bulb Core */}
      <Circle
        x={0}
        y={0}
        radius={inchesToPixels(1)}
        fill="#fef08a"
        shadowColor="#fef08a"
        shadowBlur={10}
        shadowOpacity={0.8}
      />
    </Group>
  );
};
export default LightFixture;

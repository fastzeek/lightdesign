import React, { useState } from 'react';
import { Group, Circle, Arc, Text } from 'react-konva';
import { useStore } from '../store';
import { inchesToPixels, pixelsToInches } from '../utils/units';
import { detectGlare } from '../utils/glare';
import Konva from 'konva';

interface ViewpointProps {
  position: { x: number; y: number };
  onMove: (pos: { x: number; y: number }) => void;
}

const Viewpoint: React.FC<ViewpointProps> = ({ position, onMove }) => {
  const [isDragging, setIsDragging] = useState(false);
  const lights = useStore(state => state.lights);
  const wallObjects = useStore(state => state.wallObjects);
  const settings = useStore(state => state.settings);

  const xPx = inchesToPixels(position.x);
  const yPx = inchesToPixels(position.y);

  const hasGlare = detectGlare({ position, height: 60 }, lights, wallObjects, settings.defaultCeilingHeight);

  const handleDragStart = () => setIsDragging(true);
  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(false);
    onMove({ x: pixelsToInches(e.target.x()), y: pixelsToInches(e.target.y()) });
  };

  return (
    <Group x={xPx} y={yPx} draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Arc
        x={0}
        y={0}
        innerRadius={0}
        outerRadius={inchesToPixels(36)}
        angle={70}
        rotation={-35}
        fill={hasGlare ? "rgba(239, 68, 68, 0.3)" : "rgba(59, 130, 246, 0.2)"}
      />
      <Circle
        x={0}
        y={0}
        radius={12}
        fill={hasGlare ? "#ef4444" : "#3b82f6"}
        stroke="white"
        strokeWidth={3}
        shadowColor="black"
        shadowBlur={4}
        shadowOpacity={0.2}
      />
      <Circle
        x={0}
        y={0}
        radius={4}
        fill="white"
      />
      {hasGlare && (
        <Text
          x={18}
          y={-18}
          text="⚠️ Glare Warning"
          fill="#dc2626"
          fontSize={12}
          fontFamily="Inter, sans-serif"
          fontStyle="bold"
          padding={4}
        />
      )}
    </Group>
  );
};
export default Viewpoint;

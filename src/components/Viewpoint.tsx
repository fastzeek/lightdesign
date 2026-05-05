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

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(false);
    onMove({ x: pixelsToInches(e.target.x()), y: pixelsToInches(e.target.y()) });
  };

  return (
    <Group x={xPx} y={yPx} draggable onDragStart={() => setIsDragging(true)} onDragEnd={handleDragEnd}>
      <Arc x={0} y={0} innerRadius={0} outerRadius={inchesToPixels(48)} angle={90} rotation={-45} fill="rgba(0, 150, 255, 0.2)" />
      <Circle x={0} y={0} radius={15} fill={hasGlare ? "red" : "blue"} stroke="white" strokeWidth={2} />
      {hasGlare && <Text x={15} y={-15} text="⚠️ Glare!" fill="red" fontSize={14} fontStyle="bold" />}
    </Group>
  );
};
export default Viewpoint;

import React, { useState } from 'react';
import { Rect, Group, Text } from 'react-konva';
import { useStore } from '../store';
import { inchesToPixels, pixelsToInches } from '../utils/units';
import Konva from 'konva';

interface FloorObjectProps { id: string; }

const FloorObject: React.FC<FloorObjectProps> = ({ id }) => {
  const obj = useStore((state) => state.objects.find(o => o.id === id));
  const updateObject = useStore((state) => state.updateObject);
  const [isDragging, setIsDragging] = useState(false);

  if (!obj) return null;

  const widthPx = inchesToPixels(obj.width);
  const depthPx = inchesToPixels(obj.depth);
  const xPx = inchesToPixels(obj.position.x);
  const yPx = inchesToPixels(obj.position.y);

  const handleDragStart = () => setIsDragging(true);
  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    setIsDragging(false);
    updateObject(id, { position: { x: pixelsToInches(e.target.x()), y: pixelsToInches(e.target.y()) } });
  };

  return (
    <Group x={xPx} y={yPx} draggable onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <Rect width={widthPx} height={depthPx} fill={obj.isReflective ? '#aaddff' : '#cccccc'} stroke="black" strokeWidth={1} shadowColor="black" shadowBlur={isDragging ? 10 : 0} shadowOffset={{ x: isDragging ? 5 : 0, y: isDragging ? 5 : 0 }} shadowOpacity={0.6} />
      <Text text={obj.name} fontSize={12} fill="black" align="center" verticalAlign="middle" width={widthPx} height={depthPx} />
    </Group>
  );
};
export default FloorObject;

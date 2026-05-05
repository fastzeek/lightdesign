import React, { useState } from 'react';
import { Layer, Line, Circle } from 'react-konva';
import { useStore, Wall } from '../store';
import { inchesToPixels, pixelsToInches } from '../utils/units';
import Konva from 'konva';

interface FloorPlanProps {
  isDrawingWall: boolean;
  onWallComplete: () => void;
}

const FloorPlan: React.FC<FloorPlanProps> = ({ isDrawingWall, onWallComplete }) => {
  const walls = useStore((state) => state.walls);
  const addWall = useStore((state) => state.addWall);

  const [activePoints, setActivePoints] = useState<number[]>([]);
  const [currentPointerPos, setCurrentPointerPos] = useState<{ x: number; y: number } | null>(null);

  const getSnappedCoordinate = (val: number) => {
    const SNAP = 10;
    return Math.round(val / SNAP) * SNAP;
  };

  const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!isDrawingWall) return;
    const stage = e.target.getStage();
    if (!stage) return;
    const pointerPos = stage.getRelativePointerPosition();
    if (!pointerPos) return;

    let { x, y } = pointerPos;

    if (activePoints.length === 2) {
      const prevX = activePoints[0];
      const prevY = activePoints[1];
      const dx = Math.abs(x - prevX);
      const dy = Math.abs(y - prevY);
      if (dx > dy) y = prevY; else x = prevX;
    }

    x = getSnappedCoordinate(x);
    y = getSnappedCoordinate(y);

    if (activePoints.length === 0) {
      setActivePoints([x, y]);
    } else {
      const newWall: Wall = {
        id: `wall_${Date.now()}`,
        start: { x: pixelsToInches(activePoints[0]), y: pixelsToInches(activePoints[1]) },
        end: { x: pixelsToInches(x), y: pixelsToInches(y) },
        thickness: 6,
      };
      addWall(newWall);
      setActivePoints([x, y]);
    }
  };

  const handleMouseMove = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (!isDrawingWall || activePoints.length === 0) return;
    const stage = e.target.getStage();
    if (!stage) return;
    const pointerPos = stage.getRelativePointerPosition();
    if (!pointerPos) return;

    let { x, y } = pointerPos;
    const prevX = activePoints[0];
    const prevY = activePoints[1];
    const dx = Math.abs(x - prevX);
    const dy = Math.abs(y - prevY);
    if (dx > dy) y = prevY; else x = prevX;
    setCurrentPointerPos({ x, y });
  };

  const handleContextMenu = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (isDrawingWall) {
      e.evt.preventDefault();
      setActivePoints([]);
      setCurrentPointerPos(null);
      onWallComplete();
    }
  };

  return (
    <Layer onMouseDown={handleStageClick} onMouseMove={handleMouseMove} onContextMenu={handleContextMenu}>
      {walls.map((wall) => {
        const startX = inchesToPixels(wall.start.x);
        const startY = inchesToPixels(wall.start.y);
        const endX = inchesToPixels(wall.end.x);
        const endY = inchesToPixels(wall.end.y);
        const strokeWidth = inchesToPixels(wall.thickness || 6);

        return (
          <Line
            key={wall.id}
            id={wall.id}
            points={[startX, startY, endX, endY]}
            stroke="#1f2937"
            strokeWidth={strokeWidth}
            lineCap="square"
            lineJoin="miter"
            hitStrokeWidth={Math.max(strokeWidth, 20)}
            shadowColor="rgba(0,0,0,0.2)"
            shadowBlur={5}
            shadowOffset={{x: 2, y: 2}}
          />
        );
      })}
      {isDrawingWall && activePoints.length === 2 && currentPointerPos && (
        <Line points={[activePoints[0], activePoints[1], currentPointerPos.x, currentPointerPos.y]} stroke="#6366f1" strokeWidth={inchesToPixels(6)} dash={[10, 5]} />
      )}
      {isDrawingWall && activePoints.length === 2 && (
        <Circle x={activePoints[0]} y={activePoints[1]} radius={6} fill="#ef4444" stroke="white" strokeWidth={2} />
      )}
    </Layer>
  );
};
export default FloorPlan;

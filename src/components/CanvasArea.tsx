import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Rect } from 'react-konva';
import Konva from 'konva';
import FloorPlan from './FloorPlan';
import FloorObject from './FloorObject';
import ElevationView from './ElevationView';
import LightFixture from './LightFixture';
import Heatmap from './Heatmap';
import Viewpoint from './Viewpoint';
import { useStore } from '../store';
import { pixelsToInches, inchesToPixels } from '../utils/units';

interface CanvasAreaProps {
  currentTool: 'select' | 'wall' | 'light' | 'object' | 'viewpoint';
  onToolComplete: () => void;
  showHeatmap: boolean;
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ currentTool, onToolComplete, showHeatmap }) => {
  const stageRef = useRef<Konva.Stage>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ width: window.innerWidth - 320, height: window.innerHeight - 60 });
  const [selectedWallId, setSelectedWallId] = useState<string | null>(null);
  const [viewpointPos, setViewpointPos] = useState<{x: number, y: number} | null>(null);

  const objects = useStore(state => state.objects);
  const lights = useStore(state => state.lights);
  const addObject = useStore(state => state.addObject);
  const addLight = useStore(state => state.addLight);

  useEffect(() => {
    const handleResize = () => setStageSize({ width: window.innerWidth - 320, height: window.innerHeight - 60 });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    if (!stageRef.current) return;
    const scaleBy = 1.05;
    const stage = stageRef.current;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    if (!pointer) return;
    const mousePointTo = { x: (pointer.x - stage.x()) / oldScale, y: (pointer.y - stage.y()) / oldScale };
    const newScale = e.evt.deltaY < 0 ? oldScale * scaleBy : oldScale / scaleBy;
    setScale(newScale);
    setPosition({ x: pointer.x - mousePointTo.x * newScale, y: pointer.y - mousePointTo.y * newScale });
  };

  const handleStageClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    const stage = e.target.getStage();
    if (!stage) return;
    const pointerPos = stage.getRelativePointerPosition();
    if (!pointerPos) return;

    if (currentTool === 'object') {
      addObject({ id: `obj_${Date.now()}`, name: 'Furniture', position: { x: pixelsToInches(pointerPos.x), y: pixelsToInches(pointerPos.y) }, width: 36, depth: 36, height: 36, isReflective: false });
      onToolComplete();
    } else if (currentTool === 'light') {
      addLight({ id: `light_${Date.now()}`, position: { x: pixelsToInches(pointerPos.x), y: pixelsToInches(pointerPos.y) }, lumen: 1200, beamAngle: 60, tiltAngle: 0 });
      onToolComplete();
    } else if (currentTool === 'viewpoint') {
      setViewpointPos({ x: pixelsToInches(pointerPos.x), y: pixelsToInches(pointerPos.y) });
      onToolComplete();
    }
  };

  const handleDblClick = (e: Konva.KonvaEventObject<MouseEvent>) => {
    if (e.target instanceof Konva.Line) {
      const wallId = e.target.id();
      if (wallId) setSelectedWallId(wallId);
    }
  };

  // Draw grid background
  const gridSize = inchesToPixels(12); // 1 foot grid
  const gridWidth = stageSize.width * 2;
  const gridHeight = stageSize.height * 2;
  const gridLines = [];

  for (let i = 0; i < gridWidth / gridSize; i++) {
    gridLines.push(<Rect key={`v${i}`} x={i * gridSize} y={0} width={1} height={gridHeight} fill="rgba(0,0,0,0.05)" listening={false} />);
  }
  for (let i = 0; i < gridHeight / gridSize; i++) {
    gridLines.push(<Rect key={`h${i}`} x={0} y={i * gridSize} width={gridWidth} height={1} fill="rgba(0,0,0,0.05)" listening={false} />);
  }

  const StageComponent: any = Stage;

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--bg-color)', overflow: 'hidden' }}>
      <StageComponent width={stageSize.width} height={stageSize.height} scaleX={scale} scaleY={scale} x={position.x} y={position.y} onWheel={handleWheel} onClick={handleStageClick} onDoubleClick={handleDblClick} draggable={currentTool === 'select'} ref={stageRef as any} style={{ cursor: currentTool === 'wall' ? 'crosshair' : (currentTool !== 'select' ? 'copy' : 'default') }}>
        <Layer>
          {gridLines}
        </Layer>

        <Heatmap visible={showHeatmap} />
        <FloorPlan isDrawingWall={currentTool === 'wall'} onWallComplete={onToolComplete} />

        <Layer>
          {objects.map(obj => <FloorObject key={obj.id} id={obj.id} />)}
          {lights.map(light => <LightFixture key={light.id} id={light.id} />)}
          {viewpointPos && <Viewpoint position={viewpointPos} onMove={setViewpointPos} />}
        </Layer>
      </StageComponent>
      {selectedWallId && <ElevationView wallId={selectedWallId} onClose={() => setSelectedWallId(null)} />}
    </div>
  );
};
export default CanvasArea;

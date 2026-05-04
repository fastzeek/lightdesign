import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer } from 'react-konva';
import Konva from 'konva';
import FloorPlan from './FloorPlan';
import FloorObject from './FloorObject';
import ElevationView from './ElevationView';
import LightFixture from './LightFixture';
import Heatmap from './Heatmap';
import Viewpoint from './Viewpoint';
import { useStore } from '../store';
import { pixelsToInches } from '../utils/units';

interface CanvasAreaProps {
  currentTool: 'select' | 'wall' | 'light' | 'object' | 'viewpoint';
  onToolComplete: () => void;
  showHeatmap: boolean;
}

const CanvasArea: React.FC<CanvasAreaProps> = ({ currentTool, onToolComplete, showHeatmap }) => {
  const stageRef = useRef<Konva.Stage>(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [stageSize, setStageSize] = useState({ width: window.innerWidth - 300, height: window.innerHeight - 50 });
  const [selectedWallId, setSelectedWallId] = useState<string | null>(null);
  const [viewpointPos, setViewpointPos] = useState<{x: number, y: number} | null>(null);

  const objects = useStore(state => state.objects);
  const lights = useStore(state => state.lights);
  const addObject = useStore(state => state.addObject);
  const addLight = useStore(state => state.addLight);

  useEffect(() => {
    const handleResize = () => setStageSize({ width: window.innerWidth - 300, height: window.innerHeight - 50 });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleWheel = (e: Konva.KonvaEventObject<WheelEvent>) => {
    e.evt.preventDefault();
    if (!stageRef.current) return;
    const scaleBy = 1.1;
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
      const walls = useStore.getState().walls;
      if (walls.length > 0) setSelectedWallId(walls[0].id);
    }
  };

  const StageComponent: any = Stage;

  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: '#f0f0f0', overflow: 'hidden' }}>
      <StageComponent width={stageSize.width} height={stageSize.height} scaleX={scale} scaleY={scale} x={position.x} y={position.y} onWheel={handleWheel} onClick={handleStageClick} onDoubleClick={handleDblClick} draggable={currentTool === 'select'} ref={stageRef as any} style={{ cursor: currentTool === 'wall' ? 'crosshair' : (currentTool !== 'select' ? 'copy' : 'default') }}>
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

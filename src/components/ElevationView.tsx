import React from 'react';
import { Stage, Layer, Rect, Text } from 'react-konva';
import { useStore } from '../store';
import { inchesToPixels } from '../utils/units';

interface ElevationViewProps {
  wallId: string | null;
  onClose: () => void;
}

const ElevationView: React.FC<ElevationViewProps> = ({ wallId, onClose }) => {
  const wall = useStore(state => state.walls.find(w => w.id === wallId));
  const settings = useStore(state => state.settings);

  if (!wallId || !wall) return null;

  const dx = wall.end.x - wall.start.x;
  const dy = wall.end.y - wall.start.y;
  const wallLengthInches = Math.sqrt(dx * dx + dy * dy);
  const widthPx = inchesToPixels(wallLengthInches);
  const heightPx = inchesToPixels(settings.defaultCeilingHeight);

  const StageComponent: any = Stage;

  return (
    <div style={{ position: 'absolute', top: 50, left: 50, right: 350, bottom: 50, backgroundColor: 'white', border: '2px solid black', zIndex: 1000, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '10px', backgroundColor: '#eee', display: 'flex', justifyContent: 'space-between' }}>
        <h3>Elevation View: Wall {wallId}</h3>
        <button onClick={onClose}>Close</button>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: '20px', backgroundColor: '#f9f9f9' }}>
        <StageComponent width={Math.max(800, widthPx + 40)} height={Math.max(600, heightPx + 40)}>
          <Layer>
            <Rect x={20} y={20} width={widthPx} height={heightPx} fill="#e0e0e0" stroke="black" strokeWidth={2} />
            <Text x={20} y={heightPx + 30} text={`Wall Length: ${wallLengthInches.toFixed(1)}" | Ceiling: ${settings.defaultCeilingHeight}"`} />
          </Layer>
        </StageComponent>
      </div>
    </div>
  );
};
export default ElevationView;

import React from 'react';
import { Stage, Layer, Rect, Text, Group } from 'react-konva';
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
    <div style={{ position: 'absolute', top: '10%', left: '10%', right: '10%', bottom: '10%', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', zIndex: 1000, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '16px 24px', backgroundColor: '#f8fafc', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0' }}>
        <h3 style={{ margin: 0, color: '#0f172a', fontSize: '1.25rem' }}>Elevation View: Wall {wallId}</h3>
        <button onClick={onClose} style={{ background: 'white', border: '1px solid #cbd5e1', padding: '6px 12px', borderRadius: '6px', cursor: 'pointer', fontWeight: 500, color: '#475569' }}>Close</button>
      </div>
      <div style={{ flex: 1, overflow: 'auto', padding: '32px', backgroundColor: '#f1f5f9', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <StageComponent width={widthPx + 80} height={heightPx + 80}>
          <Layer>
            <Group x={40} y={40}>
              <Rect width={widthPx} height={heightPx} fill="#e2e8f0" stroke="#94a3b8" strokeWidth={2} cornerRadius={2} />
              {/* Simple Baseboard */}
              <Rect y={heightPx - inchesToPixels(4)} width={widthPx} height={inchesToPixels(4)} fill="#cbd5e1" />

              <Text x={0} y={heightPx + 20} text={`Wall Length: ${wallLengthInches.toFixed(1)}" | Ceiling Height: ${settings.defaultCeilingHeight}"`} fontSize={14} fill="#475569" fontFamily="Inter, sans-serif" />
            </Group>
          </Layer>
        </StageComponent>
      </div>
    </div>
  );
};
export default ElevationView;

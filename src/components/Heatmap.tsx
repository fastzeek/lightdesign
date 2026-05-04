import React, { useMemo } from 'react';
import { Group, Rect, Layer } from 'react-konva';
import { useStore } from '../store';
import { inchesToPixels } from '../utils/units';
import { calculateLuxAtPoint } from '../utils/lighting';

interface HeatmapProps { visible: boolean; }

const Heatmap: React.FC<HeatmapProps> = ({ visible }) => {
  const lights = useStore(state => state.lights);
  const settings = useStore(state => state.settings);

  const gridSizeInches = 12;
  const gridWidthInches = 240;
  const gridHeightInches = 240;

  const grid = useMemo(() => {
    if (!visible || lights.length === 0) return [];

    const cells = [];
    const maxExpectedLux = 500;

    const getHeatColor = (lux: number) => {
      if (lux <= 0) return 'transparent';
      const intensity = Math.min(1, lux / maxExpectedLux);
      const r = Math.floor(255 * intensity);
      const g = Math.floor(255 * (1 - Math.abs(intensity - 0.5) * 2));
      const b = Math.floor(255 * (1 - intensity));
      return `rgba(${r}, ${g}, ${b}, 0.5)`;
    };

    for (let x = 0; x < gridWidthInches; x += gridSizeInches) {
      for (let y = 0; y < gridHeightInches; y += gridSizeInches) {
        let totalLux = 0;
        const cx = x + gridSizeInches / 2;
        const cy = y + gridSizeInches / 2;
        for (const light of lights) {
          totalLux += calculateLuxAtPoint(cx, cy, light, settings.defaultCeilingHeight);
        }
        if (totalLux > 0) {
          cells.push(<Rect key={`heat_${x}_${y}`} x={inchesToPixels(x)} y={inchesToPixels(y)} width={inchesToPixels(gridSizeInches)} height={inchesToPixels(gridSizeInches)} fill={getHeatColor(totalLux)} listening={false} />);
        }
      }
    }
    return cells;
  }, [visible, lights, settings.defaultCeilingHeight]);

  if (!visible) return null;
  return <Layer><Group>{grid}</Group></Layer>;
};
export default Heatmap;

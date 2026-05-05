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
  const gridWidthInches = 360; // Expanded area
  const gridHeightInches = 360;

  const grid = useMemo(() => {
    if (!visible || lights.length === 0) return [];

    const cells = [];
    const maxExpectedLux = 800;

    const getHeatColor = (lux: number) => {
      if (lux <= 0) return 'transparent';
      const intensity = Math.min(1, lux / maxExpectedLux);

      // Viridis-like colormap approximation
      let r, g, b;
      if (intensity < 0.25) {
        r = 68; g = 1; b = 84;
      } else if (intensity < 0.5) {
        r = 59; g = 82; b = 139;
      } else if (intensity < 0.75) {
        r = 33; g = 145; b = 140;
      } else {
        r = 253; g = 231; b = 37;
      }

      return `rgba(${r}, ${g}, ${b}, 0.6)`;
    };

    for (let x = 0; x < gridWidthInches; x += gridSizeInches) {
      for (let y = 0; y < gridHeightInches; y += gridSizeInches) {
        let totalLux = 0;
        const cx = x + gridSizeInches / 2;
        const cy = y + gridSizeInches / 2;
        for (const light of lights) {
          totalLux += calculateLuxAtPoint(cx, cy, light, settings.defaultCeilingHeight);
        }
        if (totalLux > 5) {
          cells.push(<Rect key={`heat_${x}_${y}`} x={inchesToPixels(x)} y={inchesToPixels(y)} width={inchesToPixels(gridSizeInches)} height={inchesToPixels(gridSizeInches)} fill={getHeatColor(totalLux)} listening={false} cornerRadius={2} />);
        }
      }
    }
    return cells;
  }, [visible, lights, settings.defaultCeilingHeight]);

  if (!visible) return null;
  return <Layer><Group>{grid}</Group></Layer>;
};
export default Heatmap;

import React, { useState, useRef } from 'react';
import './App.css';
import CanvasArea from './components/CanvasArea';
import { useStore } from './store';
import { downloadSessionJSON, uploadSessionJSON } from './utils/storage';

type Tool = 'select' | 'wall' | 'light' | 'object' | 'viewpoint';

function App() {
  const [currentTool, setCurrentTool] = useState<Tool>('select');
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Use selectors for Zustand v5
  const rooms = useStore((state) => state.rooms);
  const walls = useStore((state) => state.walls);
  const objects = useStore((state) => state.objects);
  const wallObjects = useStore((state) => state.wallObjects);
  const lights = useStore((state) => state.lights);
  const settings = useStore((state) => state.settings);
  const loadState = useStore((state) => state.loadState);

  const handleSave = () => downloadSessionJSON({ rooms, walls, objects, wallObjects, lights, settings });
  const handleLoad = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      try {
        const newState = await uploadSessionJSON(e.target.files[0]);
        loadState(newState);
      } catch (err) { alert("Failed to load file."); }
    }
  };

  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', height: '100vh', margin: 0, padding: 0 }}>
      <div style={{ height: '50px', backgroundColor: '#333', color: 'white', display: 'flex', alignItems: 'center', padding: '0 20px', gap: '10px' }}>
        <h2>Recessed Lighting Planner</h2>
        <div style={{ marginLeft: '20px', display: 'flex', gap: '5px' }}>
          <button onClick={handleSave} style={{ backgroundColor: '#4CAF50', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>Save JSON</button>
          <button onClick={() => fileInputRef.current?.click()} style={{ backgroundColor: '#008CBA', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>Load JSON</button>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".json" onChange={handleLoad} />
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px', alignItems: 'center' }}>
          {['select', 'wall', 'object', 'light', 'viewpoint'].map((t) => (
            <button key={t} onClick={() => setCurrentTool(t as Tool)} style={{ fontWeight: currentTool === t ? 'bold' : 'normal', backgroundColor: t === 'viewpoint' ? '#0055ff' : '', color: t === 'viewpoint' ? 'white' : '', border: t === 'viewpoint' ? 'none' : '', padding: t === 'viewpoint' ? '5px 10px' : '', borderRadius: t === 'viewpoint' ? '4px' : '' }}>
              {t === 'select' ? 'Select' : t === 'wall' ? 'Draw Wall' : t === 'object' ? 'Place Object' : t === 'light' ? 'Place Light' : 'Place Viewpoint'}
            </button>
          ))}
          <div style={{ borderLeft: '1px solid #666', height: '30px', margin: '0 10px' }}></div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
            <input type="checkbox" checked={showHeatmap} onChange={(e) => setShowHeatmap(e.target.checked)} /> Show Heatmap
          </label>
        </div>
      </div>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <CanvasArea currentTool={currentTool} onToolComplete={() => setCurrentTool('select')} showHeatmap={showHeatmap} />
        </div>
        <div style={{ width: '300px', backgroundColor: '#fff', borderLeft: '1px solid #ccc', padding: '20px', overflowY: 'auto' }}>
          <h3>Properties</h3>
          <p>Current Tool: {currentTool}</p>
          <hr />
          <h4>Stats</h4>
          <p>Total Walls: {walls.length}</p>
          <p>Total Objects: {objects.length}</p>
          <p>Total Lights: {lights.length}</p>
        </div>
      </div>
    </div>
  );
}
export default App;

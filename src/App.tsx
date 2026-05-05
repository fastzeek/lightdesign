import React, { useState, useRef } from 'react';
import './App.css';
import CanvasArea from './components/CanvasArea';
import { useStore } from './store';
import { downloadSessionJSON, uploadSessionJSON } from './utils/storage';
import {
  Lightbulb,
  Square,
  MousePointer2,
  BoxSelect,
  Eye,
  Save,
  Upload,
  Flame,
  LayoutDashboard,
  Box,
  LampDesk
} from 'lucide-react';

type Tool = 'select' | 'wall' | 'light' | 'object' | 'viewpoint';

function App() {
  const [currentTool, setCurrentTool] = useState<Tool>('select');
  const [showHeatmap, setShowHeatmap] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
      {/* Toolbar */}
      <div className="toolbar">
        <h2>
          <Lightbulb size={24} color="#fcd34d" />
          Recessed Planner
        </h2>

        <div style={{ marginLeft: '32px', display: 'flex', gap: '12px' }}>
          <button className="action-btn save" onClick={handleSave}>
            <Save size={16} /> Save
          </button>
          <button className="action-btn load" onClick={() => fileInputRef.current?.click()}>
            <Upload size={16} /> Load
          </button>
          <input type="file" ref={fileInputRef} style={{ display: 'none' }} accept=".json" onChange={handleLoad} />
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: '20px', alignItems: 'center' }}>

          <div className="tool-group">
            <button
              className={`tool-btn ${currentTool === 'select' ? 'active' : ''}`}
              onClick={() => setCurrentTool('select')}
              title="Select / Pan"
            >
              <MousePointer2 size={18} /> Select
            </button>
            <button
              className={`tool-btn ${currentTool === 'wall' ? 'active' : ''}`}
              onClick={() => setCurrentTool('wall')}
              title="Draw Walls"
            >
              <Square size={18} /> Wall
            </button>
            <button
              className={`tool-btn ${currentTool === 'object' ? 'active' : ''}`}
              onClick={() => setCurrentTool('object')}
              title="Place Furniture"
            >
              <BoxSelect size={18} /> Object
            </button>
            <button
              className={`tool-btn ${currentTool === 'light' ? 'active' : ''}`}
              onClick={() => setCurrentTool('light')}
              title="Place Light Fixture"
            >
              <Lightbulb size={18} /> Light
            </button>
          </div>

          <button
            className={`tool-btn special ${currentTool === 'viewpoint' ? 'active' : ''}`}
            onClick={() => setCurrentTool('viewpoint')}
            title="Place Viewpoint for Glare Testing"
          >
            <Eye size={18} /> Viewpoint
          </button>

          <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.2)' }}></div>

          <label className="toggle-wrapper">
            <input
              type="checkbox"
              checked={showHeatmap}
              onChange={(e) => setShowHeatmap(e.target.checked)}
            />
            <Flame size={16} color={showHeatmap ? "#fca5a5" : "#9ca3af"} />
            Heatmap
          </label>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>

        {/* Canvas Area */}
        <div style={{ flex: 1, position: 'relative' }}>
          <CanvasArea currentTool={currentTool} onToolComplete={() => setCurrentTool('select')} showHeatmap={showHeatmap} />
        </div>

        {/* Sidebar */}
        <div className="sidebar">
          <div className="sidebar-header">
            <h3>Project Stats</h3>
          </div>

          <div className="sidebar-content">
            <div className="stat-card">
              <div className="stat-icon"><LayoutDashboard size={24} /></div>
              <div className="stat-info">
                <h4>Total Walls</h4>
                <p>{walls.length}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon"><Box size={24} /></div>
              <div className="stat-info">
                <h4>Total Objects</h4>
                <p>{objects.length}</p>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon"><LampDesk size={24} /></div>
              <div className="stat-info">
                <h4>Total Lights</h4>
                <p>{lights.length}</p>
              </div>
            </div>

            <div style={{ marginTop: '32px', padding: '16px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1e40af', fontSize: '0.875rem' }}>Current Tool: {currentTool.charAt(0).toUpperCase() + currentTool.slice(1)}</h4>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#3b82f6' }}>
                {currentTool === 'select' && "Double-click a wall to view its elevation."}
                {currentTool === 'wall' && "Click to draw. Right-click to finish."}
                {currentTool === 'object' && "Click anywhere on the grid to place furniture."}
                {currentTool === 'light' && "Click anywhere to place a recessed light."}
                {currentTool === 'viewpoint' && "Place the viewpoint to test for glare."}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
export default App;

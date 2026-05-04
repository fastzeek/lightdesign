# Recessed Lighting Planner - Product Specification

## 1. Product Overview
The Recessed Lighting Planner is a web-based application designed to assist users in planning and visualizing recessed lighting placements in a room or floor plan. Users can define room shapes, place standard objects (represented as bounding boxes), configure individual recessed lights, and calculate resulting illumination (lux levels) and potential glare issues using interactive tools.

## 2. Core Features

### 2.1 Floor Plan Creation
- **Orthogonal Drawing:** Users can draw rooms using horizontal and vertical walls. Complex shapes like L-shaped rooms are supported.
- **Wall Openings:** Users can add openings (doorways, pass-throughs) to walls.
- **Unit System:** All internal measurements and calculations are handled in **inches**. The UI will accept foot/inch notation (e.g., `6'2"`) and automatically convert it to inches.
- **Ceiling Height:** The system operates with a uniform ceiling height across the floor plan. However, the data structure must be designed to accommodate varying ceiling heights per room in a future update.

### 2.2 Object Management (Furniture & Obstacles)
- **Box-based Representation:** Objects such as sofas, tables, and chairs are represented as customizable 3D bounding boxes.
- **Dimensions:** Users can define the width, depth, and height of these boxes.
- **Reflective Surfaces (Mirrors & TVs):** Users can define objects as highly reflective surfaces (assumed 100% full reflectivity for glare calculations).
- **Wall Placements:** Reflective objects like Mirrors and TVs are placed on walls using a dedicated **Wall Elevation View**, rather than the top-down floor plan view.

### 2.3 Lighting Placement & Configuration
- **Manual Input:** Users manually input specifications for each light fixture:
  - Lumen output
  - Beam width angle (degrees)
  - Tilt angle (degrees)
- *Note: Color temperature is not considered in this version.*
- **Interaction:** Lights can be clicked, dragged, and snapped to alignment lines relative to walls, objects, and other lights.

### 2.4 Visualization & Calculations
- **Lit Area Visualizations (Floor Plan View):**
  - **Translucent Circles:** Displays the direct beam spread on the floor. Hovering over a specific circle causes it to "glow" or highlight, identifying which specific light fixture is generating that spread.
  - **Gridded Heat Map:** A continuous, color-coded heat map overlay showing the cumulative light distribution (lux levels) across the grid.
- **Wall Illumination (Elevation View):** A separate 2D wall elevation view allows users to see the light scallop and distribution directly on the walls.
- **Brightness Metrics:**
  - **Room Average:** Calculates and displays the average lux across the entire room floor.
  - **Object Surface:** Calculates and displays the average lux specifically on the top surface of any placed object (e.g., table top).

### 2.5 Glare Testing & Viewpoints
- **Viewpoint Figure:** The application provides a draggable "viewpoint figure" (similar to a Google Street View "pegman").
- **Glare Calculation:** Users place the viewpoint figure (e.g., on a sofa). The system calculates if the light from fixtures reflects off highly reflective surfaces (TVs, mirrors) directly into the viewpoint's line of sight.

## 3. User Interface & Interactions
- **2D Top-Down View:** The primary workspace for drawing rooms, placing furniture boxes, placing lights, and viewing the translucent circle / heat map overlays.
- **2D Elevation View:** A secondary view accessed by selecting a wall. Used to place wall-mounted TVs/mirrors and visualize wall-washing / light scallops.
- **Drag & Drop / Snapping:** All objects and lights support click-and-drag mechanics with dynamic alignment lines (snap-to-grid, snap-to-center, snap-to-edge).

## 4. Data Model (Session State)
Users can save and download their current session. The session file should use a future-proof format (e.g., JSON schema) to ensure backward compatibility.

**Proposed JSON Structure Highlights:**
- `documentVersion`: For forward compatibility.
- `settings`: Global settings (e.g., `defaultCeilingHeight`).
- `rooms`: Array of rooms, with individual `ceilingHeight` (to future-proof).
- `walls`: Geometry and references to wall openings.
- `objects`: Array of floor objects with coordinates, dimensions (W, D, H).
- `wallObjects`: Array of TVs/Mirrors attached to specific walls with elevation coordinates.
- `lights`: Array of placed fixtures (x, y, lumen, beamAngle, tiltAngle).

*(No PDF export is required for this phase; state preservation is limited to raw session data download/upload).*

## 5. Technical Requirements & Deployment
- **Web-Based:** Accessible via modern web browsers. No specific framework (e.g., React, Vue, Canvas API, WebGL) is strictly mandated, but the chosen stack must support performant 2D rendering, math calculations for ray-casting (glare), and heat-map generation.
- **Dockerized:** The application (frontend assets and any required backend/static server) must be deployable via a Linux Docker container.

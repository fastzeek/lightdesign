# Recessed Lighting Planner - Technical & Implementation Plan

## 1. Recommended Tech Stack
Given the requirements for interactive 2D floor plans, drag-and-drop mechanics, real-time light calculations, and a simple Dockerized deployment, the following stack is recommended:

*   **Frontend Framework:** React (or Vue.js)
    *   *Why:* Excellent for managing complex UI states, building component-based interfaces (toolbars, properties panels), and managing the core data model.
*   **2D Rendering Engine:** Konva.js (via `react-konva`) or PixiJS.
    *   *Why:* Canvas-based rendering is necessary for performance when dealing with overlapping translucent circles, continuous heatmaps, and drag/drop snapping. `react-konva` integrates seamlessly with React state.
*   **Math & Geometry:** `gl-matrix` or custom vector math utilities.
    *   *Why:* Needed for calculating ray-casts (glare), beam spread intersections, and polygon bounding boxes.
*   **Backend:** None required for MVP.
    *   *Why:* All calculations (lux, glare) and state management (JSON export/import) can be handled client-side. The app can be built as static files.
*   **Deployment:** Docker with Nginx.
    *   *Why:* A lightweight Nginx Alpine image can serve the static frontend bundle, satisfying the Linux Docker container requirement efficiently.

## 2. Architecture Overview
The application will follow a client-side Single Page Application (SPA) architecture.

### 2.1 State Management
A global state store (e.g., Redux, Zustand, or React Context) will manage the "Session State" as defined in the spec.
*   **State Tree:**
    *   `UIState`: Current view (Top-Down vs. Elevation), selected tool, selected object, zoom/pan coordinates.
    *   `ProjectState`: The JSON schema containing `rooms`, `walls`, `objects`, `wallObjects`, and `lights`.

### 2.2 Core Calculation Engines
Separate utility modules will be created to keep calculations isolated from the UI components:
*   **Geometry Engine:** Handles unit conversions (inches to pixels based on scale), snapping logic (finding nearest edges/centers), and bounding box collisions.
*   **Lighting Engine:**
    *   *Lux Calculation:* Uses Inverse Square Law and Cosine Law taking into account lumen output, beam angle, tilt, and distance (ceiling height) to calculate lux at specific grid coordinates.
    *   *Heatmap Generation:* Iterates over a grid overlaid on the floor plan, sums the lux from all active lights, and maps the value to a color scale.
*   **Glare Engine (Ray-casting):** Calculates vectors from the Viewpoint Figure to reflective surfaces, and reflects them to see if they intersect with a light source's cone.

## 3. Implementation Plan (Functional Milestones)

### Phase 1: Project Scaffolding & Core UI
**Goal:** Set up the repository, deployment pipeline, and basic application shell.
*   Initialize the React/Vue project.
*   Create the basic UI layout (Toolbar, Canvas Area, Properties Sidebar).
*   Set up state management for the core data structure (Session State).
*   Implement basic Canvas setup with pan and zoom capabilities.
*   Create the Dockerfile with multi-stage build (build Node.js app, serve with Nginx).

### Phase 2: Floor Plan Geometry & Drawing Tools
**Goal:** Allow users to define the physical boundaries of the room.
*   Implement the Unit System (input parsing for feet/inches -> conversion to inches).
*   Develop the Wall Drawing Tool (orthogonal constraint logic, L-shape support).
*   Implement Wall Openings logic.
*   Build the base geometry engine to render the room polygons on the Canvas.

### Phase 3: Object Management & Interaction
**Goal:** Introduce interactable objects into the environment.
*   Implement 3D bounding box definitions mapped to 2D representations.
*   Develop drag-and-drop mechanics for floor objects (sofas, tables).
*   Implement basic alignment snapping (snap to wall, snap to other objects).
*   Build the **2D Elevation View** modal/overlay.
*   Allow placement of highly reflective objects (Mirrors, TVs) on walls within the Elevation View.

### Phase 4: Lighting Logic & Visualizations
**Goal:** The core lighting functionality.
*   Create the light fixture placement tool (drag, drop, snap).
*   Implement the properties panel for lights (Lumen, Beam Angle, Tilt).
*   **Visual 1 (Circles):** Implement the math to draw translucent spread circles on the floor plan based on ceiling height and beam angle. Add hover/glow interactions.
*   **Visual 2 (Heatmap):** Build the Lighting Engine to calculate a grid of lux values. Render this grid as a continuous color map over the floor plan.
*   **Visual 3 (Wall Elevation):** Calculate and render the light scallop effect on the 2D Elevation View.
*   **Metrics:** Implement the logic to calculate and display Average Room Lux and Average Object Surface Lux.

### Phase 5: Glare Testing & Advanced Interactions
**Goal:** Implement the viewpoint analysis.
*   Create the draggable Viewpoint Figure.
*   Develop the Glare Engine (ray-casting logic) to trace paths from lights -> reflective surfaces -> viewpoint.
*   Create visual indicators (e.g., warning lines or UI alerts) when glare is detected.

### Phase 6: Polish & Persistence
**Goal:** Finalize the user experience and ensure data persistence.
*   Implement the Save/Download functionality (export state to JSON).
*   Implement the Load/Upload functionality (parse JSON, validate schema, restore state).
*   Refine UI styling, tooltips, and overall responsiveness.
*   Final testing of Docker deployment.

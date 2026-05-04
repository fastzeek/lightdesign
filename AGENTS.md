# Agent Operations & Tracking (AGENTS.md)

## 🤖 Instructions for AI Agents
*   **Mandate:** Read this file upon initialization for this project. Update it before handing off or completing a task.
*   **Purpose:** This document acts as the central source of truth for AI agents working on the Recessed Lighting Planner. It maintains context, tracks progress across functional milestones, and prevents duplicated or lost work during handoffs.
*   **Updating Rule:** When you complete a task or make a significant architectural decision, log it in the **Decision Log** and update the **Current Status** and **Handoff Notes** sections accordingly.
*   **Precedence:** Specifications in `RECESSED_LIGHTING_APP_SPEC.md` and `TECHNICAL_PLAN.md` take precedence over standard agent assumptions. Always verify constraints (e.g., all measurements are internal inches) before writing code.

---

## 📍 Current Status: Pre-Implementation
*   **Current Phase:** Phase 1 (Project Scaffolding & Core UI) - **PENDING**
*   **Last Update:** Project specifications and technical implementation plans have been generated and approved.
*   **Blockers:** None.

---

## 🗺️ Implementation Roadmap & Tracking
Update the status of these phases (`[ ]` to `[x]`) as work is completed. Refer to `TECHNICAL_PLAN.md` for detailed tasks within each phase.

- [x] **Phase 0:** Requirements Gathering & Planning (Specs & Tech Plan created)
- [ ] **Phase 1:** Project Scaffolding & Core UI (React/Konva setup, Dockerfile, Base UI)
- [ ] **Phase 2:** Floor Plan Geometry & Drawing Tools (Wall drawing, Unit conversion)
- [ ] **Phase 3:** Object Management & Interaction (Boxes, 2D Elevation view)
- [ ] **Phase 4:** Lighting Logic & Visualizations (Lux math, Heatmap, Translucent circles)
- [ ] **Phase 5:** Glare Testing & Advanced Interactions (Viewpoint ray-casting)
- [ ] **Phase 6:** Polish & Persistence (JSON Save/Load)

---

## 📁 File Manifest (Key Context)
*If you create a major architectural file/folder, add it here.*

*   `RECESSED_LIGHTING_APP_SPEC.md`: The core product requirements and feature list. **Read this to understand WHAT to build.**
*   `TECHNICAL_PLAN.md`: The architecture, chosen tech stack, and milestone breakdown. **Read this to understand HOW to build it.**
*   `AGENTS.md`: This file.

---

## 🧠 Decision Log & Key Notes
*Log immutable decisions, constraints, or clever solutions here to save future agents time.*

*   **Constraint - Units:** All internal system calculations and data storage MUST be in **inches**. The UI handles feet/inch parsing, but the backend data strictly uses inches.
*   **Constraint - Backend:** No backend server is required or desired for MVP. Everything runs client-side (SPA) and is served statically via Nginx in Docker.
*   **Constraint - Framework:** React + Konva.js (Canvas) is the designated stack.
*   **Data Model - Future Proofing:** The JSON structure must support `ceilingHeight` per room, even though the current UI only allows uniform height.

---

## 🤝 Handoff Notes / Next Agent Tasks
*Update this section right before you finish your turn so the next agent knows exactly where to start.*

**To the next agent:**
1. You are tasked with beginning **Phase 1**.
2. Initialize the frontend framework (React/Vite is recommended for static builds).
3. Install necessary dependencies (e.g., `react-konva`, `gl-matrix`).
4. Set up the basic UI shell and the boilerplate Dockerfile (Node.js build stage -> Nginx serve stage).
5. Once complete, update this file to mark Phase 1 complete and populate instructions for Phase 2.

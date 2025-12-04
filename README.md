# HR Workflow Designer Module

A React-based drag-and-drop tool for HR administrators to design internal workflows (onboarding, leave approvals, etc.). This project serves as a technical prototype demonstrating modular architecture using React Flow, TypeScript, and simulated backend logic.

## 🚀 How to Run

1.  **Prerequisites**: Ensure Node.js (v16+) is installed.
2.  **Clone/Download**: Download this repository.
3.  **Install Dependencies**:
    ```bash
    npm install
    ```
4.  **Start Server**:
    ```bash
    npm run dev
    ```
5.  **View**: Open `http://localhost:5173` in your browser.

## 🏗 Architecture

The project follows a modular React architecture:

*   **`src/components/nodes`**: Contains the visual logic for individual nodes. Uses a "Wrapper Pattern" (`NodeWrapper.tsx`) to ensure consistent styling (Tailwind CSS) while allowing unique icons and colors per type.
*   **`src/components/panels`**: 
    *   `ConfigPanel`: Handles dynamic forms based on the selected node type.
    *   `SandboxPanel`: Displays the simulation logs.
*   **`src/api`**: A mock layer that returns Promises to simulate network latency (`setTimeout`) for fetching actions and running the workflow simulation.
*   **State Management**: `App.tsx` serves as the single source of truth, managing the React Flow `nodes` and `edges` state and passing update handlers down to components.

## 🧠 Design Decisions

1.  **React Flow**: Chosen for its robust handling of node positioning and edge connections, allowing me to focus on business logic (forms, simulation) rather than canvas math.
2.  **Mocking Strategy**: Instead of a real backend, `mockApi.ts` includes a graph traversal algorithm (BFS/DFS) to simulate how a backend would process the workflow. This allows the "Test Workflow" button to provide meaningful feedback without a server.
3.  **Tailwind CSS**: Used for rapid, utility-first styling to maintain a clean UI without the overhead of managing multiple CSS files.
4.  **TypeScript**: Used strict typing for `AppNode` and `NodeData` to ensure that form fields (like `assignee` vs. `threshold`) are handled safely across the application.

## ✅ Completed vs. Future Improvements

**Completed:**
*   Full drag-and-drop canvas with 5 custom node types.
*   Dynamic Configuration Panel that changes fields based on node type.
*   Mock API for "Automated Actions" (e.g., Send Email) and Workflow Simulation.
*   Visual Sandbox to view execution logs.
*   Validation logic (e.g., checking for Start Node).

**With more time, I would add:**
*   **Undo/Redo**: Utilizing `useNodesState` history.
*   **Save/Load**: Persisting the workflow JSON to `localStorage` or a real DB.
*   **Edge Validation**: preventing cycles (infinite loops) in the graph connection.
*   **Unit Tests**: Adding Vitest/Jest tests for the simulation logic.
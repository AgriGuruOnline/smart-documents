# Smart Documents - Export Documentation Module

## Project Structure

This project follows a scalable, feature-based architecture designed for growth and maintainability.

### Directory Overview

- **`src/components/ui`**: Atomic, reusable UI components (Buttons, Modals, Inputs). These are the building blocks of the application.
- **`src/components/layout`**: Components specific to the application layout (Sidebar, Header).
- **`src/layouts`**: Wrapper components that define the page structure.
- **`src/pages`**: Top-level page components that compose features.
- **`src/lib`**: Utility functions and helpers (e.g., class merging).

### Key Features Implemented

1.  **Export Docs Dashboard**:
    - Complete document management list with selection capabilities.
    - Type-based visual indicators (Master file vs others).
    - Status tracking and actions.

2.  **Scalable Component System**:
    - `Button`: Supports variants (default, outline, ghost) and sizes.
    - `Modal`: accessible, animated, portal-based modal system.

3.  **Modern Design System**:
    - **Tailwind CSS** for utility-first styling.
    - **Lucide React** for consistent, clean iconography.
    - **Glassmorphism** and refined color palette (Slate & Indigo) for a premium feel.

### Usage

1.  **Development**: Run `npm run dev` to start the local server.
2.  **Building**: Run `npm run build` for a production-ready bundle.

### Next Steps (API Integration)

- Connect `ExportDocs.jsx` state to backend API endpoints.
- Replace mock data `documents` array with `useEffect` data fetching.
- Implement file upload logic in the `Upload files` button action.

# N-Queens Visualizer

## Overview

This is an interactive N-Queens puzzle visualizer built as a full-stack web application. The N-Queens problem is a classic computer science puzzle where you must place N chess queens on an N×N chessboard so that no two queens attack each other. The application provides multiple solving algorithms with real-time visualization, allowing users to understand how different approaches tackle this computational challenge.

The application features a modern React frontend with TypeScript, animated visualizations, and a clean UI built with shadcn/ui components. The backend uses Express.js with TypeScript and is prepared for database integration using Drizzle ORM with PostgreSQL.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**React + TypeScript SPA**: The client-side application is built as a single-page application using React 18 with TypeScript for type safety. The application uses functional components with React hooks for state management.

**Component Structure**: Follows a modular component architecture with:
- Page components in `client/src/pages/` for route handling
- Reusable UI components in `client/src/components/`
- Custom hooks in `client/src/hooks/` for business logic
- Shared types and schemas in `shared/` directory

**State Management**: Uses React's built-in state management with custom hooks, particularly the `useNQueens` hook that manages the entire puzzle state, algorithm execution, and visualization logic.

**Routing**: Implements client-side routing using Wouter library for lightweight routing without the overhead of React Router.

**Styling**: Uses Tailwind CSS for utility-first styling with shadcn/ui component library providing pre-built, accessible components. Custom CSS variables are defined for theming support.

### Algorithm Implementation

**Multiple Solving Strategies**: Implements three different approaches to solving the N-Queens problem:
- Backtracking algorithm for systematic exploration
- Randomized placement with conflict resolution
- Step-by-step visualization mode for educational purposes

**Animation System**: Custom animation system built with Framer Motion for smooth transitions and visual feedback during algorithm execution. Includes configurable animation speeds and pause/resume functionality.

**Performance Optimization**: Uses React.memo, useCallback, and useMemo for preventing unnecessary re-renders during intensive algorithm calculations.

### UI/UX Design

**Responsive Design**: Mobile-first responsive design that adapts the layout for different screen sizes. Uses CSS Grid and Flexbox for flexible layouts.

**Accessibility**: Built on Radix UI primitives ensuring keyboard navigation, screen reader support, and ARIA compliance throughout the application.

**Theme System**: Implements a dark/light theme system using CSS custom properties with persistent theme selection stored in localStorage.

**Interactive Elements**: Features drag-and-drop queen placement, clickable board cells, and comprehensive control panels for algorithm configuration.

### Backend Architecture

**Express.js Server**: RESTful API server built with Express.js and TypeScript, configured for both development and production environments.

**Development Setup**: Uses Vite for fast development builds with hot module replacement and TypeScript compilation.

**Modular Structure**: Organized with separate modules for routing (`server/routes.ts`), storage abstraction (`server/storage.ts`), and development utilities (`server/vite.ts`).

**Storage Abstraction**: Implements a storage interface pattern with in-memory storage for development and prepared PostgreSQL integration for production.

### Database Design

**Drizzle ORM**: Uses Drizzle ORM for type-safe database operations with PostgreSQL as the target database.

**Schema Definition**: Centralized schema definitions in `shared/schema.ts` for consistency between frontend and backend. Currently includes user management schema with plans for game state persistence.

**Migration System**: Configured with Drizzle Kit for database migrations and schema updates.

### Development Workflow

**Build System**: Uses Vite for frontend builds and esbuild for backend compilation, providing fast build times and efficient bundling.

**Type Safety**: Full TypeScript coverage across frontend, backend, and shared modules with strict type checking enabled.

**Development Experience**: Hot reload for both frontend and backend, integrated error handling with runtime error overlays, and comprehensive TypeScript path mapping for clean imports.

### Deployment Architecture

**Production Build**: Optimized production builds with static asset generation and server-side rendering preparation.

**Environment Configuration**: Environment-based configuration for database connections, API endpoints, and feature flags.

**Asset Management**: Vite handles asset optimization, code splitting, and static file serving for production deployments.

## External Dependencies

### Frontend Dependencies

**React Ecosystem**: React 18 with TypeScript, React DOM for rendering, and Wouter for lightweight client-side routing.

**UI Framework**: shadcn/ui component library built on Radix UI primitives for accessible, customizable components including dialogs, buttons, forms, and data visualization elements.

**Animation**: Framer Motion for smooth animations and transitions during algorithm visualization and UI interactions.

**Data Fetching**: TanStack Query (React Query) for server state management, caching, and synchronization with built-in error handling and loading states.

**Styling**: Tailwind CSS for utility-first styling with PostCSS for processing and Autoprefixer for browser compatibility.

**Form Handling**: React Hook Form with Hookform Resolvers for form validation and Zod for schema validation.

**Utilities**: clsx and tailwind-merge for conditional styling, date-fns for date manipulation, and class-variance-authority for component variant management.

### Backend Dependencies

**Node.js Runtime**: Express.js web framework with TypeScript support for API development.

**Database Integration**: Drizzle ORM for type-safe database operations, @neondatabase/serverless for PostgreSQL connectivity, and connect-pg-simple for session storage.

**Development Tools**: tsx for TypeScript execution, esbuild for fast compilation, and Vite integration for development server.

### Development and Build Tools

**TypeScript**: Full TypeScript support with strict type checking and path mapping configuration.

**Build Tools**: Vite for frontend builds with React plugin, esbuild for backend compilation, and PostCSS for CSS processing.

**Database Tools**: Drizzle Kit for database migrations and schema management.

**Replit Integration**: Custom Replit plugins for development environment integration and runtime error handling.
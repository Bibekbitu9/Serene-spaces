# Serene Spaces Interior Design Studio

## Overview

Serene Spaces is a modern full-stack web application for an interior design studio based in Odisha, India, founded by Bishwas & Bibek Pattnaik. The application serves as both a portfolio showcase and lead generation platform, featuring interactive design galleries, a personality-based design quiz, and comprehensive contact/callback request systems. Built with a React frontend and Express backend, the application emphasizes user engagement through modern UI components and seamless user experiences.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses **React** with **TypeScript** as the primary framework, implementing a component-based architecture. Key architectural decisions include:

- **SPA with Client-Side Routing**: Uses `wouter` for lightweight routing instead of React Router, providing a simpler API for basic navigation needs
- **Component Library**: Integrates **shadcn/ui** components built on Radix UI primitives, offering accessible and customizable UI components with consistent design tokens
- **State Management**: Leverages **TanStack Query** (React Query) for server state management, handling API calls, caching, and synchronization between client and server
- **Styling Strategy**: Employs **Tailwind CSS** with CSS custom properties for theming, enabling rapid UI development with design system consistency
- **Build Tool**: Uses **Vite** for fast development and optimized production builds with hot module replacement

### Backend Architecture
The server-side follows a **REST API** pattern using **Express.js** with TypeScript:

- **Modular Route Structure**: API routes are centralized in a dedicated routes module, separating concerns between HTTP handling and business logic
- **Storage Abstraction**: Implements a storage interface pattern allowing flexible data persistence strategies (currently using in-memory storage with database-ready interface)
- **Schema Validation**: Uses **Zod** for runtime type validation and **Drizzle-Zod** integration for database schema validation
- **Error Handling**: Centralized error handling middleware provides consistent API responses
- **Development Integration**: Custom Vite middleware integration enables seamless full-stack development experience

### Data Storage Solutions
The application is designed with **PostgreSQL** as the target database using **Drizzle ORM**:

- **Type-Safe Database Queries**: Drizzle provides TypeScript-first database interactions with compile-time query validation
- **Schema Management**: Database schema is defined in shared TypeScript files, enabling type sharing between frontend and backend
- **Migration Strategy**: Uses Drizzle Kit for database migrations and schema evolution
- **Development Flexibility**: Current in-memory storage implementation allows rapid prototyping while maintaining production-ready interface

### Authentication and Authorization
Currently implements a **session-based authentication** foundation:

- **Session Management**: Uses **connect-pg-simple** for PostgreSQL-backed session storage
- **User Schema**: Prepared user authentication schema with username/password fields
- **Extensibility**: Architecture supports future implementation of role-based access control

## External Dependencies

### Database Services
- **Neon Database**: PostgreSQL-compatible serverless database service via `@neondatabase/serverless`
- **Connection Pooling**: Optimized for serverless environments with built-in connection management

### UI Component Libraries
- **Radix UI**: Comprehensive suite of accessible, unstyled UI primitives including dialogs, forms, navigation, and data display components
- **Lucide React**: Modern icon library providing consistent iconography throughout the application
- **Embla Carousel**: Lightweight carousel library for image galleries and portfolio displays

### Development and Build Tools
- **TypeScript**: Full-stack type safety with strict configuration
- **ESBuild**: Fast bundling for production server builds
- **PostCSS**: CSS processing pipeline with Tailwind CSS and Autoprefixer
- **TSX**: TypeScript execution for development server

### Third-Party Integrations
- **Google Fonts**: Typography integration with Architects Daughter, DM Sans, Fira Code, and Geist Mono font families
- **Unsplash**: High-quality stock photography for portfolio and design showcases
- **Date-fns**: Utility library for date manipulation and formatting
- **Replit Integration**: Development environment optimization with runtime error modal and cartographer plugins

### Form and Data Handling
- **React Hook Form**: Form state management with performance optimization
- **Hookform Resolvers**: Integration layer between React Hook Form and validation libraries
- **Class Variance Authority**: Type-safe CSS class composition for component variants
- **CLSX/Tailwind Merge**: Conditional CSS class management and conflict resolution
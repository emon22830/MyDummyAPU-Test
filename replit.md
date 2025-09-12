# Overview

MyDummyAPI is a free dummy REST API service that provides developers with reliable fake data for testing and prototyping. Built as a modern alternative to JSONPlaceholder, it offers a one-page website with a clean, developer-friendly interface showcasing available API endpoints and resources. The application provides common REST resources (users, posts, comments, todos) with relational data structures that developers can use for rapid API testing and development.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with **React 18** using **Vite** as the build tool and bundler. The application follows a component-based architecture with:

- **UI Framework**: shadcn/ui components built on Radix UI primitives for consistent, accessible components
- **Styling**: Tailwind CSS with a custom design system featuring dark-first theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Component Structure**: Modular components organized in `/client/src/components/` with reusable UI components in `/client/src/components/ui/`

## Backend Architecture
The backend uses **Node.js** with **Express.js** following a simple RESTful API pattern:

- **Server Framework**: Express.js with TypeScript for type safety
- **Development Setup**: Hot reloading with Vite integration in development mode
- **Route Management**: Centralized route registration pattern in `/server/routes.ts`
- **Storage Interface**: Abstracted storage layer with in-memory implementation (`MemStorage`) that can be swapped for database implementations

## Data Layer
Currently implements a simple in-memory storage solution with plans for database integration:

- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Management**: Type-safe database schemas in `/shared/schema.ts` using Drizzle and Zod
- **Current Implementation**: In-memory storage with `Map`-based data structures
- **Future Database**: PostgreSQL with Neon serverless database integration configured

## Design System
The application implements a comprehensive design system optimized for developer tools:

- **Theme**: Dark-first design with light mode support
- **Typography**: Inter font for UI, Fira Code for code blocks
- **Colors**: Developer-focused palette with professional blue accents
- **Layout**: Consistent spacing using Tailwind's 4-unit scale
- **Components**: Fully accessible components using Radix UI primitives

## Development Workflow
- **Type Safety**: Full TypeScript implementation across client, server, and shared code
- **Build Process**: Vite for frontend bundling, ESBuild for server compilation
- **Development**: Hot module replacement with Vite dev server
- **Code Organization**: Monorepo structure with shared types and utilities

# External Dependencies

## Database & Storage
- **Drizzle ORM**: Type-safe database operations and migrations
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **connect-pg-simple**: PostgreSQL session store for production scaling

## Frontend Libraries
- **React**: Core frontend framework with hooks and modern patterns
- **Vite**: Fast build tool and development server
- **Wouter**: Lightweight routing solution
- **TanStack Query**: Server state management and caching
- **Radix UI**: Headless, accessible component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library for consistent iconography

## Development Tools
- **TypeScript**: Type safety across the entire stack
- **ESBuild**: Fast JavaScript/TypeScript bundler for production
- **PostCSS**: CSS processing with Tailwind integration
- **Replit Integration**: Development environment optimization

## Utilities
- **clsx & tailwind-merge**: Dynamic className composition
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique ID generation
- **zod**: Runtime type validation and schema definition
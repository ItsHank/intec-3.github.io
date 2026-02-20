# InvenTrack - Inventory Management System

## Overview
Full-stack inventory management system for tracking equipment loans to workers. Built with React frontend + Express backend, served from a single port.

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite, TailwindCSS, Radix UI, shadcn/ui
- **Backend**: Express 5, TypeScript, tsx
- **Database**: PostgreSQL with Drizzle ORM
- **Auth**: JWT-based authentication with bcrypt password hashing

## Project Structure
```
client/          - React frontend (Vite)
  src/
    components/  - UI components
    hooks/       - Custom React hooks
    lib/         - Utility libraries
    pages/       - Page components
server/          - Express backend
  auth.ts        - JWT auth middleware
  db.ts          - Database connection (uses DATABASE_URL)
  index.ts       - Server entry point (port 5000)
  routes.ts      - API routes
  static.ts      - Static file serving (production)
  vite.ts        - Vite dev middleware
shared/          - Shared code (schema, types)
  schema.ts      - Drizzle schema & Zod validators
script/
  build.ts       - Production build script
```

## Scripts
- `npm run dev` - Development server (port 5000)
- `npm run build` - Production build
- `npm run start` - Production start
- `npm run db:push` - Push schema to database

## Environment Variables
- `DATABASE_URL` - PostgreSQL connection string (provided by Replit)
- `JWT_SECRET` - Secret for JWT tokens (has a fallback default)

## Database
Uses Replit's built-in PostgreSQL. Schema managed via Drizzle ORM with `drizzle-kit push`.

## Recent Changes
- 2026-02-19: Imported from GitHub, configured for Replit environment
  - Updated db.ts to use DATABASE_URL instead of hardcoded connection string
  - Added allowedHosts to Vite config for Replit proxy compatibility
  - Pushed database schema to Replit PostgreSQL

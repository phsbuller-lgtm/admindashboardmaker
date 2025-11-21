# Dr Abdul PHS LLC Admin Dashboard

## Overview

Dr Abdul PHS LLC is a full-stack web application serving as both a public-facing website and an administrative dashboard for managing a Himalayan Pink Salt business. The application showcases products sourced from Pakistan's Khewra Salt Mines, provides information about halotherapy wellness centers, and offers complete business management capabilities including product inventory, customer relationships, order processing, and content management.

The platform targets both B2C and B2B customers, with a focus on ethical trade, sustainability, and wellness innovation in the natural salt products industry.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server, providing fast HMR and optimized production builds
- Wouter for lightweight client-side routing (separate routes for public pages and admin dashboard)

**UI Component System:**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Material Design principles combined with Linear-inspired aesthetics for admin dashboard
- Design system emphasizes data clarity, consistent interactions, and professional polish

**State Management:**
- TanStack Query (React Query) for server state management, data fetching, and caching
- React hooks for local component state
- Custom query client configuration with optimized refetch behavior

**Styling Approach:**
- CSS variables for theming (light/dark mode support)
- Custom color system with semantic naming (primary, secondary, muted, accent, destructive)
- Consistent spacing primitives using Tailwind's scale (units of 2, 4, 6, 8)
- Component-level elevation and shadow system for visual hierarchy

**Route Structure:**
- Public routes: Home, About, Team, Products, Halotherapy, Contact
- Admin routes: Dashboard, Products, Customers, Orders, Content, Settings
- Dual router system separating public and authenticated experiences

### Backend Architecture

**Runtime & Framework:**
- Node.js with Express.js for HTTP server
- TypeScript with ES modules throughout the entire stack
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)

**Development vs Production:**
- Development mode integrates Vite middleware for HMR and dynamic client serving
- Production mode serves pre-built static assets from disk
- Custom logging middleware for API request monitoring and performance tracking

**API Design:**
- RESTful API endpoints following resource-based conventions (`/api/products`, `/api/customers`, `/api/orders`, etc.)
- Request validation using Zod schemas derived from Drizzle ORM schema definitions
- Centralized error handling with appropriate HTTP status codes
- Raw body preservation for webhook integrations

**Data Access Layer:**
- Storage abstraction pattern (`IStorage` interface) for database operations
- All database interactions centralized in `server/storage.ts`
- Business logic separated from routing concerns

### Data Storage

**Database:**
- PostgreSQL as the primary relational database
- Neon serverless PostgreSQL for cloud deployment with WebSocket support
- Connection pooling for efficient resource management

**ORM & Schema Management:**
- Drizzle ORM for type-safe database queries and schema definitions
- Schema-first approach with TypeScript types generated from Drizzle schemas
- Drizzle Kit for migrations and schema synchronization
- Drizzle Zod integration for automatic validation schema generation

**Database Schema:**
- **users**: Authentication and user management (username/password)
- **products**: Product catalog with categories, pricing, stock, images, and features
- **customers**: Customer database with contact info and business type (B2C/B2B)
- **orders**: Order records linking customers to products with status tracking
- **teamMembers**: Team member profiles with bios and leadership messages
- **content**: Dynamic content management for website copy
- **contactSubmissions**: Contact form submissions from public website
- **settings**: Application configuration and preferences

All tables use UUID primary keys generated via PostgreSQL's `gen_random_uuid()` function.

### Authentication & Authorization

**Current Implementation:**
- User authentication schema in place (username/password in `users` table)
- Session-based authentication prepared but not fully implemented in routes
- Express session configuration ready with `connect-pg-simple` for PostgreSQL session storage

**Security Considerations:**
- Credentials included in requests for session management
- CORS and session configuration prepared for production deployment
- Admin routes intended to be protected (implementation pending)

### External Dependencies

**UI Component Libraries:**
- Radix UI: Comprehensive set of accessible, unstyled component primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, label, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, toggle, tooltip)
- cmdk: Command palette component for keyboard-driven navigation
- Recharts: Chart library for dashboard data visualization (BarChart, LineChart)
- react-day-picker: Calendar and date selection components
- embla-carousel-react: Carousel/slider component
- vaul: Drawer component for mobile interfaces
- input-otp: OTP input component

**Styling & Design:**
- Tailwind CSS with PostCSS and Autoprefixer
- class-variance-authority: Type-safe variant management for components
- clsx & tailwind-merge: Utility for conditional class name composition
- Google Fonts: Inter (primary), JetBrains Mono (monospace), DM Sans, Geist Mono, Architects Daughter, Fira Code

**Form Management:**
- React Hook Form: Form state management and validation
- @hookform/resolvers: Integration between React Hook Form and Zod schemas

**Data Fetching & State:**
- @tanstack/react-query: Server state management with automatic caching and refetching
- date-fns: Date manipulation and formatting utilities

**Database & ORM:**
- @neondatabase/serverless: Neon PostgreSQL client with WebSocket support
- drizzle-orm: Type-safe ORM for database queries
- drizzle-zod: Schema validation integration
- ws: WebSocket library for Neon database connections

**Development Tools:**
- tsx: TypeScript execution for development server
- esbuild: JavaScript bundler for production builds
- @replit/vite-plugin-runtime-error-modal: Error overlay for development
- @replit/vite-plugin-cartographer: Replit-specific development tooling
- @replit/vite-plugin-dev-banner: Development environment indicator

**Utilities:**
- nanoid: Unique ID generation
- memoizee: Function memoization for performance optimization
- Zod: Runtime type validation and schema definition

**Asset Management:**
- Generated images stored in `/attached_assets/generated_images/` directory
- Company logo and product images served as static assets
- Vite alias configuration for convenient asset imports (`@assets`)
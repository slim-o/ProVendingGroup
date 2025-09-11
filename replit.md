# Pro Vending Group - Smart Vending Solutions

## Overview

Pro Vending Group is a modern web application for a vending machine company that provides automated retail solutions including smart vending machines, micro markets, and smart fridges for workplaces. The application serves as a marketing website with waitlist signup functionality, contact forms, and a content management system for administrators.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built with React 18 using TypeScript and follows a component-based architecture:

- **Framework**: React with TypeScript for type safety
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

The application uses a modern UI design system with:
- Radix UI primitives for accessible components
- Custom color scheme based on blue and orange branding
- Responsive design optimized for mobile and desktop
- Image optimization with lazy loading

### Backend Architecture
The backend follows a REST API pattern built with Express.js:

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for HTTP server and routing
- **API Design**: RESTful endpoints for waitlist submissions, contact forms, and CMS operations
- **Middleware**: CORS handling, JSON parsing, and request logging
- **Error Handling**: Centralized error handling with proper HTTP status codes

Key API endpoints:
- `POST /api/waitlist` - Waitlist form submissions
- `POST /api/contact` - Contact form submissions
- `GET/POST/PUT/DELETE /api/cms` - Content management operations

### Data Storage Solutions
The application uses a dual storage approach:

- **Primary Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Fallback Storage**: In-memory storage for development and testing
- **Schema Management**: Drizzle Kit for database migrations and schema changes

Database schemas include:
- `waitlist_submissions` - Customer waitlist signups with optional company/location info
- `contact_submissions` - Customer inquiries with callback preferences
- `cms_content` - Editable website content for administrators

### Authentication and Authorization
Simple token-based authentication system:

- **Admin Authentication**: Bearer token authentication using environment variables
- **Session Management**: Stateless authentication for admin operations
- **Access Control**: Protected admin routes for CMS and dashboard access

### External Dependencies

#### Third-Party Services
- **SendGrid**: Email service for automated notifications to administrators
- **Unsplash**: Image hosting and optimization for high-quality visuals
- **Google Fonts**: Inter font family for consistent typography

#### Development Tools
- **Replit Integration**: Specialized plugins for Replit development environment
- **Analytics**: Custom analytics tracking system with localStorage persistence
- **Error Monitoring**: Runtime error overlay for development debugging

#### UI/UX Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **Lucide React**: Modern icon library
- **Class Variance Authority**: Type-safe component variant management
- **TailwindCSS**: Utility-first CSS framework

The architecture emphasizes type safety, performance, and maintainability while providing a smooth user experience for both customers and administrators. The system is designed to handle form submissions gracefully even when external services are unavailable, ensuring business continuity.
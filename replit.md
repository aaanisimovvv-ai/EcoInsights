# TreeLLM - Urban Tree Monitoring Portal

## Overview

TreeLLM is a comprehensive urban tree monitoring and community engagement platform that combines AI-powered tree analysis with gamified environmental challenges. The application allows users to upload photos of trees for species identification and health assessment, participate in eco-challenges, interact with an AI assistant for tree care advice, and explore interactive maps showing urban forestry data. The platform emphasizes community building through user progression systems, badges, and collaborative environmental initiatives.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React + TypeScript SPA**: Built with Vite for fast development and optimized builds
- **Component Library**: Radix UI primitives with shadcn/ui styling for consistent, accessible components
- **Styling**: Tailwind CSS with custom design system focused on eco-friendly green color palette
- **State Management**: TanStack Query for server state management with optimistic updates
- **Routing**: Wouter for lightweight client-side routing
- **Responsive Design**: Mobile-first approach with dedicated bottom navigation for mobile devices

### Backend Architecture
- **Express.js API**: RESTful API server with TypeScript
- **Database Layer**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: Express sessions with PostgreSQL session store
- **File Storage**: Multer for handling photo uploads
- **AI Integration**: GigaChat API service for tree species identification and health analysis

### Design System
- **Color Scheme**: Green-focused palette (Primary: hsl 151 65% 42%, Forest: hsl 151 65% 30%)
- **Status Colors**: Health-based color coding (healthy=green, warning=yellow, danger=red, info=blue)
- **Typography**: Inter/Roboto fonts with accessibility-compliant contrast ratios
- **Layout**: Tailwind spacing units with consistent 12-16px border radius

### Data Models
- **Users**: Authentication, gamification (XP, levels), roles (user/admin/moderator)
- **Trees**: Location data, species info, health status, public/private visibility
- **Tree Photos**: Image uploads with AI analysis linking, tagging system
- **AI Analysis**: Species identification results, health assessments, recommendations
- **Challenges**: Gamified environmental tasks with categories, difficulty levels, progress tracking
- **Chat Messages**: AI assistant conversation history

### Authentication & Authorization
- **Session-based Authentication**: Secure session management with PostgreSQL storage
- **Role-based Access Control**: User, moderator, and admin roles with different permissions
- **Admin Features**: Content moderation panel for photo submissions and AI analysis reviews

## External Dependencies

### Core Technologies
- **Database**: PostgreSQL via Neon serverless with connection pooling
- **AI Service**: GigaChat API for image analysis and tree identification
- **UI Components**: Radix UI primitives for accessibility and consistent behavior
- **Form Handling**: React Hook Form with Zod validation schemas
- **Date Utilities**: date-fns for date manipulation and formatting

### Development Tools
- **Build System**: Vite with TypeScript support and development server
- **Database Migration**: Drizzle Kit for schema management and migrations
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Asset Management**: Local asset storage with organized directory structure

### Infrastructure Dependencies
- **Runtime Environment**: Node.js with ES modules
- **WebSocket Support**: Enhanced database connections via WebSocket constructor
- **Session Storage**: connect-pg-simple for PostgreSQL session persistence
- **Development Plugins**: Replit-specific plugins for enhanced development experience
# StorkForce AI Social Media Growth Agent

## Overview

StorkForce AI is an advanced autonomous social media growth agent designed specifically for recruitment agencies focusing on Caribbean remote work outsourcing. The system combines intelligent content generation, performance analytics, and automated campaign orchestration to drive lead generation for both clients (businesses seeking talent) and candidates (Caribbean professionals seeking remote work). The application leverages cutting-edge AI technology with real-time data integration to create platform-optimized content that emphasizes key value propositions like EST timezone alignment, 40-60% cost savings, and Caribbean hospitality advantages.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application is built using React with TypeScript and follows a modern component-based architecture. The UI leverages shadcn/ui components with Radix UI primitives for accessibility and consistency. TailwindCSS provides utility-first styling with a custom design system featuring quantum-inspired color schemes and glass morphism effects. The application uses Vite as the build tool with hot module replacement for development efficiency.

Key architectural decisions:
- **Component Organization**: Modular components are organized by feature areas (dashboard, content generation, analytics, automation)
- **State Management**: TanStack Query handles server state management with automatic caching and background refetching
- **Real-time Updates**: WebSocket integration provides live updates for campaign metrics and AI agent status
- **Responsive Design**: Mobile-first approach with progressive enhancement for larger screens

### Backend Architecture
The server follows a Node.js Express architecture with TypeScript, implementing a RESTful API design pattern. The system is structured around service-oriented architecture with specialized modules for different AI agent capabilities.

Core architectural components:
- **Content Generation Service**: Integrates with OpenAI GPT-5 for intelligent content creation with brand-specific prompts
- **Performance Analytics Engine**: Processes real-time social media metrics and generates insights
- **Automation Engine**: Manages workflow triggers and content scheduling across platforms
- **Social Media Integration Layer**: Handles publishing to LinkedIn, Instagram, Facebook, Twitter, and TikTok

### Database Design
The system uses PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The schema supports multi-tenant architecture with comprehensive relationship modeling.

Database architecture highlights:
- **Campaign Management**: Hierarchical structure supporting multiple campaigns per user with platform-specific configurations
- **Content Lifecycle**: Tracks content from generation through publishing with performance metrics
- **A/B Testing Framework**: Structured testing capabilities with statistical significance tracking
- **Analytics Aggregation**: Time-series data collection for performance trending and optimization insights

### AI Integration Architecture
The AI layer implements a multi-tiered intelligence system combining strategic, platform, and brand intelligence. The system processes Caribbean recruitment industry context, platform-specific algorithm preferences, and StorkForce brand messaging to generate highly targeted content.

Intelligence layer design:
- **Strategic Intelligence**: Understands recruitment industry dynamics and applies proven growth frameworks
- **Platform Intelligence**: Maintains current knowledge of social media algorithm preferences and best practices
- **Brand Intelligence**: Processes company insights to maintain consistent messaging and value proposition emphasis

## External Dependencies

### AI and Machine Learning Services
- **OpenAI GPT-5**: Primary content generation engine with custom prompting for recruitment industry context
- **Research APIs**: Integration capabilities for SerpAPI and Google Programmable Search for real-time market intelligence

### Database and Infrastructure
- **Neon Database**: PostgreSQL hosting with serverless scaling capabilities
- **Drizzle ORM**: Type-safe database operations with migration management

### Social Media Platform APIs
- **LinkedIn API**: Professional network content publishing and lead generation
- **Meta Business API**: Instagram and Facebook content management and advertising
- **Twitter API**: Real-time engagement and thought leadership content distribution
- **TikTok Business API**: Short-form video content optimization for younger demographics

### Development and Deployment Tools
- **Vite**: Frontend build tooling with hot module replacement and optimization
- **TanStack Query**: Server state management with intelligent caching strategies
- **WebSocket Integration**: Real-time communication for live dashboard updates
- **SendGrid**: Email automation for lead nurturing and client communication

### UI and Design Libraries
- **Radix UI**: Accessible component primitives for consistent user experience
- **Tailwind CSS**: Utility-first styling with custom design system implementation
- **Lucide React**: Comprehensive icon library for professional interface design
# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server (default port 3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Testing
- After creating new pages/components, test them by running the dev server and validating functionality
- Fix any errors found during testing before considering tasks complete

## Architecture Overview

This is a Next.js 14 application built for Raz Empire, a workflow automation platform. The project uses:

### Tech Stack
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with shadcn/ui components
- **TypeScript**: Full TypeScript support
- **Fonts**: Geist Sans/Mono and Google Fonts (Space Grotesk, DM Sans)
- **Analytics**: Vercel Analytics
- **UI Components**: shadcn/ui with Radix UI primitives

### Project Structure
- `app/` - Next.js App Router pages and API routes
  - `api/orders/` - Order processing API
  - `layout.tsx` - Root layout with font configuration
  - `page.tsx` - Landing page component
- `components/` - React components
  - `ui/` - shadcn/ui components
  - `theme-provider.tsx` - Theme provider component
- `lib/` - Utility functions
- `hooks/` - Custom React hooks
- `styles/` - Global styles

### Key Configuration
- **Path aliases**: `@/*` maps to project root
- **shadcn/ui**: Configured with New York style, neutral base color, CSS variables enabled
- **Component aliases**: `@/components`, `@/lib/utils`, `@/components/ui`, etc.
- **Icon library**: Lucide React

### Development Workflow
- Always validate changes by running the dev server
- Test new pages, components, and links thoroughly
- Fix any errors before completion
- Document significant changes

### Deployment
- Project syncs with v0.app deployments
- Live deployment managed through Vercel
- Changes from v0.app are automatically pushed to this repository
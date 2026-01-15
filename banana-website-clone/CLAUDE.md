# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

```bash
# Development server
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint
```

## Project Overview

This is a Next.js 16 landing page for "Nano Banana" - an AI image editor SaaS product. The project was generated using v0.app and uses the shadcn/ui component library.

**Tech Stack:**
- Next.js 16 with App Router (React 19)
- TypeScript
- Tailwind CSS v4 with CSS variables for theming
- shadcn/ui components (New York style, neutral base color)
- Radix UI primitives
- next-themes for dark mode support

**Package Manager:** pnpm

## Architecture

### Path Alias Configuration
The `@/*` alias maps to the project root (configured in `tsconfig.json`). Import paths:
- `@/components` - React components
- `@/lib/utils` - Utility functions (cn helper for class merging)
- `@/hooks` - Custom React hooks
- `@/components/ui` - shadcn/ui primitive components

### Component Structure
The main page (`app/page.tsx`) is composed of sectional components:
- `Header` - Site navigation
- `HeroSection` - Main hero/CTA area
- `EditorSection` - Editor demo/feature showcase
- `FeaturesSection` - Key features grid
- `ShowcaseSection` - Example/gallery section
- `TestimonialsSection` - User testimonials
- `FAQSection` - Accordion-style FAQ
- `Footer` - Site footer

### Theme System
- CSS variables defined in `app/globals.css` using OKLCH color space
- Dark mode uses `.dark` class (applied via next-themes ThemeProvider)
- Components use semantic color tokens (`--background`, `--foreground`, `--primary`, etc.)

## Important Configuration Notes

- TypeScript build errors are ignored in `next.config.mjs` (`ignoreBuildErrors: true`)
- Images are unoptimized (`unoptimized: true`)
- The project uses Tailwind CSS v4 with the new `@import "tailwindcss"` syntax
- Custom variant `dark` is defined for dark mode styling

---
description: Repository Information Overview
alwaysApply: true
---

# GST & Tax Pro Website Information

## Summary

A professional website for a GST and tax consulting service built with Next.js and React. The site includes pages for services, pricing, team information, careers, blog, and contact details. It uses a modern UI component library based on shadcn/ui with Tailwind CSS for styling.

## Structure

- **app/**: Next.js App Router pages and layouts
- **components/**: React components organized by feature and page
- **hooks/**: Custom React hooks
- **lib/**: Utility functions and shared code
- **public/**: Static assets like images and manifest files
- **styles/**: Global CSS styles

## Language & Runtime

**Language**: TypeScript
**Version**: TypeScript 5.x
**Framework**: Next.js 15.2.4
**React Version**: React 19
**Build System**: Next.js build system
**Package Manager**: npm/pnpm (both package-lock.json and pnpm-lock.yaml present)

## Dependencies

**Main Dependencies**:

- Next.js 15.2.4 (React framework)
- React 19 (UI library)
- Radix UI components (accessible UI primitives)
- Tailwind CSS 4.1.9 (utility-first CSS framework)
- Framer Motion (animation library)
- Zod 3.25.67 (schema validation)
- React Hook Form 7.60.0 (form handling)
- Sonner 1.7.4 (toast notifications)
- Lenis (smooth scrolling)
- Embla Carousel 8.5.1 (carousel component)
- Recharts 2.15.4 (charting library)

**Development Dependencies**:

- TypeScript 5.x
- PostCSS 8.5
- Tailwind CSS 4.1.9
- @tailwindcss/postcss 4.1.9

## Build & Installation

```bash
# Install dependencies
npm install
# or
pnpm install

# Development server
npm run dev
# or
pnpm dev

# Production build
npm run build
# or
pnpm build

# Start production server
npm start
# or
pnpm start
```

## Testing

No dedicated testing framework or configuration files were found in the repository.

## Main Files & Resources

**Entry Points**:

- app/layout.tsx: Root layout component
- app/page.tsx: Homepage component
- app/[section]/page.tsx: Section-specific pages

**Configuration Files**:

- next.config.mjs: Next.js configuration
- tsconfig.json: TypeScript configuration
- postcss.config.mjs: PostCSS configuration
- components.json: UI component configuration (shadcn/ui)

**Key Components**:

- components/navbar.tsx: Site navigation
- components/footer.tsx: Site footer
- components/sections/: Page section components
- components/ui/: Reusable UI components

---
inclusion: always
---

# Haunted Portfolio - Coding Standards

## Project Context
This is a Halloween-themed portfolio website for the Kiroween hackathon. The focus is on creating a visually stunning, spooky UI that's polished and unforgettable.

## Tech Stack
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- Framer Motion for animations
- Howler.js for sound effects

## Code Style

### TypeScript
- Use strict TypeScript with proper typing
- Prefer interfaces over types for component props
- Use `React.FC` sparingly, prefer explicit return types

### Components
- One component per file
- Use named exports
- Props interface named `{ComponentName}Props`
- Keep components focused and composable

### Animations
- Use Framer Motion for all animations
- Respect `prefers-reduced-motion` media query
- Keep animations smooth (use `transform` and `opacity`)
- Use custom easing for organic, creepy movement

### Styling
- Use Tailwind utility classes
- Custom CSS only for complex animations
- Follow the spooky color palette defined in design.md

## File Naming
- Components: PascalCase (e.g., `GhostCursor.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useMousePosition.ts`)
- Utils: camelCase (e.g., `helpers.ts`)

## Performance
- Lazy load heavy components
- Use `useMemo` and `useCallback` appropriately
- Optimize particle systems for mobile
- Keep bundle size minimal

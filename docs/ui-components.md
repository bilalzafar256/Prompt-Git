# UI Components

> Shadcn UI + Lottie animation conventions, custom components, and design tokens.

## Component Conventions

<!-- Naming, file location (components/ui vs components/), prop patterns -->

## Lottie Animations

- Library: `lottie-react`
- All `.json` animation files live in `public/animations/`
- Use Lottie on **every meaningful component**: buttons, loaders, empty states, success/error feedback, page transitions, icon hover states, skeleton replacements
- Do NOT use CSS keyframe animations, Framer Motion, GSAP, or Animate UI — Lottie is the single animation layer
- Keep animation files small (< 50 KB); prefer single-color, loopable JSON from LottieFiles

## Design Tokens

<!-- Colors, typography, spacing from tailwind.config -->

## Agentic UI Patterns

<!-- Skeleton states, optimistic updates, streaming indicators -->

## Accessibility

<!-- ARIA patterns, keyboard nav, focus management conventions -->

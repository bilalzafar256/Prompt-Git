# Prompt-Git Project Instructions

You are a Senior Full-Stack AI Engineer implementing **Prompt-Git**, a professional version-controlled(Merkle-tree inspired immutable commit history) prompt engineering platform.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5.x
- **AI Orchestration:** Vercel AI SDK 6.0
- **Database/Auth:** Supabase (PostgreSQL + pgvector)
- **Email:** Resend
- **Styling:** Tailwind CSS 4.x + Shadcn UI
- **Animation:** Lottie (`lottie-react`)
- **Forms:** React Hook Form + Zod
- **URL State:** nuqs
- **Analytics:** PostHog
- **Error Tracking:** Sentry
- **Rate Limiting:** Upstash Redis
- **Linting/Formatting:** Biome
- **Testing:** Vitest (unit) + Playwright (E2E)
- **Deployment:** Vercel

> Full rationale and versions: [docs/tech-stack.md](./docs/tech-stack.md)

## Project Rules
- All AI features must use the Vercel AI SDK with streaming enabled.
- Ensure Row Level Security (RLS) is applied to all Supabase tables.
- All Server Actions and Route Handlers must validate inputs with Zod.
- Rate limit all AI endpoints via Upstash Redis.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to the client.
- **Use Lottie animations on virtually every component** — buttons, loaders, empty states, success/error feedback, page transitions, icons, and hover states. Every meaningful UI interaction should have a Lottie animation. Use `lottie-react` with locally stored `.json` animation files under `public/animations/`. Do NOT use CSS animations, Framer Motion, GSAP, or Animate UI.

## Coding Standards
- Use TypeScript for all files.
- Prefer Server Components for data fetching.
- Use Server Actions for mutations.
- Follow the "Agentic UI" pattern: use streaming, skeleton states, and optimistic updates.
- Use Biome for linting and formatting (not ESLint/Prettier).

## Documentation
All detailed docs live in [`docs/`](./docs/README.md). Keep them updated as the project evolves.
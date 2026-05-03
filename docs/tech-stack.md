# Tech Stack

## Core

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| Framework | Next.js (App Router) | 16 | Server Components, Server Actions, streaming |
| Language | TypeScript | 5.x | Type safety across full stack |
| AI Orchestration | Vercel AI SDK | 6.0 | Streaming, tool use, multi-model support |
| Database | Supabase (PostgreSQL) | latest | Managed Postgres + realtime + auth |
| Vector Search | pgvector (via Supabase) | latest | Semantic prompt search |
| Auth | Supabase Auth | latest | OAuth, magic link, JWT, RLS integration |
| Email | Resend | latest | Transactional email |
| Styling | Tailwind CSS | 4.x | Utility-first, fast iteration |
| Component Library | Shadcn UI | latest | Accessible, composable, unstyled base |
| Animation | Lottie (lottie-react) | latest | JSON-based vector animations on every component |
| Deployment | Vercel | — | Edge network, preview deployments, CI/CD |

## Supporting Libraries

| Library | Purpose |
|---------|---------|
| Zod | Schema validation for forms and API payloads |
| React Hook Form | Performant forms with Zod resolver |
| nuqs | Type-safe URL search params |
| date-fns | Date formatting and diffing |
| swr / TanStack Query | Client-side data fetching and caching |
| diff / diff2html | Text diffing for prompt version comparison |
| Highlight.js / Shiki | Syntax highlighting in prompt editor |
| Posthog | Product analytics and feature flags |
| Sentry | Error tracking and performance monitoring |
| Upstash Redis | Rate limiting and caching layer |

## Development

| Tool | Purpose |
|------|---------|
| Biome | Linting + formatting (replaces ESLint + Prettier) |
| Vitest | Unit and integration tests |
| Playwright | End-to-end tests |
| Husky + lint-staged | Pre-commit hooks |
| Storybook | Component development and visual testing |

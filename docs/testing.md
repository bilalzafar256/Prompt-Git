# Testing

> Testing strategy, tooling, and conventions.

## Stack

- **Unit/Integration:** Vitest
- **E2E:** Playwright
- **Component:** Storybook + Vitest browser mode

## Conventions

<!-- File naming: *.test.ts, *.spec.ts -->
<!-- Test data factories, seeding strategy -->
<!-- Mock conventions for Supabase, AI SDK -->

## Running Tests

```bash
# Unit tests
pnpm test

# E2E tests
pnpm test:e2e

# Watch mode
pnpm test:watch
```

## Coverage Targets

<!-- Min coverage thresholds, what must be tested -->

# Security

> Security model, threat surface, RLS design, and API key handling.

## Auth & Authorization

<!-- Supabase RLS as primary enforcement layer -->
<!-- Server-side session validation on all mutations -->

## RLS Design Principles

<!-- Every table must have RLS enabled -->
<!-- Default deny — explicit allow policies only -->

## API Key Management

<!-- How user-provided API keys are stored (encrypted at rest) -->
<!-- Key rotation, revocation -->

## Rate Limiting

<!-- Upstash Redis sliding window, limits per endpoint -->

## Input Validation

<!-- Zod schemas on all Server Actions and Route Handlers -->

## Secrets

<!-- Never log secrets, never expose service role key client-side -->
<!-- .env.local in .gitignore, Vercel env var groups -->

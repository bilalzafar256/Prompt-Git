# Architecture Decision Records

> Key decisions, the options considered, and the rationale chosen.

## Template

```
### ADR-XXX: <Title>
**Date:** YYYY-MM-DD
**Status:** Accepted | Superseded | Deprecated

**Context:** Why this decision was needed.
**Options considered:** What alternatives existed.
**Decision:** What was chosen and why.
**Consequences:** Trade-offs, follow-up work.
```

---

### ADR-001: Vercel AI SDK over raw API calls
**Date:** 2026-05-03
**Status:** Accepted

**Context:** Need a consistent abstraction for streaming AI responses and tool use across multiple model providers.
**Options considered:** Raw `fetch` to Anthropic/OpenAI APIs; LangChain.js; Vercel AI SDK.
**Decision:** Vercel AI SDK 6.0 — first-class Next.js integration, streaming primitives, multi-provider support, and active maintenance.
**Consequences:** Tied to Vercel AI SDK API surface; simplifies streaming but adds a dependency.

---

### ADR-002: Supabase for database and auth
**Date:** 2026-05-03
**Status:** Accepted

**Context:** Need PostgreSQL with pgvector for semantic search, plus auth with RLS enforcement.
**Options considered:** PlanetScale + Clerk; Neon + Auth.js; Supabase.
**Decision:** Supabase — single platform for DB, vector search, auth, and RLS; reduces integration overhead.
**Consequences:** Vendor coupling to Supabase; RLS must be applied to every table.

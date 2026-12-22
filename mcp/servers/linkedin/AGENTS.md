<context-hierarchy>
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
  <parent src="../../../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the @tupynambalucas-dev/mcp-linkedin package context. If you have not read the parent mcp/AGENTS.md and root AGENTS.md in this session, read them first.
  </system-instruction>
</context-hierarchy>

# LinkedIn MCP Server Agent Context (`@tupynambalucas-dev/mcp-linkedin`)

This bounded context encapsulates the lightweight HTTP-first Model Context Protocol server providing live LinkedIn Voyager profile extraction, Guest Jobs API discovery, hiring-post search, and candidate resume catalog management.


## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-linkedin build
pnpm --filter @tupynambalucas-dev/mcp-linkedin typecheck
```

## Directory Layout

- [scripts/launcher.cjs](./scripts/launcher.cjs): Sovereign MCP launcher (`bin: mcp-linkedin`) initializing `$PLUGIN_DATA/resumes/`, loading `.env` in cascade, and running the native HTTP-first `dist/bin.cjs` by default (with opt-in upstream `uvx` fallback).
- [scripts/login.cjs](./scripts/login.cjs): One-time interactive Chrome login helper (`pnpm linkedin:login`) capturing `li_at` + `JSESSIONID` into `$PLUGIN_DATA/session.json`.
- [mcp.json](./mcp.json): Agent Plugins 1.0.0 stdio server configuration.
- [tsup.config.ts](./tsup.config.ts): Declarative `tsup` configuration bundling dependencies (`noExternal`) into a single `dist/bin.cjs` bundle (`src/bin.ts` only, per `plugin-architect`).
- [src/bin.ts](./src/bin.ts): Stdio transport entrypoint executing the MCP server over standard input/output.
- [src/index.ts](./src/index.ts): Fastify Streamable HTTP transport entrypoint serving `/mcp` on port `8080`.
- [src/config.ts](./src/config.ts): Configuration schema via Zod (`LINKEDIN_ENGINE`, `LINKEDIN_DATA_DIR`, `LINKEDIN_RESUMES_DIR`, `LINKEDIN_SESSION_COOKIE`, `LINKEDIN_JSESSIONID`, `LINKEDIN_AUTO_IMPORT_SESSION`, `LINKEDIN_PLAYWRIGHT_BOOTSTRAP`, `FIRECRAWL_API_KEY`).
- [src/clients/linkedin-http.client.ts](./src/clients/linkedin-http.client.ts): Guest Jobs API search/detail client and dual-provider hiring-post discovery (Firecrawl API + DuckDuckGo Lite fallback).
- [src/clients/linkedin-session.resolver.ts](./src/clients/linkedin-session.resolver.ts): 4-tier LinkedIn session resolver (env, `session.json`, CDP, Firefox `cookies.sqlite`, lazy Playwright headless bootstrap) with automatic `li_at` rotation persistence.
- [src/clients/linkedin-playwright-bootstrap.ts](./src/clients/linkedin-playwright-bootstrap.ts): Lazy Playwright persistent profile bootstrap and headless Chrome Voyager fetch (preserves Chrome TLS fingerprint).
- [src/clients/linkedin-voyager.client.ts](./src/clients/linkedin-voyager.client.ts): Live Voyager HTTP profile client with URN reference graph parsing, Dash decorationId fallbacks, skills backfill, and disk/memory caching.
- [src/resumes/resume-manager.ts](./src/resumes/resume-manager.ts): Candidate resume discovery, indexing, and text parsing engine.
- [src/tools/profile.tools.ts](./src/tools/profile.tools.ts): `get_my_profile`, `get_person_profile` - Live Voyager profile extraction with section filtering and cache control.
- [src/tools/job.tools.ts](./src/tools/job.tools.ts): `search_jobs`, `get_job_details`, `search_job_posts`, `search_opportunities_combined`, `dismiss_job` - Dual-source HTTP job discovery and semantic triage.
- [src/tools/resumes.tools.ts](./src/tools/resumes.tools.ts): `list_resumes`, `get_resume_content` - Candidate resume catalog operations.
- [src/tools/conversation.tools.ts](./src/tools/conversation.tools.ts): `connect_with_person`, `send_message`, `reply_to_conversation` - Gated recruiter outreach.
- [README.md](./README.md): Architecture, tools, resumes directory specification, and transport documentation.

## Operational Guardrails

- MUST route all logging to `process.stderr`. Never output debug information to `process.stdout`.
- MUST enforce the No-Direct-Application Invariant (no automated Easy Apply submission) and confirmation gates on `connect_with_person`, `send_message`, and `reply_to_conversation`.
- MUST isolate candidate resume storage and session files strictly within `$PLUGIN_DATA/` (`LINKEDIN_DATA_DIR` / `LINKEDIN_RESUMES_DIR`).

## Required Skills

- **`documentation-researcher`**: Active when researching LinkedIn APIs and MCP schemas.

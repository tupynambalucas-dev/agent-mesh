<context-hierarchy>
  <parent src="../../../AGENTS.md" type="global-rules" />
  <parent src="../../AGENTS.md" type="bounded-context-rules" />
</context-hierarchy>

# LinkedIn MCP Server Agent Context Router (`@tupynambalucas-dev/mcp-linkedin`)

Layer-3 context router for `@tupynambalucas-dev/mcp-linkedin`, the lightweight HTTP-first MCP server providing live LinkedIn Voyager profile extraction, Guest Jobs API discovery, hiring-post search, and candidate resume catalog management.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/mcp-linkedin build
pnpm --filter @tupynambalucas-dev/mcp-linkedin typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Single Self-Contained Bundle**: `tsup` bundles `src/bin.ts` (`noExternal`) into `dist/bin.cjs` (supporting Stdio default and `--http` / `MCP_TRANSPORT=http` on `:8080`).
- **4-Tier Session Resolution**: Resolves LinkedIn `li_at` + `JSESSIONID` across env vars, `$PLUGIN_DATA/session.json`, Chrome CDP, Firefox `cookies.sqlite`, and lazy Playwright headless bootstrap with automatic cookie rotation persistence.
- **No-Direct-Application Invariant**: Automated Easy Apply submission is permanently forbidden; outreach tools require explicit human confirmation.

## Navigation Table

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs** | [`README.md`](./README.md) | Architecture, tools, resumes directory specification, and transports. |
| **Cfg** | **Launchers & Manifest** | [`scripts/launcher.cjs`](./scripts/launcher.cjs), [`scripts/login.cjs`](./scripts/login.cjs), [`mcp.json`](./mcp.json), [`tsup.config.ts`](./tsup.config.ts) | Sovereign launcher, interactive Chrome login (`pnpm linkedin:login`), manifest, and `tsup` config. |
| **Src** | **Transport & Config** | [`src/bin.ts`](./src/bin.ts), [`src/index.ts`](./src/index.ts), [`src/config.ts`](./src/config.ts) | Stdio/HTTP entrypoints and Zod environment schema. |
| **Src** | **HTTP & Voyager Clients** | [`src/clients/linkedin-http.client.ts`](./src/clients/linkedin-http.client.ts), [`src/clients/linkedin-session.resolver.ts`](./src/clients/linkedin-session.resolver.ts), [`src/clients/linkedin-playwright-bootstrap.ts`](./src/clients/linkedin-playwright-bootstrap.ts), [`src/clients/linkedin-voyager.client.ts`](./src/clients/linkedin-voyager.client.ts) | Guest Jobs API, Firecrawl/DDG hiring posts, 4-tier session resolver, and Voyager URN parser. |
| **Src** | **Resumes & Tools** | [`src/resumes/resume-manager.ts`](./src/resumes/resume-manager.ts), [`src/tools/profile.tools.ts`](./src/tools/profile.tools.ts), [`src/tools/job.tools.ts`](./src/tools/job.tools.ts), [`src/tools/resumes.tools.ts`](./src/tools/resumes.tools.ts), [`src/tools/conversation.tools.ts`](./src/tools/conversation.tools.ts) | Resume parser and MCP tool handlers for profile, jobs, resumes, and outreach. |

## Operational & Security Guardrails

- **Stdio Stream Purity**: Route all diagnostic logs to `process.stderr`; never write debug output to `process.stdout`.
- **Human-in-the-Loop Outreach**: Enforce confirmation gates on `connect_with_person`, `send_message`, and `reply_to_conversation`; never automate Easy Apply submission.
- **Data Isolation**: Isolate candidate resumes and session cookies strictly within `$PLUGIN_DATA/` (`LINKEDIN_DATA_DIR` / `LINKEDIN_RESUMES_DIR`); never log `li_at` or `JSESSIONID`.

## Required Skills

- **Profile**: `linkedin-job-operator`, `linkedin-job-researcher`, `linkedin-profile-architect`, `linkedin-outreach-operator`.

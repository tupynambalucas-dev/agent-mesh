---
name: pnpm-workspace-architect
description: "Designs AI-driven DDD Bounded Context monorepos with pnpm catalogs, Turborepo pipelines, shared/core vs domain core, and modular Release Please changelogs."
---

# pnpm Workspace & Bounded Context Monorepo Architect (`pnpm-workspace-architect`)

Governs AI-driven Bounded Context monorepo topology anchored on organizational principles (`ddd-fsd`, `solid`, `ssot`, `inherited-configuration`), pnpm strict catalogs, Turborepo Internal Packages, and modular Release Please changelogs.

## 1. Core Architectural Invariants
1. **DDD Concept Polysemy & Core First Design (`ssot` + `ddd-fsd`)**:
   - Declare domain schemas, constants, and Zod v4 `.strict()` contracts first inside each Bounded Context's zero-I/O Shared Kernel (`@<scope>/<context>-core`).
   - Place ONLY truly domain-agnostic primitives (Web Crypto HMAC, secret redaction, emoji stripping, standard health/error envelopes) inside `shared/core` (`@<scope>/shared-core`). NEVER merge domain models across Bounded Contexts or create a root catch-all `utils/`.
   - Expose ISP subpath exports (`package.json` `exports`: `"."`, `"./<capability>"`) on compiled internal packages (`tsc -b`, `workspace:*`).
2. **SOLID Boundaries & ACL Isolation (`solid`)**:
   - Isolate external vendor protocols inside `src/acl/<vendor>/` and organize business capabilities in Vertical Slices (`src/modules/<slice>/`).
   - Enforce unidirectional imports (`Features -> Domains -> Shared`; zero upward/circular imports) via root ESLint `no-restricted-imports` and `import-x/no-cycle`.
3. **Inherited Configuration & Zero Raw Versions (`inherited-configuration`)**:
   - Enforce `catalogMode: 'strict'` in `pnpm-workspace.yaml`; consume shared dependencies exclusively via `catalog:` or `catalog:<stack>`.
   - Extend root `tsconfig.base.json`, Flat ESLint, Prettier, and Solution-Style `tsconfig.json` `references` (no `tsconfig.build.json`).
   - Define `build` (`^build`), `typecheck` (`^build`, `^typecheck`), `lint`, and `test` (`^build`) in root `turbo.json`.
4. **Deterministic DDD + DNS Naming & 3-Layer Ceiling**:
   - Root: `@<scope>/<repo-slug>`; Plugins: `@<scope>/plugin-<slug>`; MCPs: `@<scope>/mcp-<slug>`; Generic Kernel: `@<scope>/shared-core`; Context Core: `@<scope>/<context>-core`; Deployables: `@<scope>/<context>-<capability>`.
   - Cloudflare Workers/Pages dual-map to DNS-safe `<brand>-<context>-<capability>` (`[a-z0-9-]`, `<= 45` chars target, `<= 63` max).
   - Cap `AGENTS.md` routers at Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Executable Package); never nest Layer-4 workspaces.
5. **100% Modular `CHANGELOG.md` Parity**:
   - Every package matched by `pnpm-workspace.yaml` in Release Please repos MUST be registered in `release-please-config.json` (`"plugins": ["node-workspace"]`) and `.release-please-manifest.json` with an atomic `CHANGELOG.md`.

## 2. Verification
- Run `pnpm install --frozen-lockfile` and `pnpm turbo run typecheck build test` to confirm workspace graph, project references, and release-please parity.

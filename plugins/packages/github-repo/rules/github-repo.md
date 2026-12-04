---
trigger: model_decision
description: "Apply when auditing or scaffolding repository governance, READMEs, monorepo configs, TSConfig, or mani.yaml."
---

# GitHub Repository Infrastructure Rules

1. **Mandatory Local `CODEOWNERS`**: Every repo MUST define `.github/CODEOWNERS` mapping `*` to `@tupynambalucas-dev/core-maintainers`.
2. **Anti-Shadowing**: Do not add local `.github/ISSUE_TEMPLATE/` unless bespoke; inherit organization templates from `tupynambalucas-dev/.github`.
3. **README & AGENTS Co-existence**: Every Layer 1-3 `AGENTS.md` requires a sibling `README.md` with canonical `# <Title> (\`<identifier>\`)`, numbered `##` sections, recursive navigation, and verified relative links. Never add `AGENTS.md` or boilerplate `README.md` at Layer 4+.
4. **Monorepo & DDD Naming Standards**: Consume shared dependencies strictly via pnpm catalogs (`catalog:`), use Solution-Style TypeScript Project References (no legacy `tsconfig.build.json`), decompose Layer-3 workspaces by Business Capability (not vendor name), and follow `@<scope>/[<discriminator>-][<context>-]<capability>` in `package.json` (dual-mapped to DNS-safe `<brand>-<context>-<capability>` for Cloudflare Workers/Pages).
5. **Mani Orchestration**: Set `sync_gitignore: false` in `mani.yaml` and pair with `.ignore`/`.rgignore` negations (`!<repo>/`, `!<repo>/**`).

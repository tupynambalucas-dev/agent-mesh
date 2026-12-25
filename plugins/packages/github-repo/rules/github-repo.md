---
trigger: model_decision
description: "Apply when auditing or scaffolding repository governance, READMEs, monorepo configs, TSConfig, mani.yaml, or .code-workspace files."
---

# GitHub Repository Infrastructure Rules

1. **Mandatory Local `CODEOWNERS`**: Every repo MUST define `.github/CODEOWNERS` mapping `*` to `@tupynambalucas-dev/core-maintainers`.
2. **Anti-Shadowing**: Do not add local `.github/ISSUE_TEMPLATE/` unless bespoke; inherit organization templates from `tupynambalucas-dev/.github`.
3. **README & AGENTS Co-existence**: Every Layer 1-3 `AGENTS.md` requires a sibling `README.md` with canonical `# <Title> (\`<identifier>\`)`, numbered `##` sections, recursive navigation, and verified relative links. Never add `AGENTS.md` or boilerplate `README.md` at Layer 4+.
4. **Monorepo & DDD Naming Standards**: Enforce `catalogMode: 'strict'` (`catalog:`), Solution-Style TypeScript Project References (no `tsconfig.build.json`), root Inherited Configuration (`tsconfig.base.json`, ESLint, Prettier, `turbo.json` with `build`/`typecheck`/`lint`/`test`), `shared/core` strictly for domain-agnostic primitives (preserving per-context `*/core` for Concept Polysemy), `@<scope>/[<discriminator>-][<context>-]<capability>` naming (dual-mapped to DNS-safe `<brand>-<context>-<capability>` for Cloudflare Workers/Pages), and 100% parity between `pnpm-workspace.yaml` and `release-please-config.json` modular `CHANGELOG.md` entries.
5. **Mani Orchestration & Origin Sync**: Set `sync_gitignore: false` in `mani.yaml` and pair with `.ignore`/`.rgignore` negations (`!<repo>/`, `!<repo>/**`). Whenever remote `origin` files change across repositories (PR merges, Dependabot/Release Please updates, or `mani.yaml` changes), run `mani run fetch` + `mani run pull` (and `mani sync` when `mani.yaml` adds/changes repos) to keep all sovereign working trees synchronized.
6. **Multi-Root Workspace Parity**: Whenever a repository is created, renamed, or moved, update all applicable `.code-workspace` files (`tupynambalucas-dev-all.code-workspace` and scoped workspace) using canonical tier prefixes (`[GOV]`, `[CORE]`, `[ECO]`, `[USER]`), relative forward-slash paths, and `files.exclude` deduplication.

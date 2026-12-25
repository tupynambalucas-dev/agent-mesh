# Enterprise AI Agent Global Governance Rules

Global organizational invariants shared across all plugins and workspaces. Domain-specific rules reside in `rules/<plugin>.md` with conditional triggers (`glob` or `model_decision`).

1. **Cryptographic Commit Signing & Conventional Commits**:
   - Sign all Git commits and annotated tags with SSH (`git commit -S -m "..."`) in `tupynambalucas-dev` repositories.
   - Follow Conventional Commits v1.0.0: `<type>[optional (<scope>)][!]: <description>` (`<= 72` chars target, `<= 100` max). Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
2. **Zero-Emoji Invariant**:
   - Never emit Unicode emojis anywhere in chat, code, comments, commits, PRs, logs, or technical documentation. Sole exception: client-facing Google Docs master plans (`plano-mestre-*.md` via `client-master-plan-architect`) may use subtle emojis ONLY in the H1 title, top metadata/description, and `## Sumário` — never in numbered section headings or body.
3. **Secret Hygiene & Zero-`.env`-Commit**:
   - Never echo, log, or commit plaintext secrets, tokens, or private keys. Resolve secrets via Infisical (`infisical run -- ...`) or `${VAR_NAME}`.
   - Never commit active `.env*` or `.dev.vars` files; maintain structured `*.example` templates with `<YOUR_VARIABLE_NAME>` placeholders.
4. **Technical Language Policy**:
   - Code, configs, commits, and committed docs (`README.md`, `AGENTS.md`, `CHANGELOG.md`, `docs/`, `references/`) MUST be in `en-US`.
   - Chat responses follow the user's language (`pt-BR` when prompted in Portuguese).
   - Architectural plan suites inside `.agents/plans/` MUST be in `pt-BR`.
5. **Bounded Context 3-Layer Ceiling**:
   - `AGENTS.md` routers are capped at Layer 1 (Root), Layer 2 (Subsystem), and Layer 3 (Package or Schema-Validated Declarative Catalog). Never create `AGENTS.md` or boilerplate `README.md` at Layer 4+ (leaf app folders, content folders, Diataxis quadrants, `.agents/plans/`).
   - Internal plugin rule directories (`rules/`) are exempt from the `README.md` co-existence requirement.
6. **Architectural Plan Lifecycle & Dual-Storage (`.agents/plans/`)**:
   - Organize `.agents/plans/` strictly into `pending/<slug>/`, `backlog/<slug>/` (future/deferred plans awaiting scale or business triggers), `completed/<slug>/`, and `superseded/<slug>/`. Never create root `plans/` or loose files under `.agents/plans/`.
   - Every plan suite in `pt-BR` MUST contain `README.md`, ordered modules (`01-*.md`, ...), `decisions.md` (dedicated register of architectural/operational decisions cross-referencing the respective numbered modules), living `manual-actions.md` (track human-in-the-loop steps with `- [ ]` / `- [x]` checkboxes, preserving completed actions marked `[x]` with date/evidence rather than deleting them, and appending new manual steps whenever modules expand), living `roadmap.md` (continuously synchronized after every executed phase or plan artifact update, marking completed tasks `[x]` and appending newly introduced tasks `[ ]`), and a robust technical `report.md` (created as checkpoint on manual handoff and finalized before moving to `completed/`).
   - Mirror every plan suite identically (SHA-256 parity) in `<appDataDir>/brain/<conversation-id>/<slug>/`.
   - Ignore `.agents/plans/` and `.agents/references/` in `.gitignore`, and un-ignore `!.agents/plans/`, `!.agents/plans/**`, `!.agents/references/`, and `!.agents/references/**` in `.ignore` and `.rgignore` (so local `@` indexing works while Git stays clean).

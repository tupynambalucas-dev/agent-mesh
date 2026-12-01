---
name: rule-architect
description: "Authors token-efficient plugin rules (atelier rules/AGENTS.md vs domain rules/<plugin>.md with glob/model_decision triggers)."
---

# Rule Architect (`rule-architect`)

Governs token-efficient rule authoring across Google Antigravity and Claude Code, preventing `always_on` context bloat and cross-plugin duplication.

## 1. Critical Filename Invariant (`AGENTS.md` vs `<plugin>.md`)
Per official Antigravity documentation (`antigravity.google/docs/rules/`), files named `AGENTS.md` or `GEMINI.md` **ignore YAML frontmatter** and are always injected unconditionally (`always_on`).
- **Global Rules (`atelier/rules/AGENTS.md` ONLY)**: Single Source of Truth for cross-cutting organizational invariants (SSH signing, Conventional Commits, Zero-Emoji, Secret Hygiene, Language Policy, 3-Layer Ceiling, `.agents/plans/` lifecycle). No frontmatter; keep `<= 1,200` tokens.
- **Domain Plugin Rules (`plugins/packages/<plugin>/rules/<plugin>.md`)**: ALL other plugins MUST name their rule file `rules/<plugin>.md` (NEVER `rules/AGENTS.md`) and declare conditional YAML frontmatter.

## 2. Conditional Trigger Modes (Zero Unnecessary Always-On Cost)
1. **File-Bounded Domains (`trigger: glob`)**:
   ```yaml
   ---
   trigger: glob
   globs: "wrangler.*, cloudflare.config.ts, **/workers/**"
   description: "Cloudflare Workers, bindings, CLI selection, and API token guardrails."
   ---
   ```
   *(Antigravity uses comma-separated `globs:` string; Claude Code `.claude/rules/*.md` uses `paths:` YAML array.)*
2. **Intent-Driven Domains (`trigger: model_decision`)**:
   ```yaml
   ---
   trigger: model_decision
   description: "Apply when designing, querying, mutating, or automating Google AppSheet apps or Studio UI."
   ---
   ```
   Keep `description` <= 140 chars so the always-on rule index stays lean.
3. **Explicit Mention Only (`trigger: manual`)**: Loaded only when referenced via `@`.

## 3. Anti-Duplication & Token Budget Invariants
- **Zero Duplication**: Never repeat Zero-Emoji, SSH signing, `.env.example`, or `.agents/plans/` rules inside domain plugins—they are inherited once from `atelier/rules/AGENTS.md`.
- **No Verbose `Rule 0` Skill Lists**: Do not paste paragraphs listing every skill/MCP tool inside rules; the skill catalog and MCP registry already advertise them.
- **Hard Budgets**: Per-file cap 24 KB; Antigravity aggregate `defaultRulesBudget` 20,000 tokens; `agent-mesh` CI cap `<= 3,500` always-on tokens via `pnpm plugins:audit-tokens`.
- **Claude Code Comments**: Use HTML comments (`<!-- maintainer note -->`) for human notes (stripped before context injection).

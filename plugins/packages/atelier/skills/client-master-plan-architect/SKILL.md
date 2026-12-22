---
name: client-master-plan-architect
description: "Authors client-facing Google Docs master plans (plano-mestre-*.md) with anchor TOC, scoped top-only emojis, and TCO analysis."
---

# Client Master Plan Architect (`client-master-plan-architect`)

Governs executive-technical client master plans (`plano-mestre-<project>.md`) inside `.agents/plans/pending/<slug>/` formatted for direct export or import into Google Docs.

## 1. Naming, Placement & Separation of Concerns

- **File Name**: `plano-mestre-<project>.md` (no numeric stage prefix like `05-`).
- **Location**: Inside the project's `.agents/plans/pending/<slug>/` suite, linked from `README.md`, `roadmap.md`, and `report.md`. Never place client commercial material or domain catalogs inside `README.md`.
- **Language**: Brazilian Portuguese (`pt-BR`) for client-facing Brazilian deliverables.

## 2. Tone & Audience Calibration (Executive + Cutting-Edge Engineering)

- Write in a **serious, authoritative, and accessible** tone so non-technical decision-makers understand business value, costs, and risks effortlessly.
- **Keep real technical terminology** (e.g., Cloudflare Workers V8 Isolates, D1 ACID SQLite, R2 Zero-Egress Bucket, React 19, Feature-Sliced Design, Zod v4, DDD, SOLID, Anti-Corruption Layer, Web Crypto `AES-256-GCM`/`HMAC-SHA256`, `agent-mesh` plugins/MCPs) paired with concise business explanations to convey enterprise engineering quality.

## 3. Navigation, Anchors & Scoped Emoji Policy

1. **Google Docs Anchor Navigation**:
   - Place a `## Sumário` block immediately below the H1 title and top metadata block.
   - Link every major section and key subsection using exact Markdown heading anchor slugs (`[1. Visão Geral...](#1-visão-geral-...)`) so navigation works in Markdown viewers and converts cleanly into Google Docs outline/bookmarks without raw HTML tags.
2. **Strict Scoped Emoji Rule (Sole Exception to Global Zero-Emoji Invariant)**:
   - **Permitted ONLY in**: (a) the H1 document title (`# ...`), (b) the top metadata/executive description block, and (c) the `## Sumário` navigation list.
   - **Strictly FORBIDDEN in**: all numbered section headings (`## 1.`, `### 1.1.`, ...), body paragraphs, tables, and code blocks. Enforced programmatically by `plan-architect/scripts/validate-plan.cjs`.

## 4. Mandatory Structural Blueprint

1. **Header & `## Sumário`**: H1 title, client/date/repo/FX metadata, executive summary, and anchored TOC.
2. **Section 1 — Vision, Architectural Superiority & Stack**:
   - `1.1` Strategic objective.
   - `1.2` High-impact comparison vs. legacy/incumbent hosting right at the top (performance, security, zero-ops, extensibility).
   - `1.3` Technology stack rationale (Frontend, Core/DDD/SOLID, Edge API/ACL, dedicated R2 asset bucket).
   - `1.4` Completed milestones and `agent-mesh` MCP/plugin automation evidence.
3. **Section 2 — Public/Client Engineering Repository**: Direct URL, visibility status, governance purpose, and monorepo tree.
4. **Section 3 — Dedicated Cost Analysis (TCO in BRL)**: MVP/Free tier breakdown (`R$ 0,00/mês`), Growth/Optional upgrades with official FX rate, and TCO comparison against legacy hosting.
5. **Section 4+ — Domains, DNS/SEO Strategy, Account Topology, Integrations (AppSheet/Google APIs), Analytics & Next Steps**.

## 5. Verification Gate

Always mirror the suite to Dual-Storage and run:
```bash
node agent-mesh/plugins/packages/atelier/skills/plan-architect/scripts/validate-plan.cjs "<plan-dir>" --state pending --brain "<brain-dir>"
```

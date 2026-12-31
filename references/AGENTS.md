<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
</context-hierarchy>

# Documentation Subsystem Agent Context Router

Layer-2 context router for technical documentation in `agent-mesh/references/`, structured according to the Diataxis framework (`tutorials/`, `how-to-guides/`, `reference/`, `explanation/`).

## Verification Commands (Commands-First)

```bash
pnpm plugins:audit-tokens
pnpm plugins:validate
```

## Architectural Boundaries & Ubiquitous Language

- **Diataxis Quadrants**: Strictly separate learning-oriented `tutorials/`, problem-oriented `how-to-guides/`, information-oriented `reference/`, and understanding-oriented `explanation/`.
- **3-Layer Ceiling**: Never create `AGENTS.md` or boilerplate `README.md` inside Diataxis quadrant folders (Layer 4+).
- **Plan Isolation**: AI architectural plans and verification reports MUST NOT reside here; archive them under `../.agents/plans/`.

## Navigation Table

| Quadrant / Entry | Documentation | Responsibility |
| :--- | :--- | :--- |
| **Hub (`references/`)** | [`README.md`](./README.md) | Master documentation hub and complete quadrant index. |
| **Tutorials** | [`tutorials/getting-started-with-agent-mesh.md`](./tutorials/getting-started-with-agent-mesh.md), [`tutorials/authoring-your-first-plugin.md`](./tutorials/authoring-your-first-plugin.md) | Step-by-step onboarding and plugin authoring walkthroughs. |
| **How-To Guides** | [`how-to-guides/consuming-plugins-in-antigravity-and-claude.md`](./how-to-guides/consuming-plugins-in-antigravity-and-claude.md), [`how-to-guides/configuring-github-apps-and-credentials.md`](./how-to-guides/configuring-github-apps-and-credentials.md), [`how-to-guides/pairing-desktop-browser-with-playwright.md`](./how-to-guides/pairing-desktop-browser-with-playwright.md), [`how-to-guides/configuring-smart-gateway-local-failover.md`](./how-to-guides/configuring-smart-gateway-local-failover.md), [`how-to-guides/selecting-antigravity-models-and-reasoning-effort.md`](./how-to-guides/selecting-antigravity-models-and-reasoning-effort.md), [`how-to-guides/configuring-antigravity-remote-control-and-servers.md`](./how-to-guides/configuring-antigravity-remote-control-and-servers.md) | Task-focused operational recipes and workstation configuration. |
| **Reference** | [`reference/umbrella-package-and-presets.md`](./reference/umbrella-package-and-presets.md), [`reference/naming-conventions-and-scoping-standard.md`](./reference/naming-conventions-and-scoping-standard.md), [`reference/domain-plugin-catalog.md`](./reference/domain-plugin-catalog.md), [`reference/mcp-server-catalog.md`](./reference/mcp-server-catalog.md), [`reference/github-app-permissions-matrix.md`](./reference/github-app-permissions-matrix.md), [`reference/antigravity-models-and-reasoning-reference.md`](./reference/antigravity-models-and-reasoning-reference.md), [`reference/antigravity-remote-control-and-shared-servers-reference.md`](./reference/antigravity-remote-control-and-shared-servers-reference.md) | Authoritative catalogs, specifications, and matrices. |
| **Explanation** | [`explanation/agent-mesh-architecture-and-topology.md`](./explanation/agent-mesh-architecture-and-topology.md), [`explanation/dual-transport-and-zero-downtime-failover.md`](./explanation/dual-transport-and-zero-downtime-failover.md), [`explanation/browser-automation-and-extension-bridge.md`](./explanation/browser-automation-and-extension-bridge.md), [`explanation/least-privilege-and-token-security.md`](./explanation/least-privilege-and-token-security.md) | Architectural rationale, topology, and security design. |

## Operational & Security Guardrails

- **Language & Hygiene**: Author all documentation strictly in `en-US` with zero Unicode emojis and zero plaintext credentials.
- **Relative Links Only**: Use verified relative paths (`./`, `../`) for all cross-document and cross-subsystem links; never use absolute `file:///` paths.

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,backlog,completed,superseded}/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Documentation**: `docusaurus-architect`, `readme-architect`, `readme-auditor`, `router-architect`.

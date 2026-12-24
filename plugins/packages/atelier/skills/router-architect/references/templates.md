# AGENTS.md Canonical Enterprise Templates (2026 Standard)

Authoritative, Commands-First templates for all layers of the 3-Layer Bounded Context Hierarchy, aligned with AAIF (`agents.md`), Anthropic Context Engineering (attention budget, right altitude, just-in-time retrieval), and `tupynambalucas-dev` governance.

Target **40-100 lines** per file (`150` lines hard ceiling). Never paste large code snippets or duplicate global rules from `atelier/rules/AGENTS.md`.

---

## 1. Layer 1 Template: Monorepo Root (`/AGENTS.md`)

```markdown
# <Repo Name> Bounded-Context Monorepo Agent Context Router

Layer-1 root context router for `tupynambalucas-dev/<repo>`, hosting <brief list of Layer-2 subsystems>.
When operating inside the `org` umbrella workspace, also inherit root organizational policies from [`../AGENTS.md`](../AGENTS.md).

## Verification Commands (Commands-First)

```bash
# Workspace-wide build, typecheck, and test
pnpm build
pnpm typecheck
pnpm test
```

## Architectural Boundaries & Ubiquitous Language

- **Repository Slug**: `tupynambalucas-dev/<repo>`
- **Workspace Orchestrator**: [`package.json`](./package.json), [`pnpm-workspace.yaml`](./pnpm-workspace.yaml), and [`turbo.json`](./turbo.json).
- **Catalog Dependencies**: All workspace packages consume versions strictly via `catalog:` entries in [`pnpm-workspace.yaml`](./pnpm-workspace.yaml).
- **Domain Boundaries**: <List non-inferable cross-context dependency rules, e.g., shared/core never imports from apps/>.

## Bounded Context Navigation (Layer 2 & Layer 3)

| Layer | Bounded Context / Package | Context Router | Documentation | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| **1** | **Monorepo Root (`.`)** | [`AGENTS.md`](./AGENTS.md) | [`README.md`](./README.md) | Workspace orchestration, CI/CD pipelines, and cross-domain routing. |
| **2** | **<Subsystem> (`<subsystem>/`)** | [`<subsystem>/AGENTS.md`](./<subsystem>/AGENTS.md) | [`<subsystem>/README.md`](./<subsystem>/README.md) | <Concise responsibility>. |
| **3** | `<subsystem>/<pkg>/` | [`<subsystem>/<pkg>/AGENTS.md`](./<subsystem>/<pkg>/AGENTS.md) | [`<subsystem>/<pkg>/README.md`](./<subsystem>/<pkg>/README.md) | <Concise responsibility>. |

## Operational & Security Guardrails

- **3-Layer Ceiling**: `AGENTS.md` routers are capped at Layer 3; empty grouping folders (`packages/`, `portal/`, `servers/`) and Layer-4+ leaf folders MUST NOT declare `AGENTS.md`.
- **Generated Files**: <Name exact generated paths and their regeneration command, or omit if none>.
- **Secret Hygiene**: Never commit `.env*`, `.dev.vars`, or `.pem` keys; resolve via Infisical Cloud.

## Architectural Plans & Dual-Storage Matrix

- Plans reside under `.agents/plans/{pending,backlog,completed,superseded}/<slug>/` in `pt-BR` and stay mirrored in `<appDataDir>/brain/<conversation-id>/<slug>/`.

## Required Skills

- **Atelier**: `router-architect`, `plan-architect`.
- **Domain**: `<skill-1>`, `<skill-2>`.
```

---

## 2. Layer 2 Template: Subsystem Bounded Context (`/<subsystem>/AGENTS.md`)

```markdown
<context-hierarchy>
  <parent src="../AGENTS.md" type="global-rules" />
  <system-instruction>
    AGENT: You are operating in the <Subsystem Name> bounded context (<repo>/<subsystem>). If you have not read "../AGENTS.md" in this session, stop now and read it before proceeding. Global and repository constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# <Subsystem Name> Bounded Context Agent Context Router

Layer-2 context router for `<repo>/<subsystem>/`, orchestrating <list of Layer-3 packages/catalogs>.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/<pkg-a> build
pnpm --filter @tupynambalucas-dev/<pkg-b> test
pnpm --filter @tupynambalucas-dev/<pkg-b> typecheck
```

## Architectural Boundaries & Ubiquitous Language

- **Sovereign Layer-3 Units**: <List each unit and its exact boundary>.
- **Context Isolation**: <State what details are intentionally offloaded to Layer-3 routers so sibling agents stay lean>.
- **Dependency Direction**: `<consumer>` -> `<core>`; `<core>` MUST NOT import from `<consumer>`.

## Navigation Table (Layer 3 Sovereign Units)

| Layer | Structural Unit | Context Router | Documentation | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| **3** | **<Unit A> (`<unit-a>/`)** | [`<unit-a>/AGENTS.md`](./<unit-a>/AGENTS.md) | [`<unit-a>/README.md`](./<unit-a>/README.md) | <Concise responsibility>. |
| **3** | **<Unit B> (`<unit-b>/`)** | [`<unit-b>/AGENTS.md`](./<unit-b>/AGENTS.md) | [`<unit-b>/README.md`](./<unit-b>/README.md) | <Concise responsibility>. |

## Operational & Security Guardrails

- <Non-inferable vault path, RPC binding gotcha, or generated-file invariant>.

## Architectural Plans & Dual-Storage Matrix

- Active plans reside under `../.agents/plans/{pending,completed}/` in `pt-BR` and stay mirrored in Dual-Storage.

## Required Skills

- **Domain Plugin**: `<skill-1>`, `<skill-2>`.
```

---

## 3. Layer 3A Template: Sovereign Executable Package (`/<subsystem>/<pkg>/AGENTS.md`)

```markdown
<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <parent src="../AGENTS.md" type="bounded-context-rules" />
  <system-instruction>
    AGENT: You are operating in @tupynambalucas-dev/<pkg> (<repo>/<subsystem>/<pkg>). If you have not read "../../AGENTS.md" and "../AGENTS.md" in this session, stop now and read them before proceeding. Global and subsystem constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# <Package Name> Agent Context Router (`@tupynambalucas-dev/<pkg>`)

Layer-3 context router for `@tupynambalucas-dev/<pkg>`, <1-sentence runtime/build responsibility>.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/<pkg> test
pnpm --filter @tupynambalucas-dev/<pkg> typecheck
pnpm --filter @tupynambalucas-dev/<pkg> build
```

## Architectural Boundaries & Ubiquitous Language

- **Entrypoint**: `<src/index.ts | src/worker.ts | cmd/app/>` — <exact responsibility>.
- **Runtime Constraints**: <e.g., zero Node fs APIs in workerd, zero React in core, standalone go.mod>.
- **Generated Artifacts**: <e.g., run `cf-typegen` after editing `wrangler.jsonc`>.

## Navigation Table (Package Entrypoints)

| Layer | Structural Unit | Documentation / Source | Responsibility |
| :---: | :--- | :--- | :--- |
| **3** | **Package Docs (`README.md`)** | [`README.md`](./README.md) | Architecture, endpoints/exports, and runbooks. |
| **Src** | **Primary Entrypoint** | [`src/index.ts`](./src/index.ts) | <Role>. |
| **Cfg** | **Runtime Config** | [`wrangler.jsonc`](./wrangler.jsonc) | <Role>. |

## Operational & Security Guardrails

- <Concrete non-inferable guardrail 1 (e.g., never call `.bind()` on Workers `RpcStub`)>.
- <Concrete non-inferable guardrail 2 (e.g., fail-closed Cloudflare Access JWT check)>.

## Required Skills

- **Primary Plugin**: `<skill-1>`, `<skill-2>`.
```

---

## 4. Layer 3B Template: Schema-Validated Declarative SSOT Catalog (`/<subsystem>/apps/AGENTS.md`)

Use ONLY for declarative catalogs backed by build-time schema validation/codegen (such as `foundation/identity/apps/`) where isolating schema guardrails protects sibling packages from context bloat.

```markdown
<context-hierarchy>
  <parent src="../../AGENTS.md" type="global-rules" />
  <parent src="../AGENTS.md" type="bounded-context-rules" />
  <system-instruction>
    AGENT: You are operating in the Declarative Catalog (<repo>/<subsystem>/<catalog>). If you have not read "../../AGENTS.md" and "../AGENTS.md" in this session, stop now and read them before proceeding. Global and subsystem constraints are mandatory.
  </system-instruction>
</context-hierarchy>

# <Catalog Name> Agent Context Router (`<repo>/<subsystem>/<catalog>`)

Layer-3 context router for the schema-validated declarative SSOT catalog governing `<catalog>/<domain>/<slug>/`.

## Verification Commands (Commands-First)

```bash
pnpm --filter @tupynambalucas-dev/<codegen-pkg> build
pnpm --filter @tupynambalucas-dev/<consumer-api> test
```

## Architectural Boundaries & Ubiquitous Language

- **Mandatory Leaf Anatomy**: Every `<domain>/<slug>/` contains strictly `<file-1>`, `<file-2>`, `<file-3>`. NEVER create Layer-4+ per-item `AGENTS.md`.
- **Codegen Consumer**: [`../<codegen-script>`](../<codegen-script>) compiles entries into `<generated-file>`; NEVER edit generated output directly.

## Catalog Navigation

| Domain | Slug | Immutable Identifier | Manifest | Technical Spec |
| :---: | :--- | :--- | :--- | :--- |
| **<Domain>** | `<slug>` | `<ID>` | [`manifest.json`](./<domain>/<slug>/manifest.json) | [`README.md`](./<domain>/<slug>/README.md) |

## Non-Inferable Schema Guardrails

- <Provider/schema-specific hard constraint 1>.
- <Provider/schema-specific hard constraint 2>.

## Required Skills

- **Catalog Plugin**: `<manifest-skill>`, `readme-architect`, `readme-auditor`.
```

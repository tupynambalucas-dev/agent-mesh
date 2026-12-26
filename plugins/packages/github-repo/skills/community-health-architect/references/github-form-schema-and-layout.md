# GitHub Form Schema & 3-Repository Placement Matrix

Authoritative reference for GitHub's official YAML Form Schema and exact file placement across **normal repositories**, **public `<org>/.github`**, and **private `<org>/.github-private`** (`docs.github.com`, 2026).

---

## 1. Exact 3-Repository Placement Matrix

| File / Directory | Normal Repo (`<org>/<repo>`) | Public `<org>/.github` (Org Defaults SSOT) | Private `<org>/.github-private` | Org-Wide Inherited? |
| :--- | :--- | :--- | :--- | :---: |
| `CODE_OF_CONDUCT.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `ACCESSIBILITY.md` | Inherit from `.github` (override only if bespoke) | **Root (`/`)** *(preferred)*, `.github/`, or `docs/` | **Do NOT duplicate** (inherits from public `.github`) | **Yes** (public + private repos) |
| `GOVERNANCE.md` | Optional local | **Root (`/`)** | Optional local only if bespoke | No |
| `LICENSE` | **Root (`/`)** *(mandatory per repo)* | **Root (`/`)** | **Root (`/`)** | **No** (never inherited) |
| `PULL_REQUEST_TEMPLATE.md` + `PULL_REQUEST_TEMPLATE/*.md` | Inherit from `.github` (override only if bespoke) | **`.github/PULL_REQUEST_TEMPLATE{.md,/*.md}`** *(recommended: groups all templates + keeps web UI default autofill)* | **Do NOT duplicate** (inherits from public `.github`) | **Yes** (default + `?quick_pull=1&template=<file>.md` / `gh pr create --template`) |
| `ISSUE_TEMPLATE/*.yml` + `config.yml` | Inherit from `.github` (all-or-nothing override) | **MUST be `.github/ISSUE_TEMPLATE/`** (root is ignored!) | **`.github/ISSUE_TEMPLATE/`** (only for bespoke internal forms) | **Yes** (from public `.github` only) |
| `DISCUSSION_TEMPLATE/*.yml` | Inherit from `.github` | **MUST be `.github/DISCUSSION_TEMPLATE/`** | Not needed | **Yes** (from public `.github` only) |
| `VULNERABILITY_REPORT.yml` | Inherit from `.github` | **MUST be `.github/VULNERABILITY_REPORT.yml`** | **Do NOT duplicate** (inherits from public `.github`) | **Yes** (from public `.github` only) |
| `FUNDING.yml` | Inherit from `.github` | **MUST be `.github/FUNDING.yml`** | Not applicable | **Yes** (from public `.github` only) |
| `workflows/*.yml` | **MUST be `.github/workflows/`** | **MUST be `.github/workflows/`** (reusable `workflow_call`) | **MUST be `.github/workflows/`** | No (invoke via `workflow_call`) |
| `CODEOWNERS` | **`.github/CODEOWNERS`** (self-protect `/.github/CODEOWNERS`) | **`.github/CODEOWNERS`** | **`.github/CODEOWNERS`** | **No** (mandatory per repo) |
| `dependabot.yml`, `release.yml`, `secret_scanning.yml` | **MUST be `.github/`** | **MUST be `.github/`** | **MUST be `.github/`** | **No** |
| `workflow-templates/` | Not supported | **MUST be Root (`/`)** | Not supported | Org Actions starter catalog |
| `profile/README.md` | Not applicable | **MUST be Root (`/`)** (public org profile) | **MUST be Root (`/`)** (member-only org profile) | Org profile views |
| `agents/`, `copilot/managed-settings.json` | Local `.github/agents/` only | Optional root `agents/` | **MUST be Root (`/`)** (org/enterprise Copilot governance) | Org/Enterprise Copilot |

---

## 2. Official GitHub YAML Form Schema

Applies to `.github/ISSUE_TEMPLATE/*.yml`, `.github/DISCUSSION_TEMPLATE/*.yml`, and `.github/VULNERABILITY_REPORT.yml` (NOT supported for Pull Request templates, which remain Markdown `.md`):

### Top-Level Keys
- **Issue Forms (`.github/ISSUE_TEMPLATE/*.yml`)**: `name` (required), `description` (required), `body` (required array), optional `title`, `labels` (must exist in target repo), `assignees`, `projects`, `type`.
- **Discussion Forms (`.github/DISCUSSION_TEMPLATE/*.yml`)**: `title` (optional), `body` (required array); filename must match the discussion category slug (e.g., `ideas.yml`, `q-and-a.yml`).
- **Private Vulnerability Form (`.github/VULNERABILITY_REPORT.yml`)**: `body` (required array).

### Supported `body[]` Element Types

| `type` | Required / Key `attributes` | Supported `validations` | Notes |
| :--- | :--- | :--- | :--- |
| `markdown` | `value` (wrap `#` headings in quotes) | None | Displayed as instructions; **not submitted** in body. No `id`. |
| `input` | `label`, `description`, `placeholder`, `value` | `required`, `min_length` | Single-line text; `id` enables URL query prefill (`&<id>=...`). |
| `textarea` | `label`, `description`, `placeholder`, `value`, `render` (e.g., `shell`, `json`) | `required`, `min_length` | Multi-line text; `render` auto-fences output as code block. |
| `dropdown` | `label`, `description`, `options[]`, `multiple`, `default` (0-based index) | `required` | Single or multi-select dropdown. |
| `checkboxes` | `label`, `description`, `options[].{label, required}` | Per-option `required` | Compliance/disclosure checkboxes. |
| `upload` | `label`, `description` | `required` | File/screenshot attachment field (Issue Forms). |

### Template Chooser (`.github/ISSUE_TEMPLATE/config.yml`)
- `blank_issues_enabled: false` disables unstructured blank issues.
- `contact_links: [{ name, url, about }]` redirects support/security inquiries to portals or advisories.

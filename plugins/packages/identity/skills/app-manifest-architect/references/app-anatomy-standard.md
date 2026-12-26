# App Anatomy & Taxonomy Standard (`foundation/identity/apps/`)

Authoritative specification for the **3-File App Anatomy** (`app.config.ts` + `description.md` + `README.md`), the **Scope Prefix & Environment Suffix Taxonomy**, and the **Zod v4 Unified App Definition Schema** (`@tupynambalucas-dev/identity-core` + `@tupynambalucas-dev/identity-apps`).

---

## 1. Scope Prefix & Environment Suffix Taxonomy

Every identity under `foundation/identity/apps/{github,gcloud,discord}/<slug>/` follows the orthogonal grammar:

```text
Slug:       <scope-prefix>-<name>[-<env-suffix>]
Portal URL: https://identity-portal.tupynambalucas.dev/apps/<slug>
```

| Level | Scope Prefix | Ownership | Branding / App Name | GCP Project (`<= 30 chars`) | Example |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1 — Organizational** | `org-` | `foundation/`, `agent-mesh/` | `tupynambalucas-org-<domain>` | `tupynambalucas-sso` / `tupynambalucas-workspace` | `org-manager`, `org-automation`, `org-guardian`, `org-directory`, `org-sso`, `org-workspace` |
| **2 — SaaS Product** | `saas-` | `ecosystem/commercial/` | Product brand (`Omnichannel`, `Tessel`) | `tupynambalucas-<product>` | `saas-omnichannel` |
| **3 — B2B Client** | `client-` | `ecosystem/clients/` | `<Client> Integration` | `client-<client>-prod` | `client-acme` |
| **4 — Open Source** | `oss-` | `ecosystem/oss/` | `tupynambalucas-oss-<project>` | `tupynambalucas-oss-<project>` | `oss-cli-kit` |

- Optional environment suffixes (omitted in production): `-stg` (staging) and `-dev` (sandbox).
- Workstation exception: `developer-tools` (`scope: "dev"`, `tupynambalucas-developer-tools`, Tier 3 OAuth Device-Flow).

---

## 2. Mandatory 3-File App Anatomy

Every app directory MUST contain **exactly 3 files** (legacy `portal.json`, `app-config.json`, `scopes.json`, `permissions.*`, and Layer-4+ per-app `AGENTS.md` files are prohibited; declarative app folders are governed collectively by the Layer-3 Catalog router `foundation/identity/apps/AGENTS.md` and indexed in `foundation/identity/apps/README.md` under the 3-Layer Ceiling):

1. **`app.config.ts`**: Single typed TypeScript module calling `defineApp()` validated at compile/build time by `UnifiedAppDefinitionSchema` (`z.discriminatedUnion('provider', ...)`). Declares `summary` directly, separates provider configuration (`config`, including `authentication: 'private-key' | 'workload-federation' | 'oauth-user'` for GitHub) from portal presentation (`portal`), and compiles to provider-native JSON via `compilers.ts`.
2. **`description.md`**: Canonical 100% pure GFM Markdown description (`en-US`, zero emojis, **no** `<!-- portal-summary: ... -->` comments), embedded at build time by `scripts/embed-descriptions.mjs`.
3. **`README.md`**: Technical identity specification (`en-US`, zero emojis) conforming to **Archetype D** of `readme-architect` (`## 1. Overview`, `## 2. Identity & Vault Specification`, `## 3. Directory Layout`, `## 4. Governance & Context`).

---

## 3. Canonical `description.md` Template

```markdown
<!-- portal-summary: Resumo conciso em pt-BR exibido no card do portal e na meta description SSG. -->
### <Functional Role Title>

`<app-name>` is the <Tier / Cloud Platform> identity for `tupynambalucas-dev`, <primary value proposition>.

#### Core Responsibilities
- **<Capability 1>**: <Concrete scope and tools>.
- **<Capability 2>**: <Concrete scope and tools>.

#### Custody & Security Architecture
- **Authentication**: <RS256 Server-to-Server IAT | Public OAuth Device-Flow | Installed Desktop OAuth + Service Account>.
- **Custody**: <Owning teams and isolation boundaries>.
- **Vaulting**: <Infisical Cloud path or local workstation storage>.

> [!NOTE]
> <Cryptographic attribution or compliance note>.
```

---

## 4. Unified `manifest.json` Skeletons

### 4.1. GitHub App (`provider: "github"`)

```json
{
  "provider": "github",
  "scope": "org",
  "github": {
    "name": "tupynambalucas-org-<role>",
    "url": "https://identity-portal.tupynambalucas.dev/apps/org-<role>",
    "hook_attributes": {
      "url": "https://identity-portal.tupynambalucas.dev/webhooks/github",
      "active": false
    },
    "redirect_url": "https://identity-portal.tupynambalucas.dev/api/github/callback",
    "public": false,
    "default_permissions": {
      "metadata": "read"
    },
    "default_events": []
  },
  "portal": {
    "order": 10,
    "tier": "Tier 2",
    "secretPrefix": "ORG_ROLE",
    "infisicalPath": "/apps/org-role",
    "botUserId": 123456789
  }
}
```

### 4.2. Google Cloud App (`provider: "gcloud"`)

```json
{
  "provider": "gcloud",
  "scope": "org",
  "gcloud": {
    "app_name": "tupynambalucas-org-<domain>",
    "client_type": "hybrid",
    "project_id": "tupynambalucas-dev-core",
    "support_email": "tupynambalucas@gmail.com",
    "enabled_apis": ["drive.googleapis.com"],
    "branding": {
      "homepage_url": "https://identity-portal.tupynambalucas.dev/apps/org-<domain>",
      "privacy_policy_url": "https://identity-portal.tupynambalucas.dev/privacy",
      "terms_of_service_url": "https://identity-portal.tupynambalucas.dev/terms",
      "authorized_domains": ["tupynambalucas.dev"]
    },
    "scopes": [
      {
        "scope": "https://www.googleapis.com/auth/drive.file",
        "description": "Access to files created or opened by the application.",
        "required": true
      }
    ]
  },
  "portal": {
    "order": 20,
    "displayProvider": "workspace",
    "tier": "Service Account",
    "landingUrl": "/apps/org-<domain>"
  }
}
```

### 4.3. Discord Bot App (`provider: "discord"`)

```json
{
  "provider": "discord",
  "scope": "org",
  "discord": {
    "app_name": "tupynambalucas-org-<role>",
    "application_id": "1581000517096570933",
    "team_id": "1582260665576587364",
    "permissions_bitfield": "2147568640",
    "permissions": ["VIEW_CHANNEL", "SEND_MESSAGES", "EMBED_LINKS", "READ_MESSAGE_HISTORY", "USE_APPLICATION_COMMANDS"],
    "oauth_scopes": ["bot", "applications.commands"],
    "public_bot": false,
    "tags": ["ops", "slash-commands", "devops", "serverless"],
    "hosting_mode": "http-interactions",
    "interactions_endpoint_url": "https://discord.tupynambalucas.dev/api/interactions/org-<role>",
    "consumers": ["platform/communications/discord"],
    "branding": {
      "homepage_url": "https://identity-portal.tupynambalucas.dev/apps/org-<role>",
      "privacy_policy_url": "https://identity-portal.tupynambalucas.dev/privacy",
      "terms_of_service_url": "https://identity-portal.tupynambalucas.dev/terms"
    }
  },
  "portal": {
    "order": 30,
    "displayProvider": "discord",
    "tier": "Bot Application",
    "displayName": "tupynambalucas-org-<role>",
    "secretPrefix": "ORG_ROLE",
    "infisicalPath": "/communications/discord",
    "landingUrl": "/apps/org-<role>"
  }
}
```

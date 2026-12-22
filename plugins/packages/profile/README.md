# Developer Profile & Career Domain Plugin (`@tupynambalucas-dev/plugin-profile`)

Autonomous AI agent domain plugin providing GitHub profile README architecture, dynamic developer statistics layout, professional career advancement strategies, and lightweight HTTP-first LinkedIn talent discovery complying with `agent-plugins.org` v1.0.0.

---

## 1. Overview

`@tupynambalucas-dev/plugin-profile` unifies developer positioning and professional visibility across technical and social platforms:

1. **GitHub Profile Architecture**: Analyzes, structures, and refactors developer GitHub profile repositories (`<user>/<user>` or `profile`), translating engineering experience into deep, first-principles systems narratives.
2. **Career Advancement & Public Presence**: Synchronizes technical depth across GitHub repositories and professional platforms, formulating positioning strategies for independent developers and contract engineers.
3. **Live LinkedIn Profile Intelligence**: Fetches the authenticated LinkedIn profile via lightweight Voyager HTTP (`get_my_profile`) and evaluates headlines, About sections, and experience entries against Applicant Tracking System (ATS) parsing models, rewriting descriptions into STAR-formatted achievement bullets.
4. **Dual-Source Job Discovery & Artifact Reports**: Searches both official LinkedIn job postings (`search_jobs`) and people's hiring posts (`search_job_posts` / `search_opportunities_combined`) with zero browser overhead, delivering structured Markdown reports with direct application links (`linkedin-job-researcher`) and semantic fit scores (`linkedin-job-operator`).
5. **Candidate Resume Vault (`$PLUGIN_DATA/resumes/`)**: Indexes candidate CVs (.md, .txt, .pdf) in an isolated directory, matching requirements without cluttering git trees.
6. **No-Direct-Application & Outreach Confirmation Gates**: Hard-blocks automated Easy Apply submission and requires explicit human-in-the-loop confirmation before sending recruiter connection invitations or messages.

---

## 2. Capabilities / Exports Catalog

### Modular Skills

| Skill Name | Role & Responsibility | Primary MCP Tools |
| :--- | :--- | :--- |
| `developer-profile-architect` | GitHub profile README architecture, dynamic stats cards, systems engineering narrative. | Local Git & Markdown Tools |
| `developer-advancement-strategist` | Career progression, public presence synchronization, contractor positioning. | `get_my_profile`, `list_resumes` |
| `linkedin-profile-architect` | Profile auditing, STAR bullet transformation, ATS keyword alignment. | `get_my_profile`, `list_resumes` |
| `linkedin-job-operator` | Multi-filter job search, semantic fit scoring (0-100), discovery feed triage. | `search_jobs`, `search_job_posts`, `get_job_details`, `dismiss_job` |
| `linkedin-job-researcher` | Dual-source HTTP discovery (official jobs + people's hiring posts) and Markdown application link reports. | `search_opportunities_combined`, `get_job_details` |
| `linkedin-outreach-operator` | Recruiter identification, connection notes (<= 300 chars), InMail messages. | `get_person_profile`, `connect_with_person`, `send_message`, `reply_to_conversation` |

### Integrated MCP Tools (`linkedin`)

| Tool | Parameters | Description | Safety Level |
| :--- | :--- | :--- | :--- |
| `search_opportunities_combined` | `keywords: string`, `location?: string`, `total_limit?: number`, `include_posts?: boolean` | Unified HTTP-first search combining official LinkedIn jobs and people's hiring posts. | Read-Only |
| `search_jobs` | `keywords: string`, `location?: string`, `workplace_type?: string`, `limit?: number`, `include_details?: boolean` | Queries official LinkedIn jobs via Guest Jobs API with workplace/date/limit filters. | Read-Only |
| `search_job_posts` | `keywords: string`, `location?: string`, `language?: string`, `limit?: number` | Discovers LinkedIn posts from recruiters and employees sharing open roles. | Read-Only |
| `get_job_details` | `job_id: string` | Fetches brief description, extracted requirements, skills, and direct apply URL. | Read-Only |
| `dismiss_job` | `job_id: string` | Dismisses a job from discovery feeds. | Low Impact |
| `get_my_profile` | `sections?: string[]`, `refresh?: boolean` | Extracts authenticated candidate profile data via Voyager HTTP with local caching. | Read-Only |
| `get_person_profile` | `profile_id: string`, `sections?: string[]`, `refresh?: boolean` | Fetches public profile details of a member or recruiter via Voyager HTTP. | Read-Only |
| `list_resumes` | None | Discovers candidate resume files inside `$PLUGIN_DATA/resumes/`. | Read-Only |
| `get_resume_content` | `filename: string` | Reads text or metadata of a candidate resume for job matching. | Read-Only |
| `connect_with_person` | `profile_id: string`, `confirm_send: boolean`, `note?: string` | Dispatches a connection request with optional note (<= 300 chars). | Gated Mutation |
| `send_message` | `profile_id: string`, `confirm_send: boolean`, `message: string` | Sends a direct message or InMail to a member. | Gated Mutation |
| `reply_to_conversation` | `thread_id: string`, `confirm_send: boolean`, `message: string` | Replies to an existing messaging thread. | Gated Mutation |

---

## 3. Directory Layout

```text
plugins/packages/profile/
├── hooks.json                   # PreToolUse safety gate bindings
├── mcp_config.json              # Antigravity native launcher configuration
├── mcp.json                     # agent-plugins.org stdio declaration
├── package.json                 # Scoped npm manifest (@tupynambalucas-dev/plugin-profile)
├── plugin.json                  # Authoritative Agent Plugins manifest
├── README.md                    # Layer 3 package documentation
├── CHANGELOG.md                 # Version history
├── LICENSE                      # Apache License 2.0
├── tsconfig.json                # TypeScript compiler configuration
├── references/                  # Shared plugin-wide architecture & operations references (flat)
│   ├── github-profile-architecture-guide.md
│   ├── linkedin-architecture-and-session-caching.md
│   ├── linkedin-getting-started.md
│   ├── linkedin-mcp-tools-and-configuration.md
│   ├── linkedin-safety-guardrails-and-anti-bot-design.md
│   └── linkedin-sessions-and-troubleshooting.md
├── rules/
│   └── profile.md               # Domain rules (model_decision)
├── scripts/
│   ├── hooks/
│   │   └── confirm-application-submission.cjs
│   └── launcher.cjs             # Lightweight HTTP-first MCP launcher & resumes initialization
└── skills/                      # Atomic domain skills (3-stage Progressive Disclosure)
    ├── developer-advancement-strategist/
    │   └── SKILL.md
    ├── developer-profile-architect/
    │   ├── SKILL.md
    │   └── references/
    │       └── github-profile-templates.md
    ├── linkedin-job-operator/
    │   └── SKILL.md
    ├── linkedin-job-researcher/
    │   ├── SKILL.md
    │   └── references/
    │       ├── discovering-jobs-and-generating-reports.md
    │       └── job-report-template.md
    ├── linkedin-outreach-operator/
    │   └── SKILL.md
    └── linkedin-profile-architect/
        ├── SKILL.md
        └── references/
            ├── ats-keyword-matrix.md
            └── auditing-profile-and-resumes-for-ats.md
```

---

## 4. Configuration & Usage

### One-Time Session Setup (For Live Profile Audits)

```bash
pnpm linkedin:login
```

Captures `li_at` and `JSESSIONID` locally into `$PLUGIN_DATA/session.json` so `get_my_profile` and `get_person_profile` run over lightweight HTTP without background browser overhead.

### Environment Variables

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `LINKEDIN_ENGINE` | No | `native` | Engine selector: `native` (lightweight HTTP-first bundle, default) or `upstream` (`uvx`). |
| `LINKEDIN_USE_UPSTREAM` | No | `false` | Set to `true` to opt in to `uvx mcp-server-linkedin`. |
| `LINKEDIN_DATA_DIR` | No | `~/.antigravity/data/linkedin` | Directory storing `session.json`, `profile-cache.json`, and `resumes/`. |
| `LINKEDIN_RESUMES_DIR` | No | `$PLUGIN_DATA/resumes` | Directory storing candidate resumes and cover letters. |
| `LINKEDIN_SESSION_COOKIE` | No | (Auto-resolved) | Optional explicit `li_at` cookie value for Voyager HTTP authentication. |
| `FIRECRAWL_API_KEY` | No | (None) | Optional Firecrawl API key for enhanced LinkedIn hiring-post discovery. |

### Safety Gating & PreToolUse Lifecycle Hook

`confirm-application-submission.cjs` hard-blocks `submit_easy_apply` and `get_easy_apply_form` (No-Direct-Application Invariant) and intercepts outreach mutations (`connect_with_person`, `send_message`, `reply_to_conversation`) requiring explicit confirmation (`confirm_send: true`).

---

## 5. Development Scripts

| Command | Description |
| :--- | :--- |
| `pnpm typecheck` | Validates TypeScript configuration (`tsc --noEmit`). |

---

## 6. Governance & Context

This package adheres to enterprise governance standards:
- [Root Context Router](../../../AGENTS.md)
- [Plugins Subsystem Context](../../AGENTS.md)
- [Plugins Subsystem README](../../README.md)
- [License](./LICENSE): Apache License 2.0

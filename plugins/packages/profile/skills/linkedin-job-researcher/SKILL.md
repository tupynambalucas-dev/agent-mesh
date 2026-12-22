---
name: linkedin-job-researcher
description: "Discovers LinkedIn jobs and hiring posts via lightweight HTTP for an exact count and outputs a Markdown report with direct apply links."
---

# LinkedIn Job Researcher (`linkedin-job-researcher`)

Fast, low-resource discovery of official LinkedIn job postings and people's hiring posts, delivering structured Markdown reports with direct application links for manual submission.

## 1. When to Use

Activate when:
- The user wants a curated Markdown report listing LinkedIn opportunities with direct links to apply manually.
- The user specifies (or wants to choose) an exact quantity of openings (`1` to `50`).
- The user wants both official LinkedIn job postings and hiring posts shared by recruiters or employees.

Do NOT activate when:
- Rewriting headlines, summaries, or STAR bullets (use `linkedin-profile-architect`).
- Running Fit Score (0-100) rubric analysis or dismissing jobs (use `linkedin-job-operator`).
- Drafting recruiter connection notes or InMail replies (use `linkedin-outreach-operator`).

## 2. Operational Workflow

1. **Confirm Scope**: Verify exact `total_limit` (`1-50`, default `10`), `keywords`, `location`, `workplace_type` (`remote`, `hybrid`, `on-site`, `any`), and keep `include_posts: true` unless the user asks for a single source.
2. **Execute Dual-Source HTTP Discovery** (zero browser overhead):
   ```json
   {
     "tool": "search_opportunities_combined",
     "arguments": {
       "keywords": "Senior Backend Engineer Node.js TypeScript",
       "location": "Brazil",
       "workplace_type": "remote",
       "date_posted": "past_week",
       "language": "any",
       "total_limit": 10,
       "include_posts": true,
       "posts_ratio": 0.3
     }
   }
   ```
   If deeper post extraction is needed and Firecrawl is active, enrich specific URLs with `scrape` (`onlyMainContent: true`). Never launch a headless browser for routine discovery.
3. **Generate Report Artifact**: Write `linkedin-jobs-report.md` following the canonical layout in [references/job-report-template.md](./references/job-report-template.md). Every entry MUST include: brief description, extracted requirements, and direct clickable apply/post link.

## 3. Governance Constraints

1. **No-Direct-Application Invariant**: Never submit resumes or trigger Easy Apply forms; end with direct links for manual application.
2. **Exact Quantity Discipline**: Honor `total_limit` strictly without over-fetching detail pages.
3. **Low-Resource Discipline**: Use `search_opportunities_combined` (native HTTP-first engine) with bounded concurrency and caching.

## 4. References (Load on Demand)

- [Job Report Markdown Template](./references/job-report-template.md): Canonical summary table and per-opportunity card structure.
- [Discovering Jobs and Generating Reports](./references/discovering-jobs-and-generating-reports.md): End-to-end filtering, ratio tuning, and Firecrawl enrichment guide.

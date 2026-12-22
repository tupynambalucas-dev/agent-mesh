---
name: linkedin-job-operator
description: "Queries LinkedIn jobs and hiring posts via lightweight HTTP, scores semantic fit (0-100) against resumes, and triages queues."
---

# LinkedIn Job Operator (`linkedin-job-operator`)

Discovers, evaluates, and triages LinkedIn job openings (official postings and people's hiring posts) aligned with candidate skills and workplace preferences.

## 1. When to Use

Activate when:
- Calculating a quantitative Fit Score (0-100) and qualification gaps against resumes in `$PLUGIN_DATA/resumes/`.
- Running targeted searches across official LinkedIn postings (`search_jobs`) or hiring posts (`search_job_posts`).
- Dismissing irrelevant or misaligned job postings from the candidate queue (`dismiss_job`).

Do NOT activate when:
- Generating a Markdown artifact report with direct apply links for an exact quantity (use `linkedin-job-researcher`).
- Rewriting profile headlines, summaries, or experience bullets (use `linkedin-profile-architect`).
- Contacting recruiters or hiring managers directly (use `linkedin-outreach-operator`).

## 2. Operational Workflows

### Workflow A: Dual-Source HTTP Discovery
```json
{
  "tool": "search_jobs",
  "arguments": {
    "keywords": "Staff Software Engineer TypeScript",
    "location": "Remote",
    "workplace_type": "remote",
    "date_posted": "past_week",
    "limit": 10,
    "include_details": true
  }
}
```
```json
{
  "tool": "search_job_posts",
  "arguments": {
    "keywords": "Staff Software Engineer TypeScript",
    "location": "Remote",
    "language": "any",
    "limit": 5
  }
}
```
Inspect single openings with `get_job_details` (`job_id`) before scoring.

### Workflow B: Weighted Fit Score (0-100) & Triage
Score against resumes retrieved via `list_resumes` / `get_resume_content`:
1. **Hard Prerequisites (50%)**: Required languages, frameworks, and experience depth.
2. **Domain & Problem Fit (25%)**: Distributed systems, platform scale, target domain.
3. **Bonus Skills (15%)**: Secondary tools, cloud, and DevOps stack.
4. **Logistics (10%)**: Remote eligibility and timezone compatibility.

Triage tiers:
- `Tier 1 (>= 85)`: Priority manual application; hand off to `linkedin-job-researcher` for artifact link report.
- `Tier 2 (75-84)`: High alignment role.
- `Tier 3 (65-74)`: Stretch role requiring tailored positioning.
- `Dismissed (< 65)`: Misaligned stack or logistics (`dismiss_job`).

## 3. Governance Constraints

1. **No-Direct-Application Invariant**: Never submit resumes or automate Easy Apply forms; always deliver direct links for manual submission.
2. **Low-Resource Discipline**: Keep `limit` tight and rely on the native HTTP-first engine.
3. **Deterministic Triage**: Always provide transparent reasoning for the computed Fit Score.

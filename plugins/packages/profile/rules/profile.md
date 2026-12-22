---
trigger: model_decision
description: "Apply when editing GitHub profile READMEs, LinkedIn profiles, job discovery reports, recruiter outreach, or candidate resumes."
---

# Developer Profile & Career Domain Rules

1. **Dual-Presence Cohesion**: Align systems engineering narrative, metrics, and STAR achievements across GitHub profile READMEs and LinkedIn.
2. **No-Direct-Application Invariant**: Direct resume submission and automated Easy Apply execution are STRICTLY PROHIBITED. Deliver direct application links inside a structured Markdown artifact (via `linkedin-job-researcher`) for manual candidate submission.
3. **Outreach Confirmation Gate**: NEVER execute `connect_with_person`, `send_message`, or `reply_to_conversation` without presenting a structured review diff and receiving explicit human confirmation (`confirm_send: true`).
4. **Low-Resource & Dual-Source Discovery**: Prefer the lightweight native HTTP-first MCP engine (`LINKEDIN_ENGINE=native`, default) and cover both official LinkedIn job postings (`search_jobs`) and people's hiring posts (`search_job_posts` / `search_opportunities_combined`), strictly honoring the requested `limit` / `total_limit`.
5. **Resume & Session Isolation**: Store resumes and session files strictly in `$PLUGIN_DATA/` (`LINKEDIN_DATA_DIR` / `LINKEDIN_RESUMES_DIR`), never in version-controlled git trees.
6. **Anti-Buzzword Depth**: Prioritize measurable systems metrics and STAR outcomes over generic hype.

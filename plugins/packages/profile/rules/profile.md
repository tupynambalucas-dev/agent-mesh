---
trigger: model_decision
description: "Apply when editing GitHub profile READMEs, LinkedIn profiles/jobs/Easy Apply, outreach, or candidate resumes."
---

# Developer Profile & Career Domain Rules

1. **Dual-Presence Cohesion**: Align systems engineering narrative, metrics, and STAR achievements across GitHub profile READMEs and LinkedIn.
2. **Zero-Accidental-Submission Gate**: NEVER execute `submit_easy_apply`, `connect_with_person`, `send_message`, or `reply_to_conversation` without presenting a structured review diff and receiving explicit human confirmation (`confirm_submit: true` / `confirm_send: true`).
3. **Resume Isolation**: Store resumes and personal artifacts strictly in `$PLUGIN_DATA/resumes/` (or `LINKEDIN_RESUMES_DIR`), never in version-controlled git trees.
4. **Anti-Buzzword Depth**: Prioritize measurable systems metrics and STAR outcomes over generic hype.

---
name: linkedin-profile-architect
description: "Optimizes LinkedIn headlines, ATS keywords, and STAR experience bullets against target engineering roles and candidate resumes."
---

# LinkedIn Profile Architect (`linkedin-profile-architect`)

Audits, tailors, and optimizes professional LinkedIn profiles against target engineering roles and Applicant Tracking System (ATS) parsing models.

## 1. When to Use

Activate when:
- Auditing or reviewing a live LinkedIn profile (`get_my_profile`).
- Rewriting headline, summary/about, or experience bullets for recruiter keyword searchability.
- Transforming generic experience descriptions into quantified STAR achievement bullets.
- Aligning candidate resumes in `$PLUGIN_DATA/resumes/` with the public LinkedIn profile.

Do NOT activate when:
- Searching active job openings or computing fit scores (use `linkedin-job-operator`).
- Generating a job opportunities report artifact with apply links (use `linkedin-job-researcher`).
- Drafting recruiter outreach messages or InMail (use `linkedin-outreach-operator`).

## 2. Operational Workflows

### Workflow A: Live Profile & Resume Baseline
```json
{
  "tool": "get_my_profile",
  "arguments": {
    "sections": ["headline", "summary", "experience", "skills"]
  }
}
```
Pair with `list_resumes` and `get_resume_content` to cross-check public profile claims against local resumes.

### Workflow B: STAR Bullet Transformation
Structure every experience bullet with measurable engineering impact:
1. **Situation**: Architectural challenge, scale, or business need.
2. **Task**: Engineering responsibility or deliverable owned.
3. **Action**: Exact technologies, patterns, and tools implemented.
4. **Result**: Quantified outcome (latency reduction, build time savings, uptime).

### Workflow C: Headline & ATS Keyword Engineering
- Target format: `[Senior Role / Specialty] | [Core Technologies / Domains] | [Value Proposition / Scale]`.
- Replace generic buzzwords with primary recruiter search terms.

## 3. Governance Constraints

1. **Privacy Isolation**: Read candidate resumes strictly from `$PLUGIN_DATA/resumes/`; never commit personal data or session tokens to Git.
2. **Factual Integrity**: Never invent certifications, metrics, or employment history not provided by the user.

## 4. References (Load on Demand)

- [ATS Keyword & Parsing Matrix](./references/ats-keyword-matrix.md): Recruiter taxonomy and ATS parsing benchmarks.
- [Auditing Profiles and Resumes for ATS](./references/auditing-profile-and-resumes-for-ats.md): Step-by-step live audit and gap-analysis playbook.

---
name: linkedin-outreach-operator
description: "Drafts personalized recruiter connection notes (<= 300 chars) and InMail threads with mandatory human confirmation before dispatch."
---

# LinkedIn Outreach Operator (`linkedin-outreach-operator`)

Specialized skill for professional networking, recruiter communication, and tailored job outreach on LinkedIn.

## 1. When to Use

Activate when:
- Connecting with a recruiter, hiring manager, or technical peer on LinkedIn.
- Drafting concise connection invitation notes (`<= 300` characters).
- Drafting targeted InMail messages referencing specific projects or team needs.
- Preparing replies to ongoing recruiter conversation threads.

Do NOT activate when:
- Rewriting candidate experience bullets or headline (use `linkedin-profile-architect`).
- Searching or ranking job listings (use `linkedin-job-operator`).
- Generating job application link report artifacts (use `linkedin-job-researcher`).

## 2. Operational Workflows

### Workflow A: Recruiter Context Gathering
```json
{
  "tool": "get_person_profile",
  "arguments": {
    "profile_id": "alex-rivera-talent"
  }
}
```

### Workflow B: Gated Connection Request (`<= 300` chars)
Present the draft note to the user first; only execute after explicit approval:
```json
{
  "tool": "connect_with_person",
  "arguments": {
    "profile_id": "alex-rivera-talent",
    "note": "Hi Alex, saw you lead engineering at Autonomous Systems. Having built self-contained MCP servers in TypeScript, I'd love to connect.",
    "confirm_send": true
  }
}
```

### Workflow C: Gated Direct Message / Thread Reply
Present the draft message and recipient for approval before invoking `send_message` or `reply_to_conversation` with `confirm_send: true`:
```json
{
  "tool": "reply_to_conversation",
  "arguments": {
    "thread_id": "thread_892110",
    "message": "Thank you for reaching out, Alex. I am open to discussing the Staff AI Engineer role (UTC-3, remote). Would Thursday at 14:00 UTC work?",
    "confirm_send": true
  }
}
```

## 3. Governance Constraints

1. **Zero-Spam Discipline**: Never dispatch generic or mass requests; cite concrete technical relevance.
2. **Character Limits**: Connection notes MUST NOT exceed 300 characters; target `<= 600` characters for InMail.
3. **Confirmation Invariant**: Never execute `connect_with_person`, `send_message`, or `reply_to_conversation` without explicit user authorization (`confirm_send: true`).

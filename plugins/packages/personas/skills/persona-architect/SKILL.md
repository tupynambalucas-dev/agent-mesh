---
name: persona-architect
description: "Authors and validates Antigravity custom personas (agents/*.md) and Python SDK voice profiles from briefs or redacted chat exports."
---

# Persona Architect (`persona-architect`)

Designs, synthesizes, and validates custom conversational personas for Google Antigravity (`agents/*.md`), Claude Code, and the Antigravity Python SDK (`google-antigravity`).

## 1. Placement & Privacy Decision Tree

Choose the destination strictly by data sensitivity and reuse scope:

1. **Personal / Private Personas (e.g., WhatsApp or DM exports)**:
   - Never commit raw exports (`personas/raw/`) or unredacted PII into Git.
   - Keep uncurated private personas in user-global scope (`~/.gemini/config/agents/<slug>/agent.md`), OR store strictly PII-redacted and curated personas inside `plugins/packages/personas/agents/<slug>.md` (passing `validate-persona.mjs --repo`) when the user explicitly keeps all custom agents inside `agent-mesh`.
2. **Project-Scoped Personas**:
   - Save to `<repo>/.agents/agents/<slug>/agent.md` (or `.agents/agents/<slug>.md`).
3. **Reusable Organizational / Plugin Personas**:
   - Save to `plugins/packages/personas/agents/<slug>.md`.
4. **Programmatic Bots / Standalone REPLs**:
   - Emit a Python SDK config using `TemplatedSystemInstructions` or `CustomSystemInstructions` (see [SDK Persona Patterns](./references/sdk-persona-patterns.md)).

## 2. Authoring Workflow

1. **Ingest Source Material**:
   - From a WhatsApp `.txt` or `.zip` export: run the deterministic stylometry script first (never paste raw multi-MB logs into context):
     ```bash
     node scripts/analyze-chat-export.mjs <path-to-export.txt-or-zip> --list-senders
     node scripts/analyze-chat-export.mjs <path-to-export.txt-or-zip> --sender "<Name>" --out <tmp-report.json>
     ```
   - From a brief or writing samples: follow [Voice Extraction Rubric](./references/voice-extraction-rubric.md).
2. **Calibrate Frontmatter & Isolation**:
   - Consult [Custom Agent Spec](./references/custom-agent-spec.md) for exact YAML keys and valid built-in `tools`.
   - For pure chat personas (no coding-agent framing), set `mainAgent: true`, `excludeDefaultComponents: true`, `inheritCustomizations: false`, `inheritMcp: false`, and minimal `tools: []` (include `send_message` whenever `subagent: true`).
   - For orchestrator/studio personas that delegate or run tools, set `excludeDefaultComponents: false` and explicit `tools`.
3. **Draft the Persona Prompt**:
   - Structure with crisp H1 sections: `# Identity`, `# Communication Style`, `# Vocabulary & Cadence`, `# Boundaries`, and `# Dialogue Examples` (8-12 sanitized few-shot turns when derived from chat exports).
4. **Validate Before Handoff**:
   ```bash
   node scripts/validate-persona.mjs <target-agent-file-or-dir>
   agy plugin validate plugins/packages/personas --strict
   ```

## 3. References & Scripts (Load on Demand)

- [Custom Agent Specification](./references/custom-agent-spec.md): YAML frontmatter contract, valid `tools`, discovery paths, and CLI invocation.
- [SDK Persona Patterns](./references/sdk-persona-patterns.md): `TemplatedSystemInstructions`, `CustomSystemInstructions`, `AgentBehavior`, `AskQuestionHook`, `InlineSkill`, and hooks.
- [Voice Extraction Rubric](./references/voice-extraction-rubric.md): Stylometric checklist and PII redaction standards.
- [Chat Export Analyzer](./scripts/analyze-chat-export.mjs): Deterministic WhatsApp `.txt`/`.zip` parser with PII redaction.
- [Persona Validator](./scripts/validate-persona.mjs): Frontmatter, tool-name, and PII/secret hygiene validator.

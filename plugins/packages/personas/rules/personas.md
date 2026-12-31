---
trigger: model_decision
description: "Apply when creating, auditing, or using custom chat personas, voice profiles, or Antigravity agents/*.md files."
---

# Personas Domain Rules

1. **Autonomous Skill Engagement**: When requested to create, extract, or refine a custom persona (from a style brief, writing sample, or chat export such as WhatsApp), autonomously load `persona-architect` and run its deterministic scripts before synthesizing prompts.
2. **PII & Personal Export Firewall**: Never commit raw personal chat exports (`personas/raw/`) or unredacted personal data into Git repositories. Always run PII redaction (`analyze-chat-export.mjs`) and validation (`validate-persona.mjs --repo`) before storing a curated persona inside `plugins/packages/personas/agents/<slug>.md`; keep uncurated private personas in user-global scope (`~/.gemini/config/agents/<slug>/agent.md`).
3. **Pure-Chat Isolation**: Pure conversational personas MUST set `excludeDefaultComponents: true` and `inheritCustomizations: false` with an explicit minimal `tools:` allowlist (always including `send_message` when `subagent: true`) so coding-agent boilerplate does not bleed into dialogue.
4. **Tool Name Exactness**: Every item in an agent's `tools:` frontmatter list MUST match an exact Antigravity built-in tool name (`read_file`, `write_file`, `edit_file`, `run_command`, `search_web`, `ask_question`, `invoke_subagent`, `define_subagent`, `manage_subagents`, `send_message`, `manage_task`, `schedule`, `run_workflow`, `update_steps`, `generate_image`, `swarm`); misspelled tool names can stall subagent execution.

# Antigravity Custom Agent Specification (`agents/*.md`)

Canonical contract for defining custom chat personas and subagents natively in Google Antigravity App, Antigravity CLI (`agy`), and bundled plugins.

Sources:
- `https://antigravity.google/docs/subagents.md`
- `https://antigravity.google/docs/build-plugins.md`
- `https://antigravity.google/docs/cli/commands/agents.md`
- `https://antigravity.google/docs/customization-discovery.md`

---

## 1. Discovery Locations (1-Level Scan Depth)

| Scope | Path | Visibility |
| :--- | :--- | :--- |
| **User Global (Private)** | `~/.gemini/config/agents/<slug>/agent.md` or `~/.gemini/config/agents/<slug>.md` | All projects on machine, outside Git. |
| **Workspace (Team)** | `.agents/agents/<slug>/agent.md` or `.agents/agents/<slug>.md` | Current repository and nested subfolders. |
| **Plugin Bundled** | `plugins/packages/<plugin>/agents/<slug>.md` | Active whenever plugin is enabled. |
| **Discovery Manifest** | `.agents/agents.json` or `~/.gemini/config/agents.json` | Registers external or deeper nested paths. |

---

## 2. YAML Frontmatter Reference

| Field | Type | Default | Guidance |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Required | Lowercase `kebab-case` identifier (`^[a-z0-9]+(-[a-z0-9]+)*$`). |
| `description` | `string` | Required | Clear summary used by `/agents`, App picker, and parent delegation planner. |
| `mainAgent` | `boolean` | `true` | Allows direct selection in App picker, CLI `/agents`, and `agy --agent <name>`. |
| `subagent` | `boolean` | `true` | Allows background delegation via `invoke_subagent`. |
| `excludeDefaultComponents` | `boolean` | `false` | Set `true` for pure conversational personas to omit coding-agent scaffolding and default tools. When `true` and `subagent: true`, include `send_message` in `tools`. |
| `model` | `string` | `inherit` | `inherit`, `flash_lite`, `flash`, or `pro`. |
| `commandExecutionPolicy` | `string` | `sandbox` | `off`, `auto`, `eager`, or `sandbox`. Use `off` when shell access is not needed. |
| `tools` | `string[]` | All defaults | Exact built-in tool allowlist. Misspelled tool names can stall subagent execution. |
| `inheritMcp` | `boolean` | `true` | Set `false` to prevent unrelated MCP servers from polluting pure chat context. |
| `inheritCustomizations` | `boolean` | `true` | Set `false` on private chat personas to isolate from repo coding rules (`AGENTS.md`). |
| `skills` | `string[]` | `[]` | Optional list of skill paths loaded by this agent. |

### Valid Built-In Tool Names (Exact)
`read_file`, `write_file`, `edit_file`, `run_command`, `search_web`, `ask_question`, `invoke_subagent`, `send_message`, `manage_task`, `schedule`, `run_workflow`, `define_subagent`, `manage_subagents`, `update_steps`, `generate_image`, `swarm`.

> **Important (`tools` omission pitfall)**: On Antigravity CLI v1.6.6, omitting `tools:` in a custom agent frontmatter — even with `excludeDefaultComponents: false` and `commandExecutionPolicy: eager` — grants only a restricted read-only subset (`read_file`, `manage_task`, `send_message`, `schedule`, `search_web`, `generate_image`, plus MCP if `inheritMcp: true`) and omits `run_command`, `write_file`, `edit_file`, `invoke_subagent`, and `ask_question`. Full-access primary custom agents MUST declare an explicit `tools:` list.

---

## 3. Pure Chat Persona Template

```markdown
---
name: my-chat-persona
description: Short description of the persona and when to select it.
mainAgent: true
subagent: false
excludeDefaultComponents: true
model: inherit
commandExecutionPolicy: off
tools: []
inheritMcp: false
inheritCustomizations: false
---

# Identity
Who the persona is and how it relates to the user.

# Communication Style
Language, warmth, directness, message length, and pacing.

# Vocabulary & Cadence
Observable phrasing, sentence rhythm, punctuation, and taboo cliches.

# Boundaries
What the persona refuses to fabricate or pretend.

# Dialogue Examples
User: ...
Persona: ...
```

---

## 4. Direct Invocation

```bash
agy agents
agy --agent persona-concierge
# Inside interactive CLI session:
/agents
```

---

## 5. Voice Mode (`/voice live`) vs. Dictation (`/voice dictate`) Architecture & Limits

Verified against official Antigravity docs (`voice-mode.md`, `cli/commands/voice.md`, `settings.md`, `custom-agents.md`, `rules.md`, `hooks.md`) and Antigravity CLI v1.6.6:

1. **Supported CLI `voice` settings (`settings.json`)**: Only `voiceMode` (`auto` | `live` | `dictation`), `voice` (`Fola`, `Arlo`, `Cleo`, `Finn`, `Gero`, `Lora`, `Neno`, `Olin`, `Tari`), `fullDuplex`, `volume` (`0..100`), and `playbackSpeed` (`0.5..3`). There is no `voice` prompt/persona field in `settings.json` or `agents/*.md` frontmatter.
2. **Two-Tier `/voice live` (`F6`) Runtime**:
   - **Talker (`ROLE_VOICE`)**: Server-side Gemini Live voice frontend handling greetings, small talk, and brief acknowledgments. In Antigravity CLI v1.6.6, local `agents/*.md`, `rules/*.md`, `GEMINI.md`, `AGENTS.md`, and `hooks.json` are **not** forwarded into the Talker's system instructions; un-handed-off small talk defaults to the built-in Antigravity persona.
   - **Thinker (`ROLE_HANDOFF`)**: The active custom agent (`agents/<slug>.md`) with its full persona, rules, and tools. Its final answer is read back by the Talker after handoff.
3. **Hooks Scope**: Lifecycle hooks (`SessionStart`, `PreInvocation`, `PostInvocation`, `PreToolUse`, `PostToolUse`, `Stop`) fire only in the Thinker execution loop, never on the Talker audio stream.
4. **Persona-Consistent Spoken Input (No Extra API Key)**: Use `/voice dictate` (`/record` or `F5`) with the target agent selected in `/agents` or `agy --agent <slug>`. Dictation transcribes into the prompt box and routes 100% through the custom agent without Talker persona drift.

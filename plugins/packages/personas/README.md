# Personas Plugin (`@tupynambalucas-dev/plugin-personas`)

Opt-in multi-harness plugin providing first-instance conversational `mainAgent` personas, specialist sparring subagents, and the `persona-architect` skill for synthesizing new custom personas from style briefs or sanitized chat exports (including WhatsApp).

---

## 1. Custom Agents Catalog (`agents/`)

All agents in `agents/` are natively discovered by the Antigravity App (**Plugins > Installed > Custom Agents** and conversation agent picker), Antigravity CLI (`/agents` and `agy --agent <name>`), and Claude Code.

| Agent | `mainAgent` | `subagent` | Pure Chat (`excludeDefaultComponents`) | Role |
| :--- | :---: | :---: | :---: | :--- |
| [**`persona-concierge`**](./agents/persona-concierge.md) | `true` | `false` | `false` | Primary first-instance chat partner, conversational router, and persona studio coordinator. |
| [**`persona-stylist`**](./agents/persona-stylist.md) | `true` | `true` | `false` | Forensic tone-of-voice, cadence, and stylometry analyst for synthesizing new personas safely. |
| [**`devils-advocate`**](./agents/devils-advocate.md) | `true` | `true` | `true` | Socratic challenger and red-team sparring partner for stress-testing ideas and decisions. |
| [**`executive-coach`**](./agents/executive-coach.md) | `true` | `true` | `true` | Direct executive communication strategist for framing proposals, leadership, and negotiations. |
| [**`editorial-ghostwriter`**](./agents/editorial-ghostwriter.md) | `true` | `true` | `true` | Adaptive brand-voice writer drafting articles, messages, and long-form content without AI cliches. |
| [**`rubber-duck-mentor`**](./agents/rubber-duck-mentor.md) | `true` | `true` | `true` | Calm thinking partner for guided debugging, mental-model building, and structured learning. |
| [**`nicoly`**](./agents/nicoly.md) | `true` | `false` | `false` | Primary conversational and engineering persona (`pt-BR`, full tools/MCP/skills) synthesized from redacted WhatsApp stylometry. |

---

## 2. Dynamic Generator & Default Chat Switcher (`pnpm persona`)

Switch any bundled persona between **Default Chat** (active automatically via `rules/active-default-persona.md`, gitignored) and **Separate Agents** (`/agents` or `agy --agent <slug>`):

```bash
# List all personas and show active default chat override
pnpm persona list

# Set any persona as the active default chat (applies on next turn)
pnpm persona use nicoly

# Restore standard default chat (all personas stay available in /agents)
pnpm persona reset

# Dynamically generate a new persona from a redacted stylometry report
pnpm persona generate --slug my-persona --from-report report.json --mode both
```

---

## 3. Skills Catalog (`skills/`)

| Skill | Focus | Target Artifacts |
| :--- | :--- | :--- |
| [**`persona-architect`**](./skills/persona-architect/SKILL.md) | Authors and validates Antigravity Custom Agents (`agents/*.md`) and Python SDK personas from briefs or PII-redacted chat exports. | `~/.gemini/config/agents/<slug>/agent.md`, `.agents/agents/<slug>.md`, `plugins/packages/personas/agents/<slug>.md`, or Python SDK configs |

---

## 4. Usage

```bash
# List all discovered custom agents in Antigravity CLI
agy agents

# Start a direct chat session with Nicoly (full tools + persona)
agy --agent nicoly

# Start a direct chat session with the primary concierge persona
agy --agent persona-concierge

# Start a direct session with any specialist persona
agy --agent devils-advocate
agy --agent executive-coach
```

Inside an active Antigravity CLI session, type `/agents` to switch to any persona (automatically forking the conversation to preserve prior context).

---

## 5. Voice Mode (`/voice live`) vs. Dictation (`/voice dictate`)

Antigravity CLI v1.6.6 runs `/voice live` (`F6`) with a two-tier **Talker + Thinker** architecture:
- **Talker (`ROLE_VOICE`)**: Server-side Gemini Live voice frontend that answers greetings, small talk, and acknowledgments directly. In Antigravity CLI v1.6.6, local custom agents (`agents/*.md`), `rules/*.md`, `GEMINI.md`, `AGENTS.md`, and `hooks.json` are **not** passed into the Talker's system prompt, so direct small talk without a handoff falls back to the built-in Antigravity voice persona.
- **Thinker (`ROLE_HANDOFF`)**: The selected custom agent (for example `nicoly`), which runs with full persona instructions and tools whenever a spoken request triggers a handoff.
- **Consistent Voice Workflow on Google AI Pro**: Use **Voice Dictation** (`F5`, `/voice dictate`, or `/record`) with `nicoly` selected (via `/agents` or `agy --agent nicoly`). Speech streams straight into the prompt box and goes directly to the selected persona with zero Talker override and no separate API key.

---

## 6. Privacy & Storage Placement

- **Reusable / Organizational Personas**: Store inside `plugins/packages/personas/agents/<slug>.md` (versioned in Git).
- **Personal / Private Personas (e.g., WhatsApp exports)**: Generate strictly into `~/.gemini/config/agents/<slug>/agent.md` (local user scope, outside Git) unless explicitly curated and PII-redacted inside the plugin. Keep raw exports under gitignored `personas/raw/` only.

---

## 7. Verification Gates

```bash
agy plugin validate plugins/packages/personas --strict
node plugins/packages/personas/skills/persona-architect/scripts/validate-persona.mjs plugins/packages/personas/agents --repo
pnpm plugins:audit-tokens
pnpm plugins:build
```

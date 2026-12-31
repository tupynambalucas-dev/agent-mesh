# Antigravity Python SDK Persona Patterns (`google-antigravity`)

Reference patterns for running custom personas programmatically as interactive CLI REPLs, messaging bots (WhatsApp/Discord/Web), or multi-persona simulations.

Sources:
- `https://antigravity.google/docs/sdk/personas.md`
- `https://antigravity.google/docs/sdk/tools.md`
- `https://antigravity.google/docs/sdk/lifecycle.md`
- `https://antigravity.google/docs/sdk/subagents.md`

---

## 1. Choosing `system_instructions`

| Class | Default Scaffolding | Best Fit |
| :--- | :--- | :--- |
| `TemplatedSystemInstructions(identity=..., sections=[...])` | Preserved | Production personas that still use workspace files, skills, or tools. |
| `CustomSystemInstructions(text=..., title=...)` | Replaced completely | Pure conversational bots or strict token-controlled personas where coding-agent framing must be absent. |

```python
from google.antigravity import (
    Agent,
    AgentBehavior,
    BuiltinTools,
    CapabilitiesConfig,
    CustomSystemInstructions,
    LocalAgentConfig,
)
from google.antigravity.utils.interactive import run_interactive_loop

config = LocalAgentConfig(
    system_instructions=CustomSystemInstructions(
        text="<identity>You are a concise, warm conversational partner.</identity>",
        title="persona_prompt",
    ),
    save_dir="./sessions",
    capabilities=CapabilitiesConfig(
        agent_behavior=AgentBehavior.INTERACTIVE,
        enabled_tools=BuiltinTools.none(),
    ),
)

await run_interactive_loop(config)
```

---

## 2. Human-in-the-Loop Clarifications (`ASK_QUESTION`)

Enabling `ask_question` requires all three settings together:
1. `enabled_tools=[*BuiltinTools.default(), BuiltinTools.ASK_QUESTION]`
2. `agent_behavior=AgentBehavior.INTERACTIVE`
3. `hooks=[interactive.AskQuestionHook()]` (terminal) or a custom `@hooks.on_interaction` handler (web/bot UI).

---

## 3. Tone Enforcement with `@hooks.stop`

Use `@hooks.stop` to verify persona compliance before finalizing a turn (always guard `args.continuation_count == 0` so loops terminate cleanly):

```python
from google.antigravity import hooks, types

@hooks.stop
async def enforce_concise_voice(args: types.StopArgs) -> types.StopHookResult:
    if args.continuation_count == 0 and len(args.response_text) > 1200:
        return types.StopHookResult(
            decision=types.StopDecision.CONTINUE,
            reason="Rewrite the reply in under 600 characters while keeping the persona voice.",
        )
    return types.StopHookResult(decision=types.StopDecision.ALLOW_STOP)
```

---

## 4. In-Memory Skills vs Filesystem Skills

- Pass `skills_paths=[...]` OR `inline_skills=[InlineSkill(...)]` on `LocalAgentConfig` (they are mutually exclusive).
- For multi-persona orchestration inside one app, register specialist `types.SubagentConfig` entries with isolated `system_instructions`, `model`, `tools`, and `skills_config`.

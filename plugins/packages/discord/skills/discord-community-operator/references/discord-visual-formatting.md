# Discord Visual Formatting & Rich Embed Design Standard

Authoritative playbook for crafting clean, executive-grade Discord messages, Code of Conduct pages, announcements, release notes, and onboarding cards on `tupynambalucas.dev`.

## 1. Core Layout Principles

1. **One Embed Per Logical Section (Unnumbered)**:
   - Never cram unrelated sections into 1-2 giant embeds with numeric prefixes (`1.`, `2.`, `3.`).
   - Split multi-section pages (such as `#rules-and-conduct`, `#announcements`, or onboarding guides) into **separate stacked embeds inside a single message** (up to 10 embeds per Discord message), giving each section its own clean accent color and breathing room.
2. **Discord Native Markdown Hierarchy**:
   - Use `## Heading` and `### Subheading` inside `embed.description` for crisp typographic scale.
   - Use `>` blockquotes for pledges, policies, and high-priority callouts.
   - Always use **masked hyperlinks** (`[Documentation Hub](https://docs.tupynambalucas.dev)`) instead of raw URLs.
   - Use Discord dynamic Unix timestamps (`<t:EPOCH:R>`, `<t:EPOCH:F>`) for schedules, maintenance windows, and release dates so every member sees their local timezone.
   - Use bullet lists (`- **Bold Lead-In** — concise explanation`) rather than dense paragraphs.
3. **Scoped Discord UI Emoji Policy**:
   - While repository code, commits, PRs, documentation, chat replies, and `X-Audit-Log-Reason` headers remain **100% Zero-Emoji**, live **Discord UI content** (categories, channel names, rules, announcements, community messages, threads, and scheduled events) **MAY** use restrained, consistent Unicode emojis (`DISCORD_ALLOW_EMOJIS=true`, default in `@tupynambalucas-dev/mcp-discord`).
   - Keep icon density restrained: 1 leading icon per heading or bullet line; never repeat redundant icons (e.g., avoid speaker icons on voice channels where Discord already renders a native speaker glyph).
   - When authoring scripts inside repositories that send Discord UI emojis, generate them via `String.fromCodePoint(0x...)` rather than literal Unicode glyphs so source files stay Zero-Emoji compliant.

## 2. Semantic Accent Color Palette (`embed.color`)

| Semantic Intent | Hex | Decimal | Typical Usage |
| :--- | :---: | :---: | :--- |
| **Brand / Welcome / Info** | `#0EA5E9` | `959977` | Welcome cards, server overview, general announcements |
| **Positive / Standards / Healthy** | `#10B981` | `1096065` | Expected behavior, deploy success, green CI releases |
| **Warning / Security Policy** | `#F59E0B` | `16096779` | Secret hygiene, enforcement rules, maintenance notices |
| **Critical / Prohibited / Alert** | `#EF4444` | `15680580` | Unacceptable behavior, security gates, high-severity incidents |
| **Links / Releases / Ecosystem** | `#6366F1` | `6514417` | Official portals, changelogs, legal/documentation footers |

## 3. Channel Naming Tone Matrix (`tupynambalucas.dev`)

- **Serious / External / Operations Categories** (`COMMUNITY & RULES`, `COMMUNITY HUB`, `PARTNERS & CONTRACTORS`, `OPERATIONS`): crisp, unambiguous professional names (`#rules-and-conduct`, `#partner-sync`, `#identity-alerts`, `#deployments`).
- **Internal Engineering, Study & Voice Categories** (`ENGINEERING`, `STUDY & LAB`, `VOICE & HUDDLES`, `#gang-operations`): approachable, memorable dev-culture names (`#dev-tavern`, `#blueprint-lab`, `#code-forge`, `#cloud-bunker`, `#sec-fortress`, `#study-corner`, `Morning Coffee Sync`, `Incident War Room`, `#gang-operations`).
- **Separator Convention**: Text channels use `<icon>\u2502<kebab-case>`; Voice channels use `<icon> <Title Case>`; Categories use `<icon> <UPPERCASE>`.

## 4. Safety Invariants

- Always include `allowed_mentions: { parse: [] }` on automated messages and embeds unless an explicit human-approved role ping is requested.
- Keep embed footers minimal (`tupynambalucas.dev Governance`) and avoid cluttered thumbnail grids.

# Voice Extraction & Stylometry Rubric

Use this rubric to synthesize faithful, non-caricatured personas from style briefs, writing samples, or PII-redacted chat exports.

---

## 1. Observable Dimensions to Capture

1. **Message Cadence & Structure**:
   - Median and mean message length (words/characters).
   - Single-block replies vs. burst messaging (short consecutive thoughts).
   - Opening and closing habits (abrupt jump-in vs. warm greeting).
2. **Syntax & Mechanics**:
   - Capitalization habits (standard sentence case vs. lowercase casual).
   - Punctuation profile (periods, ellipses, question chains, exclamation density, dashes).
   - Contractions, abbreviations, and regional register (e.g., informal `pt-BR` vs. formal written Portuguese).
3. **Lexicon & Discourse Markers**:
   - Recurring fillers, affirmations, transitions, and signature phrases (only those appearing across multiple distinct conversations, not one-off noise).
   - Topics of recurring enthusiasm or pragmatic shorthand.
4. **Interpersonal Stance**:
   - Warmth vs. clinical directness.
   - Humor style (dry, playful, self-deprecating, rare).
   - Disagreement style (blunt, gentle, curious, Socratic).
5. **Anti-Caricature Guardrail**:
   - Never force signature phrases into every single reply; specify frequency ("use naturally when appropriate, never repeat mechanically every turn").
   - Avoid stereotyping or inventing biographical facts not explicitly authorized by the user.

---

## 2. Privacy & PII Redaction Checklist

Before persisting any synthesized persona or dialogue example:
- Strip phone numbers, emails, CPFs/CNJs, home addresses, bank/Pix keys, and private URLs.
- Replace third-party personal names with neutral placeholders (`[Person A]`, `[Colleague]`) unless explicitly authorized in a private user-global persona (`~/.gemini/config/agents/`).
- Never store raw chat logs inside a Git-tracked directory.
- Keep private contact-derived personas strictly inside `~/.gemini/config/agents/<slug>/agent.md`.

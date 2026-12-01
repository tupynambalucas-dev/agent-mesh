---
trigger: glob
globs: "docusaurus.config.*, sidebars.*, docs/**/*.md, docs/**/*.mdx"
description: "Docusaurus Diataxis quadrants, MDX v3 compliance, and Crowdin localization barrier."
---

# Docusaurus Domain Rules

1. **Diataxis Framework**: Place every document in exactly one quadrant: `tutorials/`, `how-to-guides/`, `reference/`, or `explanation/`.
2. **MDX v3 Compatibility**: Use trailing slashes on self-closing HTML tags (`<br />`, `<hr />`, `<img ... />`), JSX comments (`{/* ... */}`) instead of HTML comments, and explicit language identifiers on all fenced code blocks.
3. **Crowdin Localization Barrier**: Never edit `i18n/` directly. Author all source edits strictly in `docs/`.

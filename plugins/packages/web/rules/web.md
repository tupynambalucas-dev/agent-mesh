---
trigger: model_decision
description: "Apply when automating browsers, inspecting live pages, pairing with desktop Chrome, or scraping web content."
---

# Web Automation Domain Rules

1. **Multi-Mode Playwright**: Respect `PLAYWRIGHT_MODE` (`extension` for non-intrusive developer browser pairing; `headless` for isolated `${PLUGIN_DATA}/browser-profile` automation).
2. **Snapshot-Driven Navigation**: Prefer `browser_snapshot` with accessible roles/`data-testid` over blind coordinate clicks.
3. **Settle Discipline**: Wait for DOM/network settle via `browser_wait_for` after mutations; never use static sleep timers. Dismiss dialogs/banners proactively.

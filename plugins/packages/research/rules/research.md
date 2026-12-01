---
trigger: model_decision
description: "Apply when researching library docs, APIs, SDKs, or web pages using Context7 or Firecrawl."
---

# Research Domain Rules

1. **Proactive Upstream Verification**: Autonomously use `context7` (`resolve-library-id`, `query-docs`) and `firecrawl` (`search`, `scrape`, `map`, `crawl`) instead of speculating on library APIs or types.
2. **Source Attribution**: Cite canonical URLs or library IDs for every verified fact or API signature.
3. **Token-Conservation Scraping**: Enable `onlyMainContent: true` on Firecrawl scrapes and run `map` before multi-page `crawl`.

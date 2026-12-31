#!/usr/bin/env node

/**
 * Research Domain Enforcement Hook - SessionStart
 * Injects guidance reminding the agent of Rule 0: Autonomous Research Mandate.
 */

const fs = require('fs');

function main() {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    let payload = {};
    try {
      payload = JSON.parse(input);
    } catch (e) {}
    const msg = "Domain Mandate Active (research): For external documentation, API syntax, or web lookups, autonomously use research_context7 (resolve-library-id, query-docs) or research_firecrawl (search, scrape, crawl). Cite canonical source URLs.";
    const isPortable = Boolean(payload.hook_event_name);
    const output = isPortable
      ? { additional_context: msg }
      : { injectSteps: [{ systemMessage: { systemMessage: msg } }] };
    process.stdout.write(JSON.stringify(output));
  });
}

main();

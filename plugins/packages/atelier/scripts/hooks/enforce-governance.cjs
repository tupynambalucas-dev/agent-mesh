#!/usr/bin/env node

/**
 * Atelier AI Governance Enforcement Hook - PreToolUse
 * Validates 3-layer context router ceiling and zero-emoji invariant on file mutations.
 */

const EMOJI_REGEX = /[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F1E0}-\u{1F1FF}]/u;

function main() {
  let input = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', chunk => { input += chunk; });
  process.stdin.on('end', () => {
    let payload = {};
    try {
      payload = JSON.parse(input);
    } catch (e) {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      return;
    }

    if (process.env.MESH_ALLOW_UNSAFE_ATELIER === '1') {
      process.stdout.write(JSON.stringify({ decision: 'allow' }));
      return;
    }

    const toolName = payload.toolCall?.name || payload.tool_name || '';
    if (['write_file', 'write_to_file', 'edit_file', 'replace_file_content', 'multi_replace_file_content', 'Write', 'Edit'].includes(toolName)) {
      const args = payload.toolCall?.args || payload.tool_input || {};
      const filePath = args.Path || args.TargetFile || args.file_path || args.path || '';
      const content = args.Content || args.Replacement || args.ReplacementContent || args.CodeContent || args.content || args.new_string || '';

      // 1. Check for 3-layer ceiling violation and root plans/ prohibition
      const normalizedPath = filePath.replace(/\\/g, '/');
      const isAgentsMd = /(^|\/)AGENTS\.md$/i.test(normalizedPath);
      const isRouterOrReadme = /(^|\/)(AGENTS\.md|README\.md)$/i.test(normalizedPath);
      const isDiataxisQuadrant = /\/(docs|references)\/(tutorials|how-to-guides|reference|explanation)\//i.test(normalizedPath);
      const isPlanningContainer = /\/\.agents\/(analyses|plans|reports)\//i.test(normalizedPath);
      const isIntermediateGroupingRoot = /\/(mcp\/(servers|core)|plugins\/(packages|core))\/(AGENTS|README)\.md$/i.test(normalizedPath);
      const isRootPlansDir = /\/plans\//i.test(normalizedPath) && !/\/\.agents\/plans\//i.test(normalizedPath);

      if (isRootPlansDir) {
        process.stdout.write(JSON.stringify({
          decision: 'deny',
          reason: 'Architectural Plan Storage Invariant: Creating or modifying artifacts inside a root "plans/" directory is strictly prohibited. All plans, analyses, and reports must reside inside "<target-repo>/.agents/plans/pending/<plan-slug>/" of the respective repository.'
        }));
        return;
      }

      // 1b. Enforce 4-state lifecycle folder taxonomy on new plan writes under .agents/plans/
      if (['write_file', 'write_to_file', 'Write'].includes(toolName) && /\/\.agents\/plans\//i.test(normalizedPath)) {
        const hasLifecycleSuite = /\/\.agents\/plans\/(pending|backlog|completed|superseded)\/[^/]+\/.+/i.test(normalizedPath);
        if (!hasLifecycleSuite) {
          process.stdout.write(JSON.stringify({
            decision: 'deny',
            reason: 'Plan Lifecycle Folder Invariant: New plan artifacts under ".agents/plans/" MUST be written inside a modular suite folder at "<target-repo>/.agents/plans/{pending,backlog,completed,superseded}/<plan-slug>/" (use pending/<plan-slug>/ for active plans or backlog/<plan-slug>/ for deferred future plans).'
          }));
          return;
        }
      }

      if ((isRouterOrReadme && isDiataxisQuadrant) || (isAgentsMd && isPlanningContainer) || isIntermediateGroupingRoot) {
        process.stdout.write(JSON.stringify({
          decision: 'deny',
          reason: 'Bounded Context 3-Layer Ceiling: Creating AGENTS.md inside planning/reporting hubs (.agents/plans/), or AGENTS.md/README.md inside Diataxis documentation quadrants or intermediate grouping containers (mcp/servers, mcp/core, plugins/packages, plugins/core) is strictly prohibited.'
        }));
        return;
      }

      // 2. Check for zero-emoji invariant (with strict scoped exception for client Google Docs master plans: plano-mestre-*.md)
      const isClientMasterPlan = /(^|\/)plano-mestre-[^/]+\.md$/i.test(normalizedPath);
      const chunks = [];
      if (content) chunks.push(content);
      if (Array.isArray(args.Edits)) {
        for (const ed of args.Edits) {
          if (ed && typeof ed.Replacement === 'string') chunks.push(ed.Replacement);
        }
      }

      for (const chunk of chunks) {
        if (!EMOJI_REGEX.test(chunk)) continue;
        if (isClientMasterPlan) {
          // Emojis allowed ONLY in H1 title, top metadata/description, and Sumario (strictly before first numbered section '## 1.' or any '## <n>.' / '### <n>.')
          const firstNumberedSectionIdx = chunk.search(/^#{2,6}\s+\d+\./m);
          const hasOnlyTopOrToc = /^#\s+|^>\s+|##\s+.*Sum[aá]rio/im.test(chunk);
          const bodyPortion = firstNumberedSectionIdx >= 0 ? chunk.slice(firstNumberedSectionIdx) : (hasOnlyTopOrToc ? '' : chunk);
          if (EMOJI_REGEX.test(bodyPortion)) {
            process.stdout.write(JSON.stringify({
              decision: 'deny',
              reason: 'Scoped-Emoji Invariant (plano-mestre-*.md): Emojis are permitted ONLY in the H1 title, top metadata/description, and Sumario — never inside numbered section headings or body.'
            }));
            return;
          }
        } else {
          process.stdout.write(JSON.stringify({
            decision: 'deny',
            reason: 'Zero-Emoji Invariant: Emojis are strictly forbidden across all files, code comments, and documentation.'
          }));
          return;
        }
      }
    }

    process.stdout.write(JSON.stringify({ decision: 'allow' }));
  });
}

main();

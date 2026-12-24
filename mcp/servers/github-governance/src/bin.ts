#!/usr/bin/env node

import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { parseScopeArg, registerToolHandlers } from './tools/index.js';

async function main() {
  if (process.argv.includes('--http') || process.env.MCP_TRANSPORT === 'http') {
    await import('./index.js');
    return;
  }

  const scope = parseScopeArg(process.argv.slice(2), process.env.MCP_SCOPE);

  const server = new Server(
    {
      name: `github-governance-mcp-${scope}`,
      version: '1.3.0',
    },
    {
      capabilities: {
        tools: {},
      },
    },
  );

  registerToolHandlers(server, scope);

  const transport = new StdioServerTransport();
  await server.connect(transport);
  process.stderr.write(`GitHub Governance MCP server running on stdio (scope=${scope})\n`);
}

main().catch((err: unknown) => {
  const message = err instanceof Error ? err.message : String(err);
  process.stderr.write(`Fatal error: ${message}\n`);
  process.exit(1);
});

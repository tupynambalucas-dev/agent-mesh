import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createDiscordMcpServer, resolveRuntimeOptions } from './server.js';

async function main(): Promise<void> {
  const options = resolveRuntimeOptions(process.argv.slice(2));
  const server = createDiscordMcpServer(options);
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  process.stderr.write(`[mcp-discord] Fatal error: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});

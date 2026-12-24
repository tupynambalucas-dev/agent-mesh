import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { config } from '@tupynambalucas-dev/mcp-core-github';
import Fastify from 'fastify';
import { parseScopeArg, registerToolHandlers } from './tools/index.js';

const fastify = Fastify({ logger: true });
const scope = parseScopeArg(process.argv.slice(2), process.env.MCP_SCOPE);

fastify.all('/mcp', async (req, reply) => {
  try {
    reply.hijack();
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
    const requestTransport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    await server.connect(requestTransport);
    await requestTransport.handleRequest(req.raw, reply.raw, req.body ?? undefined);
  } catch (err) {
    fastify.log.error(err);
  }
});

fastify.get('/health', () => {
  return { status: 'healthy', service: 'github-governance-mcp', scope };
});

fastify.listen({ port: config.PORT, host: '0.0.0.0' }, (err) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  fastify.log.info(`GitHub Governance MCP Server listening on port ${config.PORT} (scope=${scope})`);
});

import Fastify from 'fastify';
import { SSEServerTransport } from '@modelcontextprotocol/sdk/server/sse.js';
import { createDiscordMcpServer, resolveRuntimeOptions } from './server.js';

const app = Fastify({ logger: false });
const port = Number(process.env.PORT ?? 8080);
const host = process.env.HOST ?? '127.0.0.1';
const httpToken = process.env.DISCORD_MCP_HTTP_TOKEN?.trim();

const transports = new Map<string, SSEServerTransport>();

app.get('/health', async () => ({ status: 'ok', server: 'discord-mcp' }));

app.get('/sse', async (request, reply) => {
  if (httpToken && request.headers.authorization !== `Bearer ${httpToken}`) {
    return reply.code(401).send({ error: 'Unauthorized' });
  }
  const transport = new SSEServerTransport('/messages', reply.raw);
  transports.set(transport.sessionId, transport);
  reply.raw.on('close', () => {
    transports.delete(transport.sessionId);
  });
  const server = createDiscordMcpServer(resolveRuntimeOptions(process.argv.slice(2)));
  await server.connect(transport);
  return reply;
});

app.post('/messages', async (request, reply) => {
  if (httpToken && request.headers.authorization !== `Bearer ${httpToken}`) {
    return reply.code(401).send({ error: 'Unauthorized' });
  }
  const sessionId = (request.query as { sessionId?: string }).sessionId;
  const transport = sessionId ? transports.get(sessionId) : undefined;
  if (!transport) {
    return reply.code(404).send({ error: 'Session not found' });
  }
  await transport.handlePostMessage(request.raw, reply.raw, request.body);
  return reply;
});

app.listen({ port, host }).catch((err) => {
  process.stderr.write(`[mcp-discord:http] Failed to start: ${String(err)}\n`);
  process.exit(1);
});

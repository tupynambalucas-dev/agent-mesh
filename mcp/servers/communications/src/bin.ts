import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, type Tool } from '@modelcontextprotocol/sdk/types.js';
import {
  AlertChannelSchema,
  AppDriftPointerSchema,
  createRestClient,
  errorResult,
  okJson,
  READ_ONLY_ANNOTATIONS,
  SeveritySchema,
  stripUnicodeEmojis,
  WRITE_ANNOTATIONS,
  type McpToolAnnotations,
} from '@tupynambalucas-dev/mcp-core-communications';

const DEFAULT_BASE_URL = 'https://notify.tupynambalucas.dev';

function createEdgeClient() {
  let baseUrl = process.env.NOTIFICATIONS_BASE_URL?.trim() || DEFAULT_BASE_URL;
  while (baseUrl.endsWith('/')) baseUrl = baseUrl.slice(0, -1);
  const publicClient = createRestClient({ baseUrl });
  const authClient = createRestClient({
    baseUrl,
    defaultHeaders: () => {
      const apiKey = process.env.NOTIFICATIONS_API_KEY?.trim();
      if (!apiKey) {
        throw new Error(
          'NOTIFICATIONS_API_KEY is not configured. Store it in Infisical (/communications/notifications) or local .env.',
        );
      }
      return { Authorization: `Bearer ${apiKey}` };
    },
  });
  return { publicClient, authClient };
}

const TOOLS: Array<Tool & { annotations?: McpToolAnnotations }> = [
  {
    name: 'notifications_health',
    description: 'Check liveness and bound channels (email, discord*, turnstile, apiKey) on notify.tupynambalucas.dev.',
    annotations: READ_ONLY_ANNOTATIONS,
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'notifications_dispatch_alert',
    description: 'Dispatch a structured platform alert to contact, identity, prs, security, deploys, releases, or changelogs.',
    annotations: WRITE_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      required: ['channel', 'severity', 'title', 'summary'],
      properties: {
        channel: { type: 'string', enum: ['contact', 'identity', 'prs', 'security', 'deploys', 'releases', 'changelogs'] },
        severity: { type: 'string', enum: ['info', 'warning', 'critical', 'success'] },
        title: { type: 'string' },
        summary: { type: 'string' },
        source: { type: 'string' },
        details: { type: 'object' },
        actionUrl: { type: 'string' },
        url: { type: 'string' },
        sendEmail: { type: 'boolean' },
      },
    },
  },
  {
    name: 'notifications_dispatch_app_change',
    description: 'Dispatch a strict Zero-Leakage app drift pointer linking to identity-portal.tupynambalucas.dev/apps/<slug>/drift.',
    annotations: WRITE_ANNOTATIONS,
    inputSchema: {
      type: 'object',
      required: ['provider', 'appSlug', 'appName', 'driftCount', 'severity', 'trigger', 'portalDriftUrl'],
      properties: {
        provider: { type: 'string', enum: ['github', 'gcloud', 'discord', 'meta'] },
        appSlug: { type: 'string' },
        appName: { type: 'string' },
        driftCount: { type: 'number' },
        severity: { type: 'string', enum: ['warning', 'critical'] },
        trigger: { type: 'string', enum: ['cron', 'push', 'manual'] },
        portalDriftUrl: { type: 'string' },
        commitSha: { type: 'string' },
      },
    },
  },
];

async function main(): Promise<void> {
  const { publicClient, authClient } = createEdgeClient();
  const server = new Server(
    { name: 'communications-mcp', version: '1.0.0' },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));

  server.setRequestHandler(CallToolRequestSchema, async (req) => {
    const args = (req.params.arguments ?? {}) as Record<string, unknown>;
    try {
      if (req.params.name === 'notifications_health') {
        const res = await publicClient.request({ method: 'GET', path: '/api/health' });
        return okJson(res);
      }
      if (req.params.name === 'notifications_dispatch_alert') {
        const channel = AlertChannelSchema.parse(args.channel);
        const severity = SeveritySchema.parse(args.severity);
        const actionUrl = args.actionUrl || args.url;
        const res = await authClient.request({
          method: 'POST',
          path: '/api/notify',
          body: {
            channel,
            severity,
            title: stripUnicodeEmojis(String(args.title)),
            summary: stripUnicodeEmojis(String(args.summary)),
            ...(args.source ? { source: stripUnicodeEmojis(String(args.source)) } : {}),
            ...(args.details ? { details: args.details } : {}),
            ...(actionUrl ? { actionUrl: String(actionUrl) } : {}),
            ...(args.sendEmail !== undefined ? { sendEmail: Boolean(args.sendEmail) } : {}),
          },
        });
        return okJson(res);
      }
      if (req.params.name === 'notifications_dispatch_app_change') {
        const payload = AppDriftPointerSchema.parse(args);
        const res = await authClient.request({
          method: 'POST',
          path: '/api/notify/app-change',
          body: payload,
        });
        return okJson(res);
      }
      return errorResult(`Unknown tool: ${req.params.name}`);
    } catch (err) {
      return errorResult(err);
    }
  });

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  process.stderr.write(`[mcp-communications] Fatal error: ${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
});

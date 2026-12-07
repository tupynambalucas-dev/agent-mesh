import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { CallToolRequestSchema, ListToolsRequestSchema, type Tool } from '@modelcontextprotocol/sdk/types.js';
import {
  buildDryRunResult,
  DESTRUCTIVE_ANNOTATIONS,
  errorResult,
  okJson,
  parseBooleanFlag,
  parseCsvList,
  READ_ONLY_ANNOTATIONS,
  WRITE_ANNOTATIONS,
  type McpToolAnnotations,
} from '@tupynambalucas-dev/mcp-core-communications';
import { createMetaClient, type MetaClient } from './acl/meta-client.js';

export type MetaToolset = 'diagnostics' | 'whatsapp' | 'instagram';
const ALL_TOOLSETS: readonly MetaToolset[] = ['diagnostics', 'whatsapp', 'instagram'];

interface MetaToolSpec {
  toolset: MetaToolset;
  readOnly: boolean;
  definition: Tool & { annotations?: McpToolAnnotations };
  handler: (client: MetaClient, args: Record<string, unknown>) => Promise<unknown>;
}

const TOOL_SPECS: readonly MetaToolSpec[] = [
  // === DIAGNOSTICS ===
  {
    toolset: 'diagnostics',
    readOnly: true,
    definition: {
      name: 'meta_debug_token',
      description: 'Inspect configured Meta System User token validity, scopes, and expiration without echoing plaintext tokens.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: {} },
    },
    handler: async (c) => {
      const token = process.env.META_SYSTEM_USER_TOKEN?.trim();
      if (!token) throw new Error('META_SYSTEM_USER_TOKEN is not configured.');
      const res = await c.request<{ data?: Record<string, unknown> }>({
        method: 'GET',
        path: '/debug_token',
        query: { input_token: token },
      });
      return { graphVersion: c.getGraphVersion(), tokenInfo: res.data ?? res };
    },
  },
  {
    toolset: 'diagnostics',
    readOnly: true,
    definition: {
      name: 'meta_get_app_subscriptions',
      description: 'List active Meta webhook subscriptions for the configured Meta App.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { appId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const appId = c.resolveAppId(a.appId as string | undefined);
      return c.request({ method: 'GET', path: `/${appId}/subscriptions` });
    },
  },
  {
    toolset: 'diagnostics',
    readOnly: true,
    definition: {
      name: 'meta_verify_webhook_signature',
      description: 'Verify X-Hub-Signature-256 HMAC signature against raw webhook body using META_APP_SECRET.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['rawBody', 'signatureHeader'],
        properties: {
          rawBody: { type: 'string' },
          signatureHeader: { type: 'string' },
        },
      },
    },
    handler: async (c, a) => c.verifyWebhookSignature(String(a.rawBody), String(a.signatureHeader)),
  },

  // === WHATSAPP BUSINESS CLOUD API ===
  {
    toolset: 'whatsapp',
    readOnly: true,
    definition: {
      name: 'meta_wa_list_phone_numbers',
      description: 'List registered WhatsApp Business phone numbers under the WABA.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { wabaId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const wabaId = c.resolveWabaId(a.wabaId as string | undefined);
      return c.request({ method: 'GET', path: `/${wabaId}/phone_numbers` });
    },
  },
  {
    toolset: 'whatsapp',
    readOnly: true,
    definition: {
      name: 'meta_wa_list_templates',
      description: 'List WhatsApp HSM message templates and their approval status.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: { wabaId: { type: 'string' }, limit: { type: 'number' } },
      },
    },
    handler: async (c, a) => {
      const wabaId = c.resolveWabaId(a.wabaId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/${wabaId}/message_templates`,
        query: { limit: Math.min(Number(a.limit ?? 50), 100) },
      });
    },
  },
  {
    toolset: 'whatsapp',
    readOnly: false,
    definition: {
      name: 'meta_wa_create_template',
      description: 'Submit a new WhatsApp HSM message template for Meta review.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name', 'language', 'category', 'components'],
        properties: {
          wabaId: { type: 'string' },
          name: { type: 'string' },
          language: { type: 'string' },
          category: { type: 'string', enum: ['UTILITY', 'MARKETING', 'AUTHENTICATION'] },
          components: { type: 'array', items: { type: 'object' } },
        },
      },
    },
    handler: async (c, a) => {
      const wabaId = c.resolveWabaId(a.wabaId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/${wabaId}/message_templates`,
        body: {
          name: String(a.name),
          language: String(a.language),
          category: String(a.category),
          components: a.components,
        },
      });
    },
  },
  {
    toolset: 'whatsapp',
    readOnly: false,
    definition: {
      name: 'meta_wa_delete_template',
      description: 'Delete a WhatsApp HSM message template by name (dryRun=true by default).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['name'],
        properties: {
          wabaId: { type: 'string' },
          name: { type: 'string' },
          dryRun: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const wabaId = c.resolveWabaId(a.wabaId as string | undefined);
      const name = String(a.name);
      if (a.dryRun !== false) {
        return buildDryRunResult('meta_wa_delete_template', { wabaId, name }, `Would delete WhatsApp template '${name}'`);
      }
      return c.request({
        method: 'DELETE',
        path: `/${wabaId}/message_templates`,
        query: { name },
      });
    },
  },
  {
    toolset: 'whatsapp',
    readOnly: false,
    definition: {
      name: 'meta_wa_send_template',
      description: 'Send an approved WhatsApp HSM template message via Cloud API.',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['to', 'templateName', 'languageCode'],
        properties: {
          phoneNumberId: { type: 'string' },
          to: { type: 'string', description: 'Recipient E.164 digits without +' },
          templateName: { type: 'string' },
          languageCode: { type: 'string' },
          components: { type: 'array', items: { type: 'object' } },
        },
      },
    },
    handler: async (c, a) => {
      const phoneNumberId = c.resolvePhoneNumberId(a.phoneNumberId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/${phoneNumberId}/messages`,
        body: {
          messaging_product: 'whatsapp',
          to: String(a.to),
          type: 'template',
          template: {
            name: String(a.templateName),
            language: { code: String(a.languageCode) },
            ...(a.components ? { components: a.components } : {}),
          },
        },
      });
    },
  },

  // === INSTAGRAM GRAPH API ===
  {
    toolset: 'instagram',
    readOnly: true,
    definition: {
      name: 'meta_ig_get_account',
      description: 'Get Instagram Business Account metadata (username, followers, media count).',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: { type: 'object', properties: { igUserId: { type: 'string' } } },
    },
    handler: async (c, a) => {
      const igUserId = c.resolveIgUserId(a.igUserId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/${igUserId}`,
        query: { fields: 'id,username,name,followers_count,follows_count,media_count' },
      });
    },
  },
  {
    toolset: 'instagram',
    readOnly: true,
    definition: {
      name: 'meta_ig_list_media',
      description: 'List recent Instagram media items published on the Business Account.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: { igUserId: { type: 'string' }, limit: { type: 'number' } },
      },
    },
    handler: async (c, a) => {
      const igUserId = c.resolveIgUserId(a.igUserId as string | undefined);
      return c.request({
        method: 'GET',
        path: `/${igUserId}/media`,
        query: {
          fields: 'id,caption,media_type,permalink,timestamp',
          limit: Math.min(Number(a.limit ?? 20), 50),
        },
      });
    },
  },
  {
    toolset: 'instagram',
    readOnly: false,
    definition: {
      name: 'meta_ig_create_media_container',
      description: 'Create an Instagram media publishing container (image, reel, or carousel item).',
      annotations: WRITE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        properties: {
          igUserId: { type: 'string' },
          imageUrl: { type: 'string' },
          videoUrl: { type: 'string' },
          mediaType: { type: 'string', enum: ['IMAGE', 'REELS', 'CAROUSEL', 'STORIES'] },
          caption: { type: 'string' },
          isCarouselItem: { type: 'boolean' },
          children: { type: 'array', items: { type: 'string' } },
        },
      },
    },
    handler: async (c, a) => {
      const igUserId = c.resolveIgUserId(a.igUserId as string | undefined);
      return c.request({
        method: 'POST',
        path: `/${igUserId}/media`,
        body: {
          ...(a.imageUrl ? { image_url: String(a.imageUrl) } : {}),
          ...(a.videoUrl ? { video_url: String(a.videoUrl) } : {}),
          ...(a.mediaType ? { media_type: String(a.mediaType) } : {}),
          ...(a.caption ? { caption: String(a.caption) } : {}),
          ...(a.isCarouselItem ? { is_carousel_item: true } : {}),
          ...(a.children ? { children: a.children } : {}),
        },
      });
    },
  },
  {
    toolset: 'instagram',
    readOnly: true,
    definition: {
      name: 'meta_ig_get_container_status',
      description: 'Check processing status of an Instagram media container before publishing.',
      annotations: READ_ONLY_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['containerId'],
        properties: { containerId: { type: 'string' } },
      },
    },
    handler: async (c, a) =>
      c.request({
        method: 'GET',
        path: `/${String(a.containerId)}`,
        query: { fields: 'id,status_code,status' },
      }),
  },
  {
    toolset: 'instagram',
    readOnly: false,
    definition: {
      name: 'meta_ig_publish_media',
      description: 'Publish a prepared Instagram media container publicly (dryRun=true by default; requires explicit human confirmation).',
      annotations: DESTRUCTIVE_ANNOTATIONS,
      inputSchema: {
        type: 'object',
        required: ['creationId'],
        properties: {
          igUserId: { type: 'string' },
          creationId: { type: 'string' },
          dryRun: { type: 'boolean' },
        },
      },
    },
    handler: async (c, a) => {
      const igUserId = c.resolveIgUserId(a.igUserId as string | undefined);
      const creationId = String(a.creationId);
      if (a.dryRun !== false) {
        return buildDryRunResult(
          'meta_ig_publish_media',
          { igUserId, creationId },
          `Would publicly publish Instagram media container ${creationId}`,
        );
      }
      return c.request({
        method: 'POST',
        path: `/${igUserId}/media_publish`,
        body: { creation_id: creationId },
      });
    },
  },
];

export interface MetaServerOptions {
  toolsets?: MetaToolset[];
  readOnly?: boolean;
}

export function resolveRuntimeOptions(argv: string[]): MetaServerOptions {
  let toolsetsRaw = process.env.META_MCP_TOOLSETS || 'all';
  let readOnly = parseBooleanFlag(process.env.META_MCP_READ_ONLY, false);

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--read-only') {
      readOnly = true;
    } else if (arg === '--toolsets' && argv[i + 1]) {
      toolsetsRaw = argv[i + 1]!;
      i += 1;
    } else if (arg?.startsWith('--toolsets=')) {
      toolsetsRaw = arg.slice('--toolsets='.length);
    }
  }

  const requested = parseCsvList(toolsetsRaw);
  const selected: MetaToolset[] =
    requested.length === 0 || requested.includes('all')
      ? [...ALL_TOOLSETS]
      : requested.map((name) => {
          if (!ALL_TOOLSETS.includes(name as MetaToolset)) {
            throw new Error(`Unknown Meta toolset '${name}'. Valid toolsets: ${ALL_TOOLSETS.join(', ')}, all.`);
          }
          return name as MetaToolset;
        });

  return { toolsets: selected, readOnly };
}

export function createMetaMcpServer(options: MetaServerOptions = {}): Server {
  const client = createMetaClient();
  const activeToolsets = new Set<MetaToolset>(options.toolsets ?? ALL_TOOLSETS);
  const readOnly = Boolean(options.readOnly);

  const activeSpecs = TOOL_SPECS.filter(
    (s) => activeToolsets.has(s.toolset) && (!readOnly || s.readOnly),
  );
  const specByName = new Map(activeSpecs.map((s) => [s.definition.name, s]));

  const server = new Server(
    { name: 'meta-mcp', version: '1.0.0' },
    { capabilities: { tools: {} } },
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: activeSpecs.map((s) => s.definition),
  }));

  server.setRequestHandler(CallToolRequestSchema, async (req) => {
    const spec = specByName.get(req.params.name);
    if (!spec) {
      return errorResult(`Unknown or disabled tool: ${req.params.name}`);
    }
    try {
      const result = await spec.handler(client, (req.params.arguments ?? {}) as Record<string, unknown>);
      return okJson(result);
    } catch (err) {
      return errorResult(err);
    }
  });

  return server;
}

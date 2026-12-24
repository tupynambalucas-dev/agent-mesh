import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

export const listOrgCustomPropertiesToolDefinition = {
  name: 'list_org_custom_properties',
  description: 'List organization custom property schema definitions and current values across repositories.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      include_values: { type: 'boolean', description: 'Also fetch per-repository property values', default: true },
      per_page: { type: 'number', description: 'Results per page for repository values (max 100)', default: 50 },
    },
  },
};

export const upsertOrgCustomPropertiesSchemaToolDefinition = {
  name: 'upsert_org_custom_properties_schema',
  description: 'Create or update organization repository custom property schema definitions.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      properties: {
        type: 'array',
        description: 'Array of custom property schema definitions',
        items: {
          type: 'object',
          properties: {
            property_name: { type: 'string' },
            value_type: { type: 'string', enum: ['string', 'single_select', 'multi_select', 'true_false'] },
            required: { type: 'boolean' },
            default_value: { type: ['string', 'array', 'null'] },
            description: { type: ['string', 'null'] },
            allowed_values: { type: ['array', 'null'], items: { type: 'string' } },
            values_editable_by: { type: ['string', 'null'], enum: ['org_actors', 'org_and_repo_actors', null] },
          },
          required: ['property_name', 'value_type'],
        },
      },
    },
    required: ['properties'],
  },
};

export const setReposCustomPropertiesToolDefinition = {
  name: 'set_repos_custom_properties',
  description: 'Apply custom property values in batch across one or more organization repositories.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      repository_names: {
        type: 'array',
        items: { type: 'string' },
        description: 'List of repository names (without owner prefix)',
      },
      properties: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            property_name: { type: 'string' },
            value: { type: ['string', 'array', 'null'] },
          },
          required: ['property_name', 'value'],
        },
      },
    },
    required: ['repository_names', 'properties'],
  },
};

export async function handleListOrgCustomProperties(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    include_values: z.boolean().optional().default(true),
    per_page: z.number().min(1).max(100).optional().default(50),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const schemaRes = await octokit.request('GET /orgs/{org}/properties/schema', {
    org: parsed.org,
  });

  if (!parsed.include_values) {
    return formatMcpResponse({ org: parsed.org, schema: schemaRes.data });
  }

  const valuesRes = await octokit.request('GET /orgs/{org}/properties/values', {
    org: parsed.org,
    per_page: parsed.per_page,
  });

  return formatMcpResponse({
    org: parsed.org,
    schema: schemaRes.data,
    values: valuesRes.data,
  });
}

export async function handleUpsertOrgCustomPropertiesSchema(args: unknown) {
  const propDefSchema = z.object({
    property_name: z.string().min(1),
    value_type: z.enum(['string', 'single_select', 'multi_select', 'true_false']),
    required: z.boolean().optional(),
    default_value: z.union([z.string(), z.array(z.string()), z.null()]).optional(),
    description: z.string().nullable().optional(),
    allowed_values: z.array(z.string()).nullable().optional(),
    values_editable_by: z.enum(['org_actors', 'org_and_repo_actors']).nullable().optional(),
  });
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    properties: z.array(propDefSchema).min(1),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('PATCH /orgs/{org}/properties/schema', {
    org: parsed.org,
    properties: parsed.properties as never,
  });

  return formatMcpResponse(res.data);
}

export async function handleSetReposCustomProperties(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    repository_names: z.array(z.string().min(1)).min(1).max(30),
    properties: z
      .array(
        z.object({
          property_name: z.string().min(1),
          value: z.union([z.string(), z.array(z.string()), z.null()]),
        }),
      )
      .min(1),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  await octokit.request('PATCH /orgs/{org}/properties/values', {
    org: parsed.org,
    repository_names: parsed.repository_names,
    properties: parsed.properties,
  });

  return formatMcpResponse({
    updated: true,
    org: parsed.org,
    repository_names: parsed.repository_names,
    properties: parsed.properties,
  });
}

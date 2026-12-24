import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

const EXTENSION_PATTERN = /^\*\.[A-Za-z0-9._-]+$/;

export function validateRulesetRules(rules: Array<{ type: string; parameters?: Record<string, unknown> }>) {
  for (const rule of rules) {
    if (rule.type === 'file_extension_restriction') {
      const exts = rule.parameters?.restricted_file_extensions;
      if (!Array.isArray(exts) || exts.length === 0) {
        throw new Error(
          "Ruleset validation failed: 'file_extension_restriction' requires non-empty 'parameters.restricted_file_extensions'.",
        );
      }
      for (const ext of exts) {
        if (typeof ext !== 'string' || !EXTENSION_PATTERN.test(ext)) {
          throw new Error(
            `Ruleset validation failed: restricted_file_extensions entry '${String(ext)}' must match '*.ext' format (e.g., '*.pem', '*.key') to avoid GitHub HTTP 422.`,
          );
        }
      }
    }
  }
}

export const listRulesetsToolDefinition = {
  name: 'list_rulesets',
  description: 'List branch, tag, and push protection rulesets for a repository.',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      includes_parents: { type: 'boolean', description: 'Include org-level rulesets', default: true },
    },
    required: ['repo'],
  },
};

export const getRulesetToolDefinition = {
  name: 'get_ruleset',
  description: 'Retrieve details of a specific ruleset by ID.',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      ruleset_id: { type: 'number', description: 'The unique ruleset identifier' },
    },
    required: ['repo', 'ruleset_id'],
  },
};

export const upsertRepoRulesetToolDefinition = {
  name: 'upsert_repo_ruleset',
  description:
    'Create (POST) or update (PUT when ruleset_id is provided) a repository branch, tag, or push ruleset with pre-flight validation.',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      ruleset_id: { type: 'number', description: 'Existing ruleset ID to update; omit to create a new ruleset' },
      name: { type: 'string', description: 'Ruleset name (e.g., tag-protection-semver, push-guard-secrets-and-size)' },
      target: { type: 'string', enum: ['branch', 'tag', 'push'] },
      enforcement: { type: 'string', enum: ['disabled', 'active', 'evaluate'], default: 'active' },
      conditions: { type: 'object', description: 'Ruleset conditions (e.g., ref_name include/exclude)' },
      rules: {
        type: 'array',
        description: 'Array of GitHub ruleset rule objects',
        items: { type: 'object' },
      },
      bypass_actors: {
        type: 'array',
        description: 'Optional bypass actor definitions',
        items: { type: 'object' },
      },
    },
    required: ['repo', 'name', 'target', 'rules'],
  },
};

export const deleteRepoRulesetToolDefinition = {
  name: 'delete_repo_ruleset',
  description: 'Permanently delete a repository ruleset by ID (destructive: requires confirm_delete=true).',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      ruleset_id: { type: 'number', description: 'Numeric ruleset ID to delete' },
      confirm_delete: { type: 'boolean', description: 'Must be true to execute deletion' },
    },
    required: ['repo', 'ruleset_id', 'confirm_delete'],
  },
};

export async function handleListRulesets(args: unknown) {
  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
    includes_parents: z.boolean().optional().default(true),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /repos/{owner}/{repo}/rulesets', {
    owner: parsed.owner,
    repo: parsed.repo,
    includes_parents: parsed.includes_parents,
  });

  return formatMcpResponse(res.data);
}

export async function handleGetRuleset(args: unknown) {
  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
    ruleset_id: z.number().int().positive(),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /repos/{owner}/{repo}/rulesets/{ruleset_id}', {
    owner: parsed.owner,
    repo: parsed.repo,
    ruleset_id: parsed.ruleset_id,
  });

  return formatMcpResponse(res.data);
}

export async function handleUpsertRepoRuleset(args: unknown) {
  const ruleSchema = z
    .object({
      type: z.string().min(1),
      parameters: z.record(z.string(), z.unknown()).optional(),
    })
    .passthrough();

  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
    ruleset_id: z.number().int().positive().optional(),
    name: z.string().min(1),
    target: z.enum(['branch', 'tag', 'push']),
    enforcement: z.enum(['disabled', 'active', 'evaluate']).optional().default('active'),
    conditions: z.record(z.string(), z.unknown()).optional(),
    rules: z.array(ruleSchema).min(1),
    bypass_actors: z.array(z.record(z.string(), z.unknown())).optional(),
  });
  const parsed = schema.parse(args);
  validateRulesetRules(parsed.rules);

  const octokit = await getOctokitClient('org-manager');
  const payload = {
    owner: parsed.owner,
    repo: parsed.repo,
    name: parsed.name,
    target: parsed.target,
    enforcement: parsed.enforcement,
    conditions: parsed.conditions,
    rules: parsed.rules,
    bypass_actors: parsed.bypass_actors,
  };

  if (parsed.ruleset_id) {
    const res = await octokit.request('PUT /repos/{owner}/{repo}/rulesets/{ruleset_id}', {
      ...payload,
      ruleset_id: parsed.ruleset_id,
    } as never);
    return formatMcpResponse(res.data);
  }

  const res = await octokit.request('POST /repos/{owner}/{repo}/rulesets', payload as never);
  return formatMcpResponse(res.data);
}

export async function handleDeleteRepoRuleset(args: unknown) {
  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
    ruleset_id: z.number().int().positive(),
    confirm_delete: z.literal(true),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  await octokit.request('DELETE /repos/{owner}/{repo}/rulesets/{ruleset_id}', {
    owner: parsed.owner,
    repo: parsed.repo,
    ruleset_id: parsed.ruleset_id,
  });

  return formatMcpResponse({
    deleted: true,
    repository: `${parsed.owner}/${parsed.repo}`,
    ruleset_id: parsed.ruleset_id,
  });
}

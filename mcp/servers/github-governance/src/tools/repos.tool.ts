import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

export const updateOrgSettingsSchema = z
  .object({
    org: z.string().optional().default(config.GITHUB_ORG),
    description: z.string().optional(),
    default_repository_permission: z.enum(['none', 'read', 'write', 'admin']).optional(),
    default_repository_branch: z.string().min(1).optional(),
    members_can_create_repositories: z.boolean().optional(),
    members_can_create_public_repositories: z.boolean().optional(),
    members_can_create_private_repositories: z.boolean().optional(),
    members_can_create_internal_repositories: z.boolean().optional(),
    members_can_fork_private_repositories: z.boolean().optional(),
    web_commit_signoff_required: z.boolean().optional(),
    dependency_graph_enabled_for_new_repositories: z.boolean().optional(),
    dependabot_alerts_enabled_for_new_repositories: z.boolean().optional(),
    dependabot_security_updates_enabled_for_new_repositories: z.boolean().optional(),
  })
  .strict();

export const getRepoInfoToolDefinition = {
  name: 'get_repo_info',
  description: 'Retrieve detailed repository information, default branch, permissions, and visibility.',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
    },
    required: ['repo'],
  },
};

export const listOrgReposToolDefinition = {
  name: 'list_org_repos',
  description: 'List all repositories under the organization with visibility and branch status.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      type: { type: 'string', description: 'Filter by type: all, public, private, forks', default: 'all' },
      per_page: { type: 'number', description: 'Results per page (max 100)', default: 30 },
    },
  },
};

export const getOrgSettingsToolDefinition = {
  name: 'get_org_settings',
  description: 'Retrieve organization security and governance posture settings.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
    },
  },
};

export const updateOrgSettingsToolDefinition = {
  name: 'update_org_settings',
  description:
    'Update whitelisted organization governance and security posture settings (strictly blocks billing, email, and 2FA mutations).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      description: { type: 'string' },
      default_repository_permission: { type: 'string', enum: ['none', 'read', 'write', 'admin'] },
      default_repository_branch: { type: 'string' },
      members_can_create_repositories: { type: 'boolean' },
      members_can_create_public_repositories: { type: 'boolean' },
      members_can_create_private_repositories: { type: 'boolean' },
      members_can_create_internal_repositories: { type: 'boolean' },
      members_can_fork_private_repositories: { type: 'boolean' },
      web_commit_signoff_required: { type: 'boolean' },
      dependency_graph_enabled_for_new_repositories: { type: 'boolean' },
      dependabot_alerts_enabled_for_new_repositories: { type: 'boolean' },
      dependabot_security_updates_enabled_for_new_repositories: { type: 'boolean' },
    },
  },
};

export const updateRepoSettingsToolDefinition = {
  name: 'update_repo_settings',
  description: 'Update repository governance settings (has_wiki, merge policies, default_branch, description, etc.).',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      description: { type: 'string' },
      homepage: { type: 'string' },
      has_issues: { type: 'boolean' },
      has_projects: { type: 'boolean' },
      has_wiki: { type: 'boolean' },
      has_discussions: { type: 'boolean' },
      default_branch: { type: 'string' },
      allow_squash_merge: { type: 'boolean' },
      allow_merge_commit: { type: 'boolean' },
      allow_rebase_merge: { type: 'boolean' },
      allow_auto_merge: { type: 'boolean' },
      delete_branch_on_merge: { type: 'boolean' },
      web_commit_signoff_required: { type: 'boolean' },
      archived: { type: 'boolean' },
    },
    required: ['repo'],
  },
};

export const updateRepoEnvironmentToolDefinition = {
  name: 'update_repo_environment',
  description: 'Create or update a repository deployment environment and its branch protection policy.',
  inputSchema: {
    type: 'object',
    properties: {
      owner: { type: 'string', description: 'Repository owner (defaults to GITHUB_ORG)' },
      repo: { type: 'string', description: 'Repository name' },
      environment_name: { type: 'string', description: 'Environment name (e.g., production, staging)' },
      wait_timer: { type: 'number', description: 'Optional wait timer in minutes (0-43200)' },
      prevent_self_review: { type: 'boolean' },
      deployment_branch_policy: {
        type: ['object', 'null'],
        properties: {
          protected_branches: { type: 'boolean' },
          custom_branch_policies: { type: 'boolean' },
        },
        required: ['protected_branches', 'custom_branch_policies'],
      },
    },
    required: ['repo', 'environment_name'],
  },
};

export async function handleGetRepoInfo(args: unknown) {
  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /repos/{owner}/{repo}', {
    owner: parsed.owner,
    repo: parsed.repo,
  });

  return formatMcpResponse(res.data);
}

export async function handleListOrgRepos(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    type: z.enum(['all', 'public', 'private', 'forks', 'sources', 'member']).optional().default('all'),
    per_page: z.number().min(1).max(100).optional().default(30),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}/repos', {
    org: parsed.org,
    type: parsed.type,
    per_page: parsed.per_page,
  });

  return formatMcpResponse(res.data);
}

export async function handleGetOrgSettings(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}', {
    org: parsed.org,
  });

  const data = res.data as Record<string, unknown>;
  return formatMcpResponse({
    login: data.login,
    name: data.name,
    description: data.description,
    default_repository_permission: data.default_repository_permission,
    default_repository_branch: data.default_repository_branch,
    members_can_create_repositories: data.members_can_create_repositories,
    members_can_create_public_repositories: data.members_can_create_public_repositories,
    members_can_create_private_repositories: data.members_can_create_private_repositories,
    members_can_fork_private_repositories: data.members_can_fork_private_repositories,
    two_factor_requirement_enabled: data.two_factor_requirement_enabled,
    web_commit_signoff_required: data.web_commit_signoff_required,
    dependency_graph_enabled_for_new_repositories: data.dependency_graph_enabled_for_new_repositories,
    dependabot_alerts_enabled_for_new_repositories: data.dependabot_alerts_enabled_for_new_repositories,
    dependabot_security_updates_enabled_for_new_repositories:
      data.dependabot_security_updates_enabled_for_new_repositories,
    plan: data.plan,
  });
}

export async function handleUpdateOrgSettings(args: unknown) {
  const parsed = updateOrgSettingsSchema.parse(args);
  const { org, ...payload } = parsed;
  if (Object.keys(payload).length === 0) {
    throw new Error('At least one whitelisted organization governance setting must be provided.');
  }

  const octokit = await getOctokitClient('org-manager');
  const res = await octokit.request('PATCH /orgs/{org}', {
    org,
    ...(payload as Record<string, unknown>),
  });

  return formatMcpResponse({
    updated: true,
    org,
    applied_fields: Object.keys(payload),
    default_repository_permission: res.data.default_repository_permission,
    members_can_create_repositories: res.data.members_can_create_repositories,
    web_commit_signoff_required: res.data.web_commit_signoff_required,
  });
}

export async function handleUpdateRepoSettings(args: unknown) {
  const schema = z
    .object({
      owner: z.string().optional().default(config.GITHUB_ORG),
      repo: z.string().min(1),
      description: z.string().optional(),
      homepage: z.string().optional(),
      has_issues: z.boolean().optional(),
      has_projects: z.boolean().optional(),
      has_wiki: z.boolean().optional(),
      has_discussions: z.boolean().optional(),
      default_branch: z.string().min(1).optional(),
      allow_squash_merge: z.boolean().optional(),
      allow_merge_commit: z.boolean().optional(),
      allow_rebase_merge: z.boolean().optional(),
      allow_auto_merge: z.boolean().optional(),
      delete_branch_on_merge: z.boolean().optional(),
      web_commit_signoff_required: z.boolean().optional(),
      archived: z.boolean().optional(),
    })
    .strict();
  const parsed = schema.parse(args);
  const { owner, repo, ...payload } = parsed;
  if (Object.keys(payload).length === 0) {
    throw new Error('At least one repository setting field must be provided.');
  }

  const octokit = await getOctokitClient('org-manager');
  const res = await octokit.request('PATCH /repos/{owner}/{repo}', {
    owner,
    repo,
    ...(payload as Record<string, unknown>),
  });

  return formatMcpResponse({
    updated: true,
    repository: `${owner}/${repo}`,
    applied_fields: Object.keys(payload),
    default_branch: res.data.default_branch,
    has_wiki: res.data.has_wiki,
    delete_branch_on_merge: res.data.delete_branch_on_merge,
  });
}

export async function handleUpdateRepoEnvironment(args: unknown) {
  const schema = z.object({
    owner: z.string().optional().default(config.GITHUB_ORG),
    repo: z.string().min(1),
    environment_name: z.string().min(1),
    wait_timer: z.number().int().min(0).max(43200).optional(),
    prevent_self_review: z.boolean().optional(),
    deployment_branch_policy: z
      .object({
        protected_branches: z.boolean(),
        custom_branch_policies: z.boolean(),
      })
      .nullable()
      .optional(),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('PUT /repos/{owner}/{repo}/environments/{environment_name}', {
    owner: parsed.owner,
    repo: parsed.repo,
    environment_name: parsed.environment_name,
    wait_timer: parsed.wait_timer,
    prevent_self_review: parsed.prevent_self_review,
    deployment_branch_policy: parsed.deployment_branch_policy,
  });

  return formatMcpResponse(res.data);
}

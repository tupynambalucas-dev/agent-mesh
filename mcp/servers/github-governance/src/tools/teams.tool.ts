import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

const EMOJI_REGEX = /\p{Extended_Pictographic}/u;

function assertNoEmoji(field: string, value: string | undefined) {
  if (value && EMOJI_REGEX.test(value)) {
    throw new Error(`Zero-Emoji policy violation: '${field}' must not contain Unicode emojis.`);
  }
}

export const listOrgTeamsToolDefinition = {
  name: 'list_org_teams',
  description: 'List teams in the organization with slugs, privacy levels, parent teams, and descriptions.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      per_page: { type: 'number', description: 'Results per page (max 100)', default: 30 },
    },
  },
};

export const createOrgTeamToolDefinition = {
  name: 'create_org_team',
  description: 'Create a new GitHub organization team (supports Nested Teams via parent_team_id and closed/secret privacy).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      name: { type: 'string', description: 'Team display name (Zero-Emoji enforced)' },
      description: { type: 'string', description: 'Team description (Zero-Emoji enforced)' },
      privacy: { type: 'string', enum: ['closed', 'secret'], default: 'closed' },
      parent_team_id: { type: 'number', description: 'Optional parent team numeric ID for nested teams' },
      maintainers: { type: 'array', items: { type: 'string' }, description: 'Optional list of maintainer logins' },
    },
    required: ['name'],
  },
};

export const updateOrgTeamToolDefinition = {
  name: 'update_org_team',
  description: 'Update an existing organization team name, description, privacy, or parent_team_id.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Existing team slug' },
      name: { type: 'string', description: 'Updated team name (Zero-Emoji enforced)' },
      description: { type: 'string', description: 'Updated team description (Zero-Emoji enforced)' },
      privacy: { type: 'string', enum: ['closed', 'secret'] },
      parent_team_id: {
        type: ['number', 'null'],
        description: 'Parent team numeric ID, or null to un-nest the team',
      },
    },
    required: ['team_slug'],
  },
};

export const deleteOrgTeamToolDefinition = {
  name: 'delete_org_team',
  description: 'Permanently delete an organization team (destructive: requires confirm_delete=true and matching expected_slug).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug to delete' },
      expected_slug: { type: 'string', description: 'Must match team_slug exactly to confirm deletion' },
      confirm_delete: { type: 'boolean', description: 'Must be true to execute deletion' },
    },
    required: ['team_slug', 'expected_slug', 'confirm_delete'],
  },
};

export const setTeamMembershipToolDefinition = {
  name: 'set_team_membership',
  description: 'Add or update a user membership role (member or maintainer) in an organization team.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      username: { type: 'string', description: 'GitHub username' },
      role: { type: 'string', enum: ['member', 'maintainer'], default: 'member' },
    },
    required: ['team_slug', 'username'],
  },
};

export const removeTeamMembershipToolDefinition = {
  name: 'remove_team_membership',
  description: 'Remove a user from an organization team (destructive: requires confirm_remove=true).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      username: { type: 'string', description: 'GitHub username' },
      confirm_remove: { type: 'boolean', description: 'Must be true to execute removal' },
    },
    required: ['team_slug', 'username', 'confirm_remove'],
  },
};

export const setTeamRepoPermissionToolDefinition = {
  name: 'set_team_repo_permission',
  description: 'Grant or update a targeted per-repository permission override for a team (prefer Organization Roles for global access).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      owner: { type: 'string', description: 'Repository owner (defaults to org)' },
      repo: { type: 'string', description: 'Repository name' },
      permission: { type: 'string', enum: ['pull', 'triage', 'push', 'maintain', 'admin'] },
    },
    required: ['team_slug', 'repo', 'permission'],
  },
};

export const removeTeamRepoPermissionToolDefinition = {
  name: 'remove_team_repo_permission',
  description: 'Remove a per-repository permission override from a team.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      owner: { type: 'string', description: 'Repository owner (defaults to org)' },
      repo: { type: 'string', description: 'Repository name' },
    },
    required: ['team_slug', 'repo'],
  },
};

export async function handleListOrgTeams(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    per_page: z.number().min(1).max(100).optional().default(30),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}/teams', {
    org: parsed.org,
    per_page: parsed.per_page,
  });

  return formatMcpResponse(res.data);
}

export async function handleCreateOrgTeam(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    name: z.string().min(1),
    description: z.string().optional(),
    privacy: z.enum(['closed', 'secret']).optional().default('closed'),
    parent_team_id: z.number().int().positive().optional(),
    maintainers: z.array(z.string().min(1)).optional(),
  });
  const parsed = schema.parse(args);
  assertNoEmoji('name', parsed.name);
  assertNoEmoji('description', parsed.description);

  const octokit = await getOctokitClient('org-manager');
  const res = await octokit.request('POST /orgs/{org}/teams', {
    org: parsed.org,
    name: parsed.name,
    description: parsed.description,
    privacy: parsed.privacy,
    parent_team_id: parsed.parent_team_id,
    maintainers: parsed.maintainers,
  });

  return formatMcpResponse(res.data);
}

export async function handleUpdateOrgTeam(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    name: z.string().min(1).optional(),
    description: z.string().optional(),
    privacy: z.enum(['closed', 'secret']).optional(),
    parent_team_id: z.number().int().positive().nullable().optional(),
  });
  const parsed = schema.parse(args);
  assertNoEmoji('name', parsed.name);
  assertNoEmoji('description', parsed.description);

  const octokit = await getOctokitClient('org-manager');
  const res = await octokit.request('PATCH /orgs/{org}/teams/{team_slug}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    name: parsed.name,
    description: parsed.description,
    privacy: parsed.privacy,
    parent_team_id: parsed.parent_team_id,
  });

  return formatMcpResponse(res.data);
}

export async function handleDeleteOrgTeam(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    expected_slug: z.string().min(1),
    confirm_delete: z.literal(true),
  });
  const parsed = schema.parse(args);
  if (parsed.expected_slug !== parsed.team_slug) {
    throw new Error(
      `Destructive guardrail failed: expected_slug '${parsed.expected_slug}' does not match team_slug '${parsed.team_slug}'.`,
    );
  }

  const octokit = await getOctokitClient('org-manager');
  await octokit.request('DELETE /orgs/{org}/teams/{team_slug}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
  });

  return formatMcpResponse({ deleted: true, org: parsed.org, team_slug: parsed.team_slug });
}

export async function handleSetTeamMembership(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    username: z.string().min(1),
    role: z.enum(['member', 'maintainer']).optional().default('member'),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('PUT /orgs/{org}/teams/{team_slug}/memberships/{username}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    username: parsed.username,
    role: parsed.role,
  });

  return formatMcpResponse(res.data);
}

export async function handleRemoveTeamMembership(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    username: z.string().min(1),
    confirm_remove: z.literal(true),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  await octokit.request('DELETE /orgs/{org}/teams/{team_slug}/memberships/{username}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    username: parsed.username,
  });

  return formatMcpResponse({
    removed: true,
    org: parsed.org,
    team_slug: parsed.team_slug,
    username: parsed.username,
  });
}

export async function handleSetTeamRepoPermission(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    owner: z.string().optional(),
    repo: z.string().min(1),
    permission: z.enum(['pull', 'triage', 'push', 'maintain', 'admin']),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');
  const owner = parsed.owner ?? parsed.org;

  await octokit.request('PUT /orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    owner,
    repo: parsed.repo,
    permission: parsed.permission,
  });

  return formatMcpResponse({
    updated: true,
    org: parsed.org,
    team_slug: parsed.team_slug,
    repository: `${owner}/${parsed.repo}`,
    permission: parsed.permission,
  });
}

export async function handleRemoveTeamRepoPermission(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    owner: z.string().optional(),
    repo: z.string().min(1),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');
  const owner = parsed.owner ?? parsed.org;

  await octokit.request('DELETE /orgs/{org}/teams/{team_slug}/repos/{owner}/{repo}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    owner,
    repo: parsed.repo,
  });

  return formatMcpResponse({
    removed: true,
    org: parsed.org,
    team_slug: parsed.team_slug,
    repository: `${owner}/${parsed.repo}`,
  });
}

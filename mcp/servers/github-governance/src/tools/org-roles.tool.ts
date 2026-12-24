import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

export const listOrgRolesToolDefinition = {
  name: 'list_org_roles',
  description: 'List predefined and custom organization roles available in the GitHub organization.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
    },
  },
};

export const listOrgRoleTeamsToolDefinition = {
  name: 'list_org_role_teams',
  description: 'List all teams currently assigned to a specific organization role ID.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      role_id: { type: 'number', description: 'Numeric organization role ID (e.g., 8136, 8135, 8134, 138, 26237, 33679)' },
      per_page: { type: 'number', description: 'Results per page (max 100)', default: 30 },
    },
    required: ['role_id'],
  },
};

export const assignOrgRoleToTeamToolDefinition = {
  name: 'assign_org_role_to_team',
  description: 'Assign a predefined or custom organization role to an organization team.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      role_id: { type: 'number', description: 'Numeric organization role ID' },
    },
    required: ['team_slug', 'role_id'],
  },
};

export const revokeOrgRoleFromTeamToolDefinition = {
  name: 'revoke_org_role_from_team',
  description: 'Revoke an organization role from a team (destructive: requires confirm_revoke=true).',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      team_slug: { type: 'string', description: 'Team slug' },
      role_id: { type: 'number', description: 'Numeric organization role ID' },
      confirm_revoke: { type: 'boolean', description: 'Must be true to revoke the role' },
    },
    required: ['team_slug', 'role_id', 'confirm_revoke'],
  },
};

export async function handleListOrgRoles(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}/organization-roles', {
    org: parsed.org,
  });

  return formatMcpResponse(res.data);
}

export async function handleListOrgRoleTeams(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    role_id: z.number().int().positive(),
    per_page: z.number().min(1).max(100).optional().default(30),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}/organization-roles/{role_id}/teams', {
    org: parsed.org,
    role_id: parsed.role_id,
    per_page: parsed.per_page,
  });

  return formatMcpResponse(res.data);
}

export async function handleAssignOrgRoleToTeam(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    role_id: z.number().int().positive(),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  await octokit.request('PUT /orgs/{org}/organization-roles/teams/{team_slug}/{role_id}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    role_id: parsed.role_id,
  });

  return formatMcpResponse({
    assigned: true,
    org: parsed.org,
    team_slug: parsed.team_slug,
    role_id: parsed.role_id,
  });
}

export async function handleRevokeOrgRoleFromTeam(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    team_slug: z.string().min(1),
    role_id: z.number().int().positive(),
    confirm_revoke: z.literal(true),
  });
  const parsed = schema.parse(args);
  const octokit = await getOctokitClient('org-manager');

  await octokit.request('DELETE /orgs/{org}/organization-roles/teams/{team_slug}/{role_id}', {
    org: parsed.org,
    team_slug: parsed.team_slug,
    role_id: parsed.role_id,
  });

  return formatMcpResponse({
    revoked: true,
    org: parsed.org,
    team_slug: parsed.team_slug,
    role_id: parsed.role_id,
  });
}

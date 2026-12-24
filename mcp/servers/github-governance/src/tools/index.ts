import type { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { formatMcpError } from '@tupynambalucas-dev/mcp-core-github';
import {
  getRepoInfoToolDefinition,
  handleGetRepoInfo,
  listOrgReposToolDefinition,
  handleListOrgRepos,
  getOrgSettingsToolDefinition,
  handleGetOrgSettings,
  updateOrgSettingsToolDefinition,
  handleUpdateOrgSettings,
  updateRepoSettingsToolDefinition,
  handleUpdateRepoSettings,
  updateRepoEnvironmentToolDefinition,
  handleUpdateRepoEnvironment,
} from './repos.tool.js';
import {
  listRulesetsToolDefinition,
  handleListRulesets,
  getRulesetToolDefinition,
  handleGetRuleset,
  upsertRepoRulesetToolDefinition,
  handleUpsertRepoRuleset,
  deleteRepoRulesetToolDefinition,
  handleDeleteRepoRuleset,
} from './rulesets.tool.js';
import {
  listDependabotAlertsToolDefinition,
  handleListDependabotAlerts,
  listSecretScanningAlertsToolDefinition,
  handleListSecretScanningAlerts,
} from './security.tool.js';
import {
  listOrgTeamsToolDefinition,
  handleListOrgTeams,
  createOrgTeamToolDefinition,
  handleCreateOrgTeam,
  updateOrgTeamToolDefinition,
  handleUpdateOrgTeam,
  deleteOrgTeamToolDefinition,
  handleDeleteOrgTeam,
  setTeamMembershipToolDefinition,
  handleSetTeamMembership,
  removeTeamMembershipToolDefinition,
  handleRemoveTeamMembership,
  setTeamRepoPermissionToolDefinition,
  handleSetTeamRepoPermission,
  removeTeamRepoPermissionToolDefinition,
  handleRemoveTeamRepoPermission,
} from './teams.tool.js';
import {
  listOrgRolesToolDefinition,
  handleListOrgRoles,
  listOrgRoleTeamsToolDefinition,
  handleListOrgRoleTeams,
  assignOrgRoleToTeamToolDefinition,
  handleAssignOrgRoleToTeam,
  revokeOrgRoleFromTeamToolDefinition,
  handleRevokeOrgRoleFromTeam,
} from './org-roles.tool.js';
import {
  listOrgCustomPropertiesToolDefinition,
  handleListOrgCustomProperties,
  upsertOrgCustomPropertiesSchemaToolDefinition,
  handleUpsertOrgCustomPropertiesSchema,
  setReposCustomPropertiesToolDefinition,
  handleSetReposCustomProperties,
} from './properties.tool.js';
import {
  auditGithubAppsToolDefinition,
  handleAuditGithubApps,
} from './apps.tool.js';

export type McpScope = 'all' | 'org' | 'repo';

export const orgScopeTools = [
  listOrgReposToolDefinition,
  getOrgSettingsToolDefinition,
  updateOrgSettingsToolDefinition,
  listOrgTeamsToolDefinition,
  createOrgTeamToolDefinition,
  updateOrgTeamToolDefinition,
  deleteOrgTeamToolDefinition,
  setTeamMembershipToolDefinition,
  removeTeamMembershipToolDefinition,
  setTeamRepoPermissionToolDefinition,
  removeTeamRepoPermissionToolDefinition,
  listOrgRolesToolDefinition,
  listOrgRoleTeamsToolDefinition,
  assignOrgRoleToTeamToolDefinition,
  revokeOrgRoleFromTeamToolDefinition,
  listOrgCustomPropertiesToolDefinition,
  upsertOrgCustomPropertiesSchemaToolDefinition,
  setReposCustomPropertiesToolDefinition,
  listDependabotAlertsToolDefinition,
  listSecretScanningAlertsToolDefinition,
  auditGithubAppsToolDefinition,
];

export const repoScopeTools = [
  getRepoInfoToolDefinition,
  updateRepoSettingsToolDefinition,
  updateRepoEnvironmentToolDefinition,
  listRulesetsToolDefinition,
  getRulesetToolDefinition,
  upsertRepoRulesetToolDefinition,
  deleteRepoRulesetToolDefinition,
];

export const allTools = [...orgScopeTools, ...repoScopeTools];

export function parseScopeArg(argv: string[], envScope?: string): McpScope {
  let raw = envScope;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--scope=')) {
      raw = arg.slice('--scope='.length);
    } else if (arg === '--scope' && argv[i + 1]) {
      raw = argv[i + 1];
      i++;
    }
  }
  if (raw === 'org' || raw === 'repo' || raw === 'all') {
    return raw;
  }
  return 'all';
}

export function getToolsForScope(scope: McpScope) {
  if (scope === 'org') return orgScopeTools;
  if (scope === 'repo') return repoScopeTools;
  return allTools;
}

const toolHandlers: Record<string, (args: unknown) => Promise<ReturnType<typeof formatMcpError> | any>> = {
  get_repo_info: handleGetRepoInfo,
  list_org_repos: handleListOrgRepos,
  get_org_settings: handleGetOrgSettings,
  update_org_settings: handleUpdateOrgSettings,
  update_repo_settings: handleUpdateRepoSettings,
  update_repo_environment: handleUpdateRepoEnvironment,
  list_org_teams: handleListOrgTeams,
  create_org_team: handleCreateOrgTeam,
  update_org_team: handleUpdateOrgTeam,
  delete_org_team: handleDeleteOrgTeam,
  set_team_membership: handleSetTeamMembership,
  remove_team_membership: handleRemoveTeamMembership,
  set_team_repo_permission: handleSetTeamRepoPermission,
  remove_team_repo_permission: handleRemoveTeamRepoPermission,
  list_org_roles: handleListOrgRoles,
  list_org_role_teams: handleListOrgRoleTeams,
  assign_org_role_to_team: handleAssignOrgRoleToTeam,
  revoke_org_role_from_team: handleRevokeOrgRoleFromTeam,
  list_org_custom_properties: handleListOrgCustomProperties,
  upsert_org_custom_properties_schema: handleUpsertOrgCustomPropertiesSchema,
  set_repos_custom_properties: handleSetReposCustomProperties,
  list_rulesets: handleListRulesets,
  get_ruleset: handleGetRuleset,
  upsert_repo_ruleset: handleUpsertRepoRuleset,
  delete_repo_ruleset: handleDeleteRepoRuleset,
  list_dependabot_alerts: handleListDependabotAlerts,
  list_secret_scanning_alerts: handleListSecretScanningAlerts,
  audit_github_apps: handleAuditGithubApps,
};

export function registerToolHandlers(server: Server, scope: McpScope = 'all') {
  const activeTools = getToolsForScope(scope);
  const activeToolNames = new Set(activeTools.map((t) => t.name));

  server.setRequestHandler(ListToolsRequestSchema, () => {
    return Promise.resolve({ tools: activeTools });
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      if (!activeToolNames.has(name)) {
        throw new Error(`Tool '${name}' is not enabled under scope '${scope}'.`);
      }
      const handler = toolHandlers[name];
      if (!handler) {
        throw new Error(`Unknown tool requested: ${name}`);
      }
      return await handler(args);
    } catch (err: unknown) {
      return formatMcpError(name, err);
    }
  });
}

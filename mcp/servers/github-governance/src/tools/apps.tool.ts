import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';
import {
  config,
  formatMcpResponse,
  getOctokitClient,
} from '@tupynambalucas-dev/mcp-core-github';

export const auditGithubAppsToolDefinition = {
  name: 'audit_github_apps',
  description:
    'Audit GitHub Apps metadata, installations, permissions, and bidirectional declarative alignment across all organization apps.',
  inputSchema: {
    type: 'object',
    properties: {
      org: { type: 'string', description: 'Organization name (defaults to GITHUB_ORG)' },
      detect_drift: {
        type: 'boolean',
        description: 'Whether to compare against foundation declarative manifests',
      },
    },
  },
};

export interface DeclarativeAppManifest {
  name?: string;
  default_permissions?: Record<string, string>;
  default_events?: string[];
  github?: {
    name?: string;
    default_permissions?: Record<string, string>;
    default_events?: string[];
  };
  portal?: {
    tier?: string;
    fallbackAppId?: string;
  };
}

export interface LiveAppInstallation {
  id: number;
  app_id: number;
  app_slug: string;
  permissions?: Record<string, string>;
  events?: string[];
  repository_selection?: string;
}

export interface AppDriftReport {
  slug: string;
  manifest_dir: string;
  status: 'IN_SYNC' | 'DRIFT_DETECTED' | 'MISSING_INSTALLATION' | 'MISSING_MANIFEST';
  app_id?: number;
  installation_id?: number;
  missing_permissions: string[];
  mismatched_permissions: string[];
  extra_permissions: string[];
  missing_events: string[];
  extra_events: string[];
  drifts: string[];
}

export function extractExpectedManifestFields(manifest: DeclarativeAppManifest) {
  const gh = manifest.github ?? manifest;
  return {
    name: gh.name ?? manifest.name ?? '',
    permissions: gh.default_permissions ?? manifest.default_permissions ?? {},
    events: gh.default_events ?? manifest.default_events ?? [],
  };
}

export function diffAppManifestAgainstLive(
  manifestDirName: string,
  manifest: DeclarativeAppManifest | null,
  live: LiveAppInstallation | null,
): AppDriftReport {
  if (manifest && !live) {
    const expected = extractExpectedManifestFields(manifest);
    return {
      slug: expected.name || manifestDirName,
      manifest_dir: manifestDirName,
      status: 'MISSING_INSTALLATION',
      missing_permissions: Object.entries(expected.permissions).map(([k, v]) => `${k}:${v}`),
      mismatched_permissions: [],
      extra_permissions: [],
      missing_events: [...expected.events],
      extra_events: [],
      drifts: [`App '${expected.name || manifestDirName}' declared in foundation manifest is not installed in org`],
    };
  }

  if (!manifest && live) {
    const livePerms = live.permissions ?? {};
    const liveEvents = live.events ?? [];
    return {
      slug: live.app_slug,
      manifest_dir: manifestDirName,
      status: 'MISSING_MANIFEST',
      app_id: live.app_id,
      installation_id: live.id,
      missing_permissions: [],
      mismatched_permissions: [],
      extra_permissions: Object.entries(livePerms)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}:${v}`),
      missing_events: [],
      extra_events: [...liveEvents].sort(),
      drifts: [`Live installation '${live.app_slug}' has no matching manifest in foundation/identity/apps/github/`],
    };
  }

  const expected = extractExpectedManifestFields(manifest!);
  const livePerms = live!.permissions ?? {};
  const expectedPerms = expected.permissions;

  const missing_permissions: string[] = [];
  const mismatched_permissions: string[] = [];
  const extra_permissions: string[] = [];
  const drifts: string[] = [];

  if (expected.name && live!.app_slug !== expected.name) {
    drifts.push(`Name drift: live '${live!.app_slug}' !== manifest '${expected.name}'`);
  }

  for (const [perm, expectedAccess] of Object.entries(expectedPerms).sort(([a], [b]) => a.localeCompare(b))) {
    const liveAccess = livePerms[perm];
    if (!liveAccess) {
      missing_permissions.push(`${perm}:${expectedAccess}`);
      drifts.push(`Missing permission '${perm}': expected '${expectedAccess}', live 'none'`);
    } else if (liveAccess !== expectedAccess) {
      mismatched_permissions.push(`${perm}(live:${liveAccess},expected:${expectedAccess})`);
      drifts.push(`Permission mismatch '${perm}': live '${liveAccess}' !== expected '${expectedAccess}'`);
    }
  }

  for (const [perm, liveAccess] of Object.entries(livePerms).sort(([a], [b]) => a.localeCompare(b))) {
    if (!(perm in expectedPerms)) {
      extra_permissions.push(`${perm}:${liveAccess}`);
      drifts.push(`Extra live permission '${perm}:${liveAccess}' not declared in manifest`);
    }
  }

  const expectedEventSet = new Set(expected.events);
  const liveEventSet = new Set(live!.events ?? []);

  const missing_events = expected.events.filter((ev) => !liveEventSet.has(ev)).sort();
  const extra_events = (live!.events ?? []).filter((ev) => !expectedEventSet.has(ev)).sort();

  if (missing_events.length > 0) {
    drifts.push(`Missing webhook event(s): ${missing_events.join(', ')}`);
  }
  if (extra_events.length > 0) {
    drifts.push(`Extra live webhook event(s): ${extra_events.join(', ')}`);
  }

  return {
    slug: live!.app_slug,
    manifest_dir: manifestDirName,
    status: drifts.length === 0 ? 'IN_SYNC' : 'DRIFT_DETECTED',
    app_id: live!.app_id,
    installation_id: live!.id,
    missing_permissions,
    mismatched_permissions,
    extra_permissions,
    missing_events,
    extra_events,
    drifts,
  };
}

export function resolveFoundationManifestsDir(
  startDirs?: string[],
  envDir: string | undefined = process.env.FOUNDATION_MANIFESTS_DIR,
): string | null {
  if (envDir) {
    const resolvedEnv = path.resolve(envDir);
    if (fs.existsSync(resolvedEnv)) {
      return resolvedEnv;
    }
  }

  const roots =
    startDirs ??
    [
      process.cwd(),
      process.argv[1] ? path.dirname(path.resolve(process.argv[1])) : undefined,
    ].filter((dir): dir is string => Boolean(dir));

  const seen = new Set<string>();
  for (const root of roots) {
    let current = path.resolve(root);
    for (let depth = 0; depth <= 8; depth++) {
      if (!seen.has(current)) {
        seen.add(current);
        const candidates = [
          path.join(current, 'foundation', 'identity', 'apps', 'github'),
          path.join(current, 'identity', 'apps', 'github'),
        ];
        for (const candidate of candidates) {
          if (fs.existsSync(candidate)) {
            return candidate;
          }
        }
      }
      const parent = path.dirname(current);
      if (parent === current) break;
      current = parent;
    }
  }

  return null;
}

export async function handleAuditGithubApps(args: unknown) {
  const schema = z.object({
    org: z.string().optional().default(config.GITHUB_ORG),
    detect_drift: z.boolean().optional().default(true),
  });
  const parsed = schema.parse(args ?? {});
  const octokit = await getOctokitClient('org-manager');

  const res = await octokit.request('GET /orgs/{org}/installations', {
    org: parsed.org,
    per_page: 100,
  });
  const installations = (res.data.installations || []) as unknown as LiveAppInstallation[];

  const result: Record<string, unknown> = {
    organization: parsed.org,
    installations_count: installations.length,
    installations: installations.map((inst) => ({
      app_slug: inst.app_slug,
      app_id: inst.app_id,
      installation_id: inst.id,
      repository_selection: inst.repository_selection,
      permissions_count: Object.keys(inst.permissions ?? {}).length,
      events: inst.events ?? [],
    })),
  };

  if (parsed.detect_drift) {
    const foundationDir = resolveFoundationManifestsDir();
    const manifestMap = new Map<string, { dirName: string; manifest: DeclarativeAppManifest }>();

    if (foundationDir) {
      for (const entry of fs.readdirSync(foundationDir, { withFileTypes: true })) {
        if (!entry.isDirectory()) continue;
        const mPath = path.join(foundationDir, entry.name, 'manifest.json');
        if (!fs.existsSync(mPath)) continue;
        try {
          const manifest = JSON.parse(fs.readFileSync(mPath, 'utf8')) as DeclarativeAppManifest;
          const expected = extractExpectedManifestFields(manifest);
          const key = expected.name || entry.name;
          manifestMap.set(key, { dirName: entry.name, manifest });
        } catch {
          // Skip malformed JSON
        }
      }
    }

    const matchedKeys = new Set<string>();
    const appAudits: AppDriftReport[] = [];

    for (const inst of installations) {
      const entry =
        manifestMap.get(inst.app_slug) ??
        Array.from(manifestMap.values()).find(
          (v) => v.manifest.portal?.fallbackAppId && String(v.manifest.portal.fallbackAppId) === String(inst.app_id),
        );

      if (entry) {
        const key = extractExpectedManifestFields(entry.manifest).name || entry.dirName;
        matchedKeys.add(key);
        appAudits.push(diffAppManifestAgainstLive(entry.dirName, entry.manifest, inst));
      } else {
        appAudits.push(diffAppManifestAgainstLive(inst.app_slug, null, inst));
      }
    }

    for (const [key, entry] of manifestMap.entries()) {
      if (!matchedKeys.has(key)) {
        appAudits.push(diffAppManifestAgainstLive(entry.dirName, entry.manifest, null));
      }
    }

    appAudits.sort((a, b) => a.slug.localeCompare(b.slug));
    result.foundation_manifests_dir = foundationDir;
    result.apps_audit = appAudits;
    result.total_drifts = appAudits.reduce((sum, a) => sum + a.drifts.length, 0);
  }

  return formatMcpResponse(result);
}

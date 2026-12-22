import fs from 'fs';
import path from 'path';
import { z } from 'zod';

export const TRUSTED_INFISICAL_DOMAINS = new Set([
  'https://app.infisical.com',
  'https://eu.infisical.com',
]);

export interface ResolvedInfisicalProjectConfig {
  sourcePath: string;
  format: 'yaml' | 'json';
  projectId: string | null;
  environment: string;
  secretPath: string;
  domain: string | null;
  warnings: string[];
}

const legacyJsonSchema = z.object({
  workspaceId: z.string().min(1).optional(),
  defaultEnvironment: z.string().min(1).optional(),
  defaultSecretPath: z.string().min(1).optional(),
  domain: z.string().min(1).optional(),
  gitBranchToEnvironmentMapping: z.record(z.string(), z.string()).nullable().optional(),
});

function stripQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

function stripInlineComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === "'" && !inDouble) inSingle = !inSingle;
    else if (ch === '"' && !inSingle) inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) {
      return line.slice(0, i);
    }
  }
  return line;
}

function parseInfisicalYaml(content: string): {
  projectId: string | null;
  environment: string | null;
  secretPath: string | null;
  domain: string | null;
  hasMainToProdOverride: boolean;
} {
  let section: 'root' | 'general' | 'secrets-management' = 'root';
  let inGitBranchOverrides = false;
  let pendingBranch: string | null = null;

  let projectId: string | null = null;
  let environment: string | null = null;
  let legacyEnvironment: string | null = null;
  let secretPath: string | null = null;
  let legacySecretPath: string | null = null;
  let domain: string | null = null;
  let hasMainToProdOverride = false;

  const lines = content.split(/\r?\n/);
  for (const rawLine of lines) {
    const cleaned = stripInlineComment(rawLine);
    if (!cleaned.trim()) continue;

    const indent = cleaned.length - cleaned.trimStart().length;
    const trimmed = cleaned.trim();

    if (indent === 0) {
      inGitBranchOverrides = false;
      pendingBranch = null;
      if (trimmed.startsWith('general:')) {
        section = 'general';
      } else if (trimmed.startsWith('secrets-management:')) {
        section = 'secrets-management';
      } else {
        section = 'root';
      }
      continue;
    }

    if (section === 'general') {
      const m = trimmed.match(/^domain:\s*(.+)$/);
      if (m) {
        const val = stripQuotes(m[1]);
        if (val && val !== '{}' && val !== 'null') domain = val;
      }
      continue;
    }

    if (section === 'secrets-management') {
      if (indent === 2) {
        inGitBranchOverrides = false;
        pendingBranch = null;
        if (trimmed.startsWith('overrides:') || trimmed.startsWith('mappings:')) {
          continue;
        }
        const kv = trimmed.match(/^([a-zA-Z0-9_-]+):\s*(.*)$/);
        if (!kv) continue;
        const [, key, rawVal] = kv;
        const val = stripQuotes(rawVal);
        if (!val || val === 'null') continue;

        if (key === 'project-id') projectId = val;
        else if (key === 'environment') environment = val;
        else if (key === 'default-environment') legacyEnvironment = val;
        else if (key === 'secret-path') secretPath = val;
        else if (key === 'default-secret-path') legacySecretPath = val;
        continue;
      }

      if (trimmed.startsWith('git-branch:') || trimmed.startsWith('git-branch-to-environment:')) {
        inGitBranchOverrides = true;
        pendingBranch = null;
        continue;
      }

      if (inGitBranchOverrides) {
        const branchMatch = trimmed.match(/^-?\s*branch:\s*(.+)$/);
        if (branchMatch) {
          pendingBranch = stripQuotes(branchMatch[1]);
          continue;
        }
        const envMatch = trimmed.match(/^-?\s*environment:\s*(.+)$/);
        if (envMatch) {
          const mappedEnv = stripQuotes(envMatch[1]);
          if (pendingBranch === 'main' && mappedEnv === 'prod') {
            hasMainToProdOverride = true;
          }
          continue;
        }
        const mapMatch = trimmed.match(/^([a-zA-Z0-9_./-]+):\s*(.+)$/);
        if (mapMatch) {
          if (stripQuotes(mapMatch[1]) === 'main' && stripQuotes(mapMatch[2]) === 'prod') {
            hasMainToProdOverride = true;
          }
        }
      }
    }
  }

  return {
    projectId,
    environment: environment ?? legacyEnvironment,
    secretPath: secretPath ?? legacySecretPath,
    domain,
    hasMainToProdOverride,
  };
}

function normalizeSecretPath(rawPath: string | null | undefined): string {
  if (!rawPath || !rawPath.trim()) return '/';
  const cleaned = rawPath.trim();
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

export function loadInfisicalProjectConfig(
  startDir: string = process.cwd()
): ResolvedInfisicalProjectConfig | null {
  let currentDir = path.resolve(startDir);

  while (true) {
    const yamlPath = path.join(currentDir, '.infisical.yaml');
    const jsonPath = path.join(currentDir, '.infisical.json');

    if (fs.existsSync(yamlPath) && fs.statSync(yamlPath).isFile()) {
      const content = fs.readFileSync(yamlPath, 'utf-8');
      const parsed = parseInfisicalYaml(content);
      const warnings: string[] = [];

      if (fs.existsSync(jsonPath)) {
        warnings.push(
          'Deprecated .infisical.json coexists with .infisical.yaml in the same directory; remove .infisical.json.'
        );
      }
      if (parsed.hasMainToProdOverride) {
        warnings.push(
          'Unsafe GitHub Flow override detected: main -> prod in overrides.git-branch. Remove branch override to prevent local production leakage.'
        );
      }

      let safeDomain: string | null = null;
      if (parsed.domain) {
        const normalizedDomain = parsed.domain.replace(/\/$/, '');
        if (TRUSTED_INFISICAL_DOMAINS.has(normalizedDomain)) {
          safeDomain = normalizedDomain;
        } else {
          warnings.push(
            `Untrusted general.domain '${parsed.domain}' ignored by MCP supply-chain guardrail.`
          );
        }
      }

      let effectiveEnv = parsed.environment || 'dev';
      if (effectiveEnv === 'prod') {
        warnings.push(
          "Default environment 'prod' in .infisical.yaml clamped to 'dev' by MCP Zero-Trust guardrail; pass explicit environment='prod' when required."
        );
        effectiveEnv = 'dev';
      }

      return {
        sourcePath: yamlPath,
        format: 'yaml',
        projectId: parsed.projectId,
        environment: effectiveEnv,
        secretPath: normalizeSecretPath(parsed.secretPath),
        domain: safeDomain,
        warnings,
      };
    }

    if (fs.existsSync(jsonPath) && fs.statSync(jsonPath).isFile()) {
      const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
      const parsed = legacyJsonSchema.parse(raw);
      const warnings: string[] = [
        'Deprecated .infisical.json detected. Migrate to .infisical.yaml (version: 1).',
      ];

      if (parsed.gitBranchToEnvironmentMapping?.main === 'prod') {
        warnings.push(
          'Unsafe GitHub Flow override detected: main -> prod in gitBranchToEnvironmentMapping.'
        );
      }

      let safeDomain: string | null = null;
      if (parsed.domain) {
        const normalizedDomain = parsed.domain.replace(/\/$/, '');
        if (TRUSTED_INFISICAL_DOMAINS.has(normalizedDomain)) {
          safeDomain = normalizedDomain;
        } else {
          warnings.push(
            `Untrusted domain '${parsed.domain}' ignored by MCP supply-chain guardrail.`
          );
        }
      }

      let effectiveEnv = parsed.defaultEnvironment || 'dev';
      if (effectiveEnv === 'prod') {
        warnings.push(
          "Default environment 'prod' in .infisical.json clamped to 'dev' by MCP Zero-Trust guardrail."
        );
        effectiveEnv = 'dev';
      }

      return {
        sourcePath: jsonPath,
        format: 'json',
        projectId: parsed.workspaceId ?? null,
        environment: effectiveEnv,
        secretPath: normalizeSecretPath(parsed.defaultSecretPath),
        domain: safeDomain,
        warnings,
      };
    }

    const parentDir = path.dirname(currentDir);
    if (parentDir === currentDir) {
      return null;
    }
    currentDir = parentDir;
  }
}

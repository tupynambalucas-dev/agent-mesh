import { z } from 'zod';

export const SeveritySchema = z.enum(['info', 'warning', 'critical', 'success']);
export type Severity = z.infer<typeof SeveritySchema>;

export const AlertChannelSchema = z.enum([
  'contact',
  'identity',
  'prs',
  'security',
  'deploys',
  'releases',
  'changelogs',
]);
export type AlertChannel = z.infer<typeof AlertChannelSchema>;

export const AppProviderSchema = z.enum(['github', 'gcloud', 'discord', 'meta']);
export type AppProvider = z.infer<typeof AppProviderSchema>;

export const DryRunOptionSchema = z.boolean().optional().default(true);

export const AuditReasonSchema = z
  .string()
  .trim()
  .min(1)
  .max(512)
  .optional()
  .describe('Reason recorded in external provider audit logs.');

export const AppDriftPointerSchema = z
  .object({
    provider: AppProviderSchema,
    appSlug: z.string().trim().min(1).max(100),
    appName: z.string().trim().min(1).max(120),
    driftCount: z.number().int().min(1).max(500),
    severity: z.enum(['warning', 'critical']),
    trigger: z.enum(['cron', 'push', 'manual']),
    portalDriftUrl: z.string().url(),
    commitSha: z.string().trim().min(7).max(40).optional(),
  })
  .strict();
export type AppDriftPointer = z.infer<typeof AppDriftPointerSchema>;

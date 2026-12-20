import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const configSchema = z.object({
  PORT: z.coerce.number().default(8080),
  NODE_ENV: z.string().default('development'),
  // Mode 1 (Free personal @gmail.com): OAuth 2.0 User Credentials
  GOOGLE_OAUTH_CLIENT_ID: z.string().optional().default(''),
  GOOGLE_OAUTH_CLIENT_SECRET: z.string().optional().default(''),
  GOOGLE_OAUTH_REFRESH_TOKEN: z.string().optional().default(''),
  // Mode 2 & 3 (Paid Google Workspace): Service Account + optional Domain-Wide Delegation
  GOOGLE_APPLICATION_CREDENTIALS: z.string().optional().default(''),
  GOOGLE_SERVICE_ACCOUNT_JSON: z.string().optional().default(''),
  GOOGLE_IMPERSONATE_EMAIL: z.string().optional().default(''),
  // Optional default Drive folder to avoid writing to My Drive root
  GOOGLE_DRIVE_DEFAULT_FOLDER_ID: z.string().optional().default(''),
});

export const config = configSchema.parse(process.env);

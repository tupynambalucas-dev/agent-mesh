import { createHmac, timingSafeEqual } from 'node:crypto';
import { createRestClient, type RestClient } from '@tupynambalucas-dev/mcp-core-communications';

export interface MetaClient {
  getGraphVersion(): string;
  resolveAppId(appId?: string): string;
  resolveWabaId(wabaId?: string): string;
  resolvePhoneNumberId(phoneNumberId?: string): string;
  resolveIgUserId(igUserId?: string): string;
  verifyWebhookSignature(rawBody: string, signatureHeader: string): { valid: boolean; algorithm: 'sha256' };
  request<T = unknown>(options: {
    method?: 'GET' | 'POST' | 'DELETE';
    path: string;
    query?: Record<string, string | number | boolean | undefined>;
    body?: unknown;
  }): Promise<T>;
}

export function createMetaClient(): MetaClient {
  const version = process.env.META_GRAPH_API_VERSION?.trim() || 'v21.0';
  const rest: RestClient = createRestClient({
    baseUrl: `https://graph.facebook.com/${version}`,
    defaultHeaders: () => {
      const token = process.env.META_SYSTEM_USER_TOKEN?.trim();
      if (!token) {
        throw new Error(
          'META_SYSTEM_USER_TOKEN is not configured. Store it in Infisical (/communications/meta) or local .env.',
        );
      }
      return { Authorization: `Bearer ${token}` };
    },
  });

  return {
    getGraphVersion: () => version,

    resolveAppId(appId?: string): string {
      const resolved = appId?.trim() || process.env.META_APP_ID?.trim();
      if (!resolved) throw new Error('appId is required (pass appId or set META_APP_ID).');
      return resolved;
    },

    resolveWabaId(wabaId?: string): string {
      const resolved = wabaId?.trim() || process.env.META_WABA_ID?.trim();
      if (!resolved) throw new Error('wabaId is required (pass wabaId or set META_WABA_ID).');
      return resolved;
    },

    resolvePhoneNumberId(phoneNumberId?: string): string {
      const resolved = phoneNumberId?.trim() || process.env.META_PHONE_NUMBER_ID?.trim();
      if (!resolved) throw new Error('phoneNumberId is required (pass phoneNumberId or set META_PHONE_NUMBER_ID).');
      return resolved;
    },

    resolveIgUserId(igUserId?: string): string {
      const resolved = igUserId?.trim() || process.env.META_IG_USER_ID?.trim();
      if (!resolved) throw new Error('igUserId is required (pass igUserId or set META_IG_USER_ID).');
      return resolved;
    },

    verifyWebhookSignature(rawBody: string, signatureHeader: string): { valid: boolean; algorithm: 'sha256' } {
      const secret = process.env.META_APP_SECRET?.trim();
      if (!secret) {
        throw new Error('META_APP_SECRET is required to verify X-Hub-Signature-256.');
      }
      const expected = `sha256=${createHmac('sha256', secret).update(rawBody, 'utf8').digest('hex')}`;
      const a = Buffer.from(expected, 'utf8');
      const b = Buffer.from(signatureHeader.trim(), 'utf8');
      const valid = a.length === b.length && timingSafeEqual(a, b);
      return { valid, algorithm: 'sha256' };
    },

    request<T = unknown>(options: {
      method?: 'GET' | 'POST' | 'DELETE';
      path: string;
      query?: Record<string, string | number | boolean | undefined>;
      body?: unknown;
    }): Promise<T> {
      return rest.request<T>(options);
    },
  };
}

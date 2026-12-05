const DEFAULT_NOTIFICATIONS_BASE_URL = 'https://notify.tupynambalucas.dev';

function resolveBaseUrl(): string {
  return (process.env.NOTIFICATIONS_BASE_URL?.trim() || DEFAULT_NOTIFICATIONS_BASE_URL).replace(/\/+$/, '');
}

function resolveApiKey(): string {
  const key = process.env.NOTIFICATIONS_API_KEY?.trim();
  if (!key) {
    throw new Error('NOTIFICATIONS_API_KEY environment variable is required.');
  }
  return key;
}

export async function checkNotificationsHealth(): Promise<unknown> {
  const res = await fetch(`${resolveBaseUrl()}/api/health`, { method: 'GET' });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Notifications health check failed (${res.status}): ${text}`);
  }
  return JSON.parse(text);
}

export async function dispatchPlatformAlert(payload: Record<string, unknown>): Promise<unknown> {
  const res = await fetch(`${resolveBaseUrl()}/api/notify`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resolveApiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`POST /api/notify failed (${res.status}): ${text}`);
  }
  return JSON.parse(text);
}

export async function dispatchAppChangeAlert(payload: Record<string, unknown>): Promise<unknown> {
  const res = await fetch(`${resolveBaseUrl()}/api/notify/app-change`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resolveApiKey()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`POST /api/notify/app-change failed (${res.status}): ${text}`);
  }
  return JSON.parse(text);
}

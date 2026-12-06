export interface RestClientConfig {
  baseUrl: string;
  defaultHeaders?: () => Record<string, string>;
  timeoutMs?: number;
  maxRetries?: number;
  userAgent?: string;
}

export interface RestRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  headers?: Record<string, string>;
}

const SECRET_PATTERNS: readonly RegExp[] = [
  /(Bearer\s+)[A-Za-z0-9._~+/=-]+/gi,
  /(Bot\s+)[A-Za-z0-9._~+/=-]+/gi,
  /(access_token=)[^&\s"']+/gi,
  /(https:\/\/(?:canary\.|ptb\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/)[^\s"']+/gi,
];

export function redactSecrets(input: string): string {
  let out = input;
  for (const pattern of SECRET_PATTERNS) {
    out = out.replace(pattern, '$1[REDACTED]');
  }
  return out;
}

function stripTrailingSlashes(value: string): string {
  let end = value.length;
  while (end > 0 && value.charCodeAt(end - 1) === 47) {
    end -= 1;
  }
  return value.slice(0, end);
}

function buildUrl(
  baseUrl: string,
  path: string,
  query?: Record<string, string | number | boolean | undefined>,
): string {
  const normalizedBase = stripTrailingSlashes(baseUrl);
  const normalizedPath = path.startsWith('http://') || path.startsWith('https://')
    ? path
    : `${normalizedBase}${path.startsWith('/') ? path : `/${path}`}`;

  if (!query) return normalizedPath;
  const url = new URL(normalizedPath);
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined) {
      url.searchParams.set(k, String(v));
    }
  }
  return url.toString();
}

export class RestClientError extends Error {
  readonly status: number;
  readonly body: string;

  constructor(status: number, body: string, method: string, path: string) {
    const safeBody = redactSecrets(body).slice(0, 600);
    super(`HTTP ${status} on ${method} ${redactSecrets(path)}: ${safeBody}`);
    this.name = 'RestClientError';
    this.status = status;
    this.body = safeBody;
  }
}

export interface RestClient {
  request<T = unknown>(options: RestRequestOptions): Promise<T>;
}

export function createRestClient(config: RestClientConfig): RestClient {
  const timeoutMs = config.timeoutMs ?? 15_000;
  const maxRetries = config.maxRetries ?? 3;
  const userAgent = config.userAgent ?? 'tupynambalucas-mcp-communications/1.0 (+https://tupynambalucas.dev)';

  return {
    async request<T = unknown>(options: RestRequestOptions): Promise<T> {
      const method = options.method ?? 'GET';
      const url = buildUrl(config.baseUrl, options.path, options.query);

      let attempt = 0;
      while (true) {
        const headers: Record<string, string> = {
          'User-Agent': userAgent,
          ...(config.defaultHeaders ? config.defaultHeaders() : {}),
          ...(options.headers ?? {}),
        };

        let serializedBody: string | undefined;
        if (options.body !== undefined) {
          headers['Content-Type'] = headers['Content-Type'] ?? 'application/json';
          serializedBody = typeof options.body === 'string' ? options.body : JSON.stringify(options.body);
        }

        const response = await fetch(url, {
          method,
          headers,
          body: serializedBody,
          signal: AbortSignal.timeout(timeoutMs),
        });

        if (response.status === 429 && attempt < maxRetries) {
          attempt += 1;
          const retryHeader = response.headers.get('retry-after');
          const parsedSeconds = retryHeader ? Number(retryHeader) : Number.NaN;
          const delayMs = Number.isFinite(parsedSeconds)
            ? Math.min(Math.max(parsedSeconds * 1000, 250), 10_000)
            : Math.min(500 * 2 ** (attempt - 1), 8_000);
          await new Promise((resolve) => setTimeout(resolve, delayMs));
          continue;
        }

        const rawText = await response.text();
        if (!response.ok) {
          throw new RestClientError(response.status, rawText, method, options.path);
        }

        if (!rawText) {
          return { ok: true, status: response.status } as T;
        }

        try {
          return JSON.parse(rawText) as T;
        } catch {
          return { ok: true, status: response.status, text: rawText } as T;
        }
      }
    },
  };
}

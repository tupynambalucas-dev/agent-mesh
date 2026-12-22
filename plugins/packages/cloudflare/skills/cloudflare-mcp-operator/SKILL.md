---
name: cloudflare-mcp-operator
description: Operate Cloudflare's Code Mode API MCP server (search, execute, docs, whoami) to inspect and mutate over 2,500 Cloudflare REST and GraphQL endpoints in a Dynamic Worker V8 sandbox, including Email Routing rules, catch-all rules, destination addresses, Email Sending, DNS, Workers, and token permission diagnostics.
---

# Cloudflare Code Mode MCP Operator (`mcp.cloudflare.com/mcp`)

Use this skill whenever an agent needs to inspect, configure, or mutate live Cloudflare resources through the managed Cloudflare API MCP server (`https://mcp.cloudflare.com/mcp`) in **Code Mode**, especially for Email Routing, Email Sending, DNS, Workers, Rulesets, and permission troubleshooting.

## 1. Code Mode Architecture (4 Tools)

Cloudflare Code Mode collapses 2,500+ REST endpoints into a fixed ~1,000-token surface running inside an isolated **Dynamic Worker V8 sandbox** (no filesystem, no leaked env vars, outbound network restricted to Cloudflare API):

| Tool | Sandbox Globals | Network Access | Purpose |
| :--- | :--- | :--- | :--- |
| `search` | `spec` (`spec.paths` with all `$ref` pre-resolved inline) | None | Discover endpoints, HTTP methods, `requestBody` schemas, and required token permissions (`op['x-api-token-group']`). |
| `execute` | `cloudflare.request(opts)`, `accountId` (pre-bound for single-account sessions) | Authenticated Cloudflare API only | Chain multi-step REST/GraphQL reads and writes, pagination, and multipart Worker uploads in a single execution. |
| `docs` | N/A | Cloudflare Docs | Semantic search across official Cloudflare developer documentation. |
| `whoami` | N/A | Connection metadata | Return opaque identity (`user:<USER_ID>` or `account:<ACCOUNT_ID>`) without exposing tokens. |

### Golden Workflow: `search` -> `execute`

1. **Never guess paths or schemas.** Run a `search` async arrow function first to find exact paths, payloads, and `x-api-token-group` permission names.
2. **Never reference `cloudflare` inside `search`.** `search` only exposes `spec`; calling `cloudflare` there throws `cloudflare is not defined`.
3. **Batch related API calls inside one `execute` script** to minimize round-trips and keep context clean.
4. **Always respect HTTP `429` errors.** Do not catch and retry in a tight loop; stop and report the wait window.

```javascript
// 1. Discover endpoints and required token permissions via `search`
async () => {
  const out = [];
  for (const [path, methods] of Object.entries(spec.paths)) {
    if (path.includes('email/routing')) {
      for (const [method, op] of Object.entries(methods)) {
        out.push({
          method: method.toUpperCase(),
          path,
          summary: op.summary,
          perms: op['x-api-token-group'] ?? [],
        });
      }
    }
  }
  return out;
}
```

```javascript
// 2. Inspect exact requestBody schema via `search`
async () => {
  const op = spec.paths['/zones/{zone_id}/email/routing/rules']?.post;
  return {
    summary: op?.summary,
    perms: op?.['x-api-token-group'],
    body: op?.requestBody?.content?.['application/json']?.schema,
  };
}
```

## 2. Email Routing & Email Sending Playbook

### Required API Token Permissions Matrix

| Operation Group | Endpoint Pattern | Required API Token Permission |
| :--- | :--- | :--- |
| Zone Email Routing settings & DNS | `GET/PUT/PATCH /zones/{zone_id}/email/routing`, `/dns` | `Zone -> Zone Settings -> Read / Write` |
| Zone Routing Rules & Catch-All | `GET/POST/PUT/DELETE /zones/{zone_id}/email/routing/rules`, `/rules/catch_all` | `Zone -> Email Routing Rules -> Read / Write` |
| Account Destination Addresses | `GET/POST/PATCH/DELETE /accounts/{account_id}/email/routing/addresses` | `Account -> Email Routing Addresses -> Read / Write` |
| Email Sending (domains, send, limits) | `GET/POST /zones/{zone_id}/email/sending/subdomains`, `POST /accounts/{account_id}/email/sending/send` | `Email Sending` permission (or Dashboard / `wrangler email sending enable <domain>`) |
| Email Analytics (GraphQL) | `POST /graphql` (`emailSendingAdaptiveGroups`) | `Account/Zone -> Analytics -> Read` |

### Registrar Domain Discovery & Availability

Use Code Mode `execute` against the Cloudflare Registrar API (or `/registrar-sandbox/*` for non-billable testing) to discover and verify unregistered domains:

- **Discovery (non-authoritative)**: `GET /accounts/{account_id}/registrar/domain-search` (`query: { q, extensions?, limit? }`) — returns keyword-based domain suggestions and pricing across supported TLDs.
- **Authoritative check**: `POST /accounts/{account_id}/registrar/domain-check` (`body: { domains: string[] }`, 1–20 FQDNs per request) — returns live registry `registrable: true/false` status, `reason` for unsupported extensions, and wholesale pricing. Always run `domain-check` before any registration.
- **Supported extensions**: `GET /accounts/{account_id}/registrar/extensions` and `GET /accounts/{account_id}/registrar/extensions/{extension}` to inspect supported TLDs.
- **Authentication constraint (`HTTP 403 code 10000`)**: Cloudflare Registrar endpoints do **not** accept Account API Tokens (`cfat_*`). If `whoami` returns `account:<ACCOUNT_ID>`, calling `/registrar/domain-check` fails with `HTTP 403 (code 10000)`. Use a User API Token (`cfut_*` with `Registrar Domains Read`) or OAuth (`cf auth login`); otherwise fall back to authoritative DNS (`1.1.1.1`) / RDAP lookups and state the auth status and fallback method explicitly.
- **Purchase guardrail**: Never call `POST /accounts/{account_id}/registrar/registrations` without explicit human-in-the-loop confirmation (billable to the default payment profile and non-refundable).

```javascript
// Authoritative availability check via `execute` (requires cfut_* or OAuth session)
async () => {
  return cloudflare.request({
    method: 'POST',
    path: `/accounts/${accountId}/registrar/domain-check`,
    body: { domains: ['example-brand.com', 'example-brand.life', 'example-brand.store'] },
  });
}
```

### Managing Email Routing Rules via `execute`

A routing rule requires **exactly one matcher** (`{ type: 'literal', field: 'to', value: 'addr@domain.tld' }`) and an action (`forward`, `worker`, or `drop`):

```javascript
async () => {
  const zoneId = '<ZONE_ID>';

  // List existing rules before mutating (idempotency check)
  const existing = await cloudflare.request({
    method: 'GET',
    path: `/zones/${zoneId}/email/routing/rules`,
  });

  // Create a forward rule to a verified destination address
  const created = await cloudflare.request({
    method: 'POST',
    path: `/zones/${zoneId}/email/routing/rules`,
    body: {
      name: 'Corporate forward (contact@example.com)',
      enabled: true,
      matchers: [{ type: 'literal', field: 'to', value: 'contact@example.com' }],
      actions: [{ type: 'forward', value: ['owner@gmail.com'] }],
    },
  });

  return { existingCount: existing.result.length, created: created.result };
}
```

### Routing to a Worker vs. Declarative Wrangler `addresses`

- **Via API (`execute`)**: use `actions: [{ type: 'worker', value: ['<worker-script-name>'] }]`.
- **Via Wrangler (`>= 4.113.0`)**: declare top-level `"addresses": ["support@example.com", "*@example.com"]` in `wrangler.jsonc`; Wrangler reconciles Worker-bound rules automatically (`source: "wrangler"`).

### Catch-All & Subaddressing

- Enabled named rules always take precedence over `catch_all` (`GET/PUT /zones/{zone_id}/email/routing/rules/catch_all`).
- Subaddressing (`user+tag@domain.tld`) is controlled by `support_subaddress` on `PATCH /zones/{zone_id}/email/routing`.

## 3. Identity, Token Verification & Error Diagnostics

- **Check connected identity**: call `whoami`.
  - `user:<USER_ID>` -> User API Token (`cfut_*`) or OAuth session.
  - `account:<ACCOUNT_ID>` -> Account API Token (`cfat_*`).
  - Never pass the `whoami` profile string directly as `{account_id}` in API paths; use the pre-bound `accountId` or `GET /accounts`.
- **Token verification `HTTP 401 (code 1000)`**:
  - `GET /user/tokens/verify` works ONLY for user tokens; `GET /accounts/{account_id}/tokens/verify` works ONLY for account tokens; OAuth grants return 401 on both. Do not treat this as a broken connection.
- **Missing permission `HTTP 403 (code 10000)`**:
  - Read the returned error message (it names the exact permission group) and report it cleanly to the maintainer rather than retrying blindly.

## 4. Safety & Destructive Confirmation Gate

- Always run a `GET` inspection before creating or updating rules so operations remain idempotent.
- **Require explicit user confirmation** before executing `DELETE` on zones, DNS records, Workers, D1 databases, R2 buckets, KV namespaces, WAF rulesets, or active Email Routing rules.
- Never log, echo, or embed plaintext API tokens or secrets in `execute` payloads or responses.

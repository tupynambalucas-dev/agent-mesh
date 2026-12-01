# Cloudflare Email Routing API Playbook (Code Mode MCP)

## 1. Required API Token Permissions Matrix
| Operation Group | Endpoint Pattern | Required API Token Permission |
| :--- | :--- | :--- |
| Zone Email Routing settings & DNS | `GET/PUT/PATCH /zones/{zone_id}/email/routing`, `/dns` | `Zone -> Zone Settings -> Read / Write` |
| Zone Routing Rules & Catch-All | `GET/POST/PUT/DELETE /zones/{zone_id}/email/routing/rules`, `/rules/catch_all` | `Zone -> Email Routing Rules -> Read / Write` |
| Account Destination Addresses | `GET/POST/PATCH/DELETE /accounts/{account_id}/email/routing/addresses` | `Account -> Email Routing Addresses -> Read / Write` |
| Email Sending (domains, send, limits) | `GET/POST /zones/{zone_id}/email/sending/subdomains`, `POST /accounts/{account_id}/email/sending/send` | `Email Sending` permission (or Dashboard / `wrangler email sending enable <domain>`) |
| Email Analytics (GraphQL) | `POST /graphql` (`emailSendingAdaptiveGroups`) | `Account/Zone -> Analytics -> Read` |

## 2. Idempotent Rule Creation Snippet (`execute`)
```javascript
async () => {
  const zoneId = '<ZONE_ID>';

  const existing = await cloudflare.request({
    method: 'GET',
    path: `/zones/${zoneId}/email/routing/rules`,
  });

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

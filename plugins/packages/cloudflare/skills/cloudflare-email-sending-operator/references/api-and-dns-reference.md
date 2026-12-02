# Cloudflare Email Sending — Code Mode MCP & DNS Reference

On-demand technical reference for `cloudflare-email-sending-operator`.

---

## 1. Code Mode MCP (`execute`) Recipes

### Inspect Subdomains and DNS Verification Status

```javascript
async () => {
  const zoneId = '<ZONE_ID>';
  const subs = await cloudflare.request({
    method: 'GET',
    path: `/zones/${zoneId}/email/sending/subdomains`,
  });

  const statuses = [];
  for (const sub of subs.result ?? []) {
    const dnsStatus = await cloudflare.request({
      method: 'GET',
      path: `/zones/${zoneId}/email/sending/subdomains/${sub.tag}/dns/status`,
    });
    statuses.push({
      domain: sub.name,
      tag: sub.tag,
      enabled: sub.enabled,
      status: dnsStatus.result?.status,
      errors: dnsStatus.result?.errors ?? [],
    });
  }
  return statuses;
}
```

### Repair Missing DNS Records for an Onboarded Domain

```javascript
async () => {
  const zoneId = '<ZONE_ID>';
  const subdomainTag = '<SUBDOMAIN_TAG>';
  return cloudflare.request({
    method: 'POST',
    path: `/zones/${zoneId}/email/sending/subdomains/${subdomainTag}/dns`,
  });
}
```

### Inspect Account Limits, Reputation, and Suppressions

```javascript
async () => {
  const [limits, reputation, suppressions] = await Promise.all([
    cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/email/sending/limits` }),
    cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/email/sending/reputation` }),
    cloudflare.request({ method: 'GET', path: `/accounts/${accountId}/email/sending/suppressions` }),
  ]);
  return { limits: limits.result, reputation: reputation.result, suppressions: suppressions.result };
}
```

### Send a Transactional Email via REST (`execute`)

```javascript
async () => {
  return cloudflare.request({
    method: 'POST',
    path: `/accounts/${accountId}/email/sending/send`,
    body: {
      from: { address: 'notifications@example.com', name: 'Platform Notifications' },
      to: 'recipient@example.com',
      subject: 'Operational Verification',
      text: 'Cloudflare Email Sending verification message.',
      html: '<p>Cloudflare Email Sending verification message.</p>',
    },
  });
}
```

---

## 2. Expected DNS Records (`status: "ready"`)

When `wrangler email sending enable <domain>` completes, Cloudflare provisions:

| Type | Name | Expected Value |
| :--- | :--- | :--- |
| `MX` | `cf-bounce.<domain>` | `route1.mx.cloudflare.net.` (priority `1`), `route2.mx.cloudflare.net.` (`100`), `route3.mx.cloudflare.net.` (`41`) |
| `TXT` | `cf-bounce.<domain>` | `"v=spf1 include:_spf.mx.cloudflare.net ~all"` |
| `TXT` | `cf-bounce._domainkey.<domain>` | `"v=DKIM1; h=sha256; k=rsa; p=..."` |
| `TXT` | `_dmarc.<domain>` | `"v=DMARC1; p=reject;"` (or configured zone DMARC policy) |

---

## 3. Workers Binding vs. REST API Field Differences

| Field | Workers `send_email` Binding | REST API (`/email/sending/send`) |
| :--- | :--- | :--- |
| Sender object | `{ email: string, name?: string }` | `{ address: string, name?: string }` |
| Reply-To key | `replyTo` | `reply_to` |
| Auth mechanism | Zero-key Worker binding (`env.EMAIL`) | `Authorization: Bearer <CLOUDFLARE_API_TOKEN>` |

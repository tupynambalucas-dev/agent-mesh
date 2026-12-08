# Cloudflare Token Admin Operator — Recipes & Zero-Leak Pipelines

Copy-ready operational recipes for `cloudflare-token-admin-operator` using `cf` CLI (`>= 0.15.0`) with **Infisical-first** injection (`Organization & Identity` / `tupynambalucas-org`, project ID `f61e132a-5c83-4ef1-92af-52c469acecf5`, folder `/admin/cloudflare`) and **OAuth (`--profile org-admin`)** fallback.

---

## 1. Infisical-First Execution Wrapper (Primary Mode)

Store `admin-org-cloudflare-tokens` (`cfat_*`, `30 days` TTL) in Infisical project **`Organization & Identity`** (`f61e132a-5c83-4ef1-92af-52c469acecf5`), environment `prod`, folder `/admin/cloudflare` under key `CLOUDFLARE_API_TOKEN` (plus `CLOUDFLARE_ACCOUNT_ID`).

```powershell
# PowerShell: Audit active tokens and expiration dates (read-only, never outputs secret values)
infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- `
  cf accounts tokens list
```

```bash
# Bash / WSL2: Lookup official permission group UUIDs before creating or updating policies
infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- \
  cf accounts tokens permission-groups list | jq '.[] | select(.name | test("Workers|Zone|Account Settings|R2|Email"; "i")) | {id, name, scopes}'
```

---

## 2. OAuth Profile Fallback (`--profile org-admin`)

Because `CLOUDFLARE_API_TOKEN` takes precedence over `--profile` in `cf` CLI, always isolate the OAuth fallback inside a clean subshell:

```powershell
# PowerShell: Create or verify org-admin OAuth profile
powershell -NoProfile -Command "Remove-Item Env:CLOUDFLARE_API_TOKEN -ErrorAction SilentlyContinue; cf auth create org-admin"
powershell -NoProfile -Command "Remove-Item Env:CLOUDFLARE_API_TOKEN -ErrorAction SilentlyContinue; cf auth whoami --profile org-admin"

# PowerShell: Run a read-only token list via OAuth fallback
powershell -NoProfile -Command "Remove-Item Env:CLOUDFLARE_API_TOKEN -ErrorAction SilentlyContinue; cf --profile org-admin accounts tokens list"
```

```bash
# Bash / WSL2
env -u CLOUDFLARE_API_TOKEN cf auth create org-admin
env -u CLOUDFLARE_API_TOKEN cf --profile org-admin accounts tokens list
```

---

## 3. Zero-Leak Provisioning Pipeline (`cf` -> Infisical -> GitHub Actions)

Never redirect `cf accounts tokens create` or `roll` to disk or echo `result.value` to stdout. Capture strictly in memory, print only public metadata (`id`, `name`, `status`, `expires_on`), and pipe `value` directly to Infisical and GitHub:

```powershell
# Step 1: Preview with --dry-run (no credentials sent) and get explicit human approval
$expiresOn = (Get-Date).ToUniversalTime().AddDays(90).ToString('yyyy-MM-ddTHH:mm:ssZ')
$policiesJson = '[{"effect":"allow","resources":{"com.cloudflare.api.account.<ACCOUNT_ID>":"*"},"permission_groups":[{"id":"<ACCOUNT_SETTINGS_READ_ID>"}]}]'
cf accounts tokens create --name "ci-<repo>-<context>-<component>-deploy" --expires-on $expiresOn --policies $policiesJson --dry-run

# Step 2 (AFTER explicit human approval): Create and pipe silently
$raw = infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- `
  cf accounts tokens create --name "ci-<repo>-<context>-<component>-deploy" --expires-on $expiresOn --policies $policiesJson
$obj = $raw | ConvertFrom-Json
Write-Output ("Created token id={0} name={1} expires_on={2}" -f $obj.id, $obj.name, $obj.expires_on)

# Pipe value directly into GitHub Actions secret via stdin (zero stdout echo)
$obj.value | gh secret set CLOUDFLARE_<CONTEXT>_<COMPONENT>_API_TOKEN --repo tupynambalucas-dev/<repo>

# Save into target Infisical project (prod & dev) and scrub in-memory variables
infisical secrets set "CLOUDFLARE_<CONTEXT>_<COMPONENT>_API_TOKEN=$($obj.value)" --projectId <TARGET_PROJECT_ID> --env prod --path /<context>/<component> --silent
infisical secrets set "CLOUDFLARE_<CONTEXT>_<COMPONENT>_API_TOKEN=$($obj.value)" --projectId <TARGET_PROJECT_ID> --env dev --path /<context>/<component> --silent
Remove-Variable raw, obj -ErrorAction SilentlyContinue
```

---

## 4. In-Place Policy Update (Example: Resolving Workflows `code: 10105`)

Updating policies with `cf accounts tokens update <token-id>` preserves the existing `cfat_*` secret value — no GitHub or Infisical update is needed:

```bash
# 1. Inspect existing token policies first
infisical run --projectId f61e132a-5c83-4ef1-92af-52c469acecf5 --env prod --path /admin/cloudflare -- \
  cf accounts tokens get <TOKEN_ID>

# 2. Preview updated policies adding Account-level "Workers Scripts Write" (UUID from permission-groups list)
cf accounts tokens update <TOKEN_ID> \
  --name "ci-foundation-identity-portal-deploy" \
  --status active \
  --policies '<UPDATED_POLICIES_JSON>' \
  --dry-run

# 3. After human confirmation, apply without --dry-run, then trigger deploy-portal.yml to verify green
```

---

## 5. Zero-Downtime 90-Day Token Roll & Legacy Cleanup

1. Run `cf accounts tokens roll <TOKEN_ID>` inside the zero-leak memory pipeline to rotate `cfat_*` while keeping identical policies.
2. Pipe the rolled secret immediately into Infisical (`prod` and `dev`) and GitHub Actions (`gh secret set`).
3. Trigger `gh workflow run <deploy-workflow>.yml --ref main` and confirm `HTTP 200` on `/api/health`.
4. Only after green CI confirmation, revoke any superseded legacy token via `cf accounts tokens delete <LEGACY_TOKEN_ID> --force` (with explicit human confirmation).

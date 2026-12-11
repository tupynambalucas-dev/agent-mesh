# Google Cloud Service Account & Google Auth Platform Reference

## 1. Automated Provisioning via `gcloud` CLI (Service Accounts & APIs)

```bash
# 1. Select target project and enable required APIs
gcloud config set project <PROJECT_ID>
gcloud services enable drive.googleapis.com sheets.googleapis.com docs.googleapis.com

# 2. Create least-privilege Service Account
gcloud iam service-accounts create <SA_NAME> \
  --display-name="<DISPLAY_NAME>" \
  --description="Managed by foundation/identity/apps/gcloud/<slug>"

# 3. Verify existing Service Accounts and enabled APIs
gcloud iam service-accounts list
gcloud services list --enabled
```

## 2. Manual Console Steps (Google Auth Platform — OAuth Desktop / Web Clients)

1. Open **Google Cloud Console -> Google Auth Platform -> Branding**:
   - **App name**: Match `gcloud.app_name` in `foundation/identity/apps/gcloud/<slug>/manifest.json`.
   - **User support email**: Match `gcloud.support_email`.
   - **App home page**: `https://identity-portal.tupynambalucas.dev/apps/<slug>`.
   - **Privacy policy link**: `https://identity-portal.tupynambalucas.dev/privacy`.
   - **Terms of service link**: `https://identity-portal.tupynambalucas.dev/terms`.
   - **Authorized domains**: `tupynambalucas.dev`.
2. Open **Google Auth Platform -> Audience**:
   - Select **Internal** (Google Workspace org only, no 7-day expiry) or **External** (note: Testing mode expires refresh tokens every **7 days** and caps at 100 test users until published/verified).
3. Open **Google Auth Platform -> Data Access**:
   - Declare only the exact scopes listed in `manifest.json` (`gcloud.scopes`).
4. Open **Google Auth Platform -> Clients -> Create client**:
   - Record non-secret `client_id` in `manifest.json` (`portal.clientId` / `identities.oauth_desktop.client_id`).
   - Store `client_secret` strictly in Infisical Cloud (never commit to Git).

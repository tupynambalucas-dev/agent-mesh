# Discord Developer Portal — Tab-by-Tab Enterprise Configuration Reference

Verified against official Discord REST API v10 (`discord/discord-api-docs` and `discord/discord-api-spec/specs/openapi.json`).

## 1. Onboarding Screen ("What brings you to the Developer Portal?")

- Select **ONLY**: **"Build a bot"** (*"Construa um bot"*).
- Do **NOT** select: "Integrate the Discord Social SDK" (C++/Unity/Unreal game client SDK), "Run an Activity" (Embedded App SDK), Game Identity, Ads, or In-Game Store.

## 2. Tab-by-Tab Configuration Matrix

### General Information (`Informações gerais`)
- **Name**: Canonical slug-aligned name between **2 and 32 characters** (e.g., `tupynambalucas-org-comms`, 24 chars).
- **Terms of Service URL**: `https://identity-portal.tupynambalucas.dev/terms` *(UI-only — audited by drift engine)*.
- **Privacy Policy URL**: `https://identity-portal.tupynambalucas.dev/privacy` *(UI-only — audited by drift engine)*.
- **Age-Restricted Status**: `Not Age-Restricted` (leave all age-restricted labels unchecked).
- **Description & Tags**: Optional in UI — automatically synced via `PATCH /applications/@me` on every push to `main`.
- **Interactions Endpoint URL**: Leave blank in `rest-control-plane` mode; auto-synced via `PATCH /applications/@me` in Phase 6A once the Worker validates `X-Signature-Ed25519` `PING` handshakes.
- **Copy Public Metadata**: Copy **Application ID** (`application_id` in `manifest.json` + `DISCORD_APPLICATION_ID` in Infisical) and **Public Key** (`DISCORD_PUBLIC_KEY` in Infisical).

### Installation (`Instalação`)
- **Install Contexts**: Uncheck **User Install**; keep **Guild Install ONLY**.
- **Install Link**: `Discord Provided Link`.
- **Default Install Settings (Guild Install)**: Automatically reconciled via `PATCH /applications/@me` (`integration_types_config["0"].oauth2_install_params` -> scopes `bot`, `applications.commands` + bitfield `805325968`).

### Bot
- **Public Bot**: **`OFF`** *(critical security invariant — flagged `critical` by Identity Portal drift audit if turned `ON`)*.
- **Requires OAuth2 Code Grant**: **`OFF`**.
- **Privileged Gateway Intents** (`Presence`, `Server Members`, `Message Content`): **ALL 3 `OFF`**.
- **Token**: Click **Reset Token**, copy `DISCORD_BOT_TOKEN` once, and store in Infisical (`Platform Infrastructure` -> `/communications/discord` in `prod` and `dev`).
- **Bot Permissions Calculator**: Ignore (informational calculator only — permissions are passed in the OAuth2 invite URL).

### Guild Authorization URL (1-Click Install)
```text
https://discord.com/oauth2/authorize?client_id=<APPLICATION_ID>&permissions=805325968&integration_type=0&scope=bot%20applications.commands
```

## 3. Tabs to Ignore Completely

- **OAuth2**: No Redirect URIs and no Client Secret needed for stateless REST bots.
- **Emojis**: Ignore (Zero-Emoji policy).
- **Webhooks (App Event Webhooks)**: Leave disabled unless explicitly subscribing to app lifecycle webhooks.
- **Rich Presence Art Assets / Visualizer**: Ignore (game client Social SDK only).
- **App Testers**: Ignore.
- **App Verification**: Ignore (only required above 100 servers; private organizational bots stay on 1 guild).

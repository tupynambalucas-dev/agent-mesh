# Antigravity Remote Control, Shared Servers & Connectivity Reference (`reference/antigravity-remote-control-and-shared-servers-reference.md`)

This document serves as the authoritative technical reference for Antigravity remote access, shared local CLI servers, local Web UI (`--hub`), cloud Remote Agents, OpenSSH connections, and multi-device pairing (Web, Desktop App, and Antigravity Mobile on Android, iOS, and iPadOS) for Antigravity CLI `v1.6.0+` and Antigravity App `v2.40.0+`.

---

## 1. Execution & Connectivity Topology Matrix

Antigravity supports six distinct execution and access topologies depending on where agents execute, which client surface you use, and whether a cloud relay is involved:

| Mode / Surface | Where Agents Execute | Client Surface | Network Transport | Persistent Across Terminal Exit | Primary Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Standalone CLI (`agy`)** | Local or SSH shell | Terminal (TUI) | Local / SSH | No | Single-session keyboard-first terminal workflow. |
| **Shared Local Server (`agy server` / `agy agentview`)** | Local machine | Terminal split view (`Agent View`) | Local IPC / socket | Yes (until `agy server stop`) | Multi-terminal parallel conversations, inline approvals, `/detach` & reattach. |
| **Local Web UI (`agy --hub`)** | Local machine, WSL2, or remote host | Any web browser | Direct `localhost` or `ssh -L` (no cloud relay) | While foreground process runs (use `tmux`/`screen` on SSH) | Browser-based visual diffs, rendered Markdown artifacts, and zero desktop install. |
| **Remote Control (Interactive: `/remote-control` or `agy --remote-control`)** | Local machine (active CLI session) | Web (`antigravity.google.com`), Antigravity Mobile, Desktop App | Encrypted WebRTC / cloud relay | No (disconnects on `/exit` or `/remote-control off`) | Stepping away from an active terminal task with live bidirectional sync. |
| **Remote Control (Headless Daemon: `agy remote-control start`)** | Local workstation or server (OS service) | Web, Antigravity Mobile, Desktop App, and local `agy agentview` / `agy --server` | Encrypted WebRTC / cloud relay + local shared server (`v1.6.0+`) | Yes (OS service across logouts/reboots) | Always-on workstation/server access from mobile, web, other computers, and local terminals. |
| **Connect over SSH (`Antigravity App`)** | Remote 64-bit Linux host (`x86_64` / `arm64`, `glibc` 2.26+) | Antigravity App (dedicated window) | Managed OpenSSH tunnel | Yes (remote server survives window close/sleep) | VS Code Remote - SSH model with full desktop UI, sidecars, and remote sandbox. |
| **Remote Agents (Cloud: `agy --remote-agent` / Web / Mobile)** | Google-managed isolated cloud sandbox | Web, Desktop App, Antigravity Mobile, CLI | Cloud HTTPS | Yes (runs even when local machine is offline) | Autonomous cloud runs on GitHub repos, Google Drive files, and scheduled automations. |

---

## 2. Remote Control: Interactive Mode vs. Headless Daemon

| Dimension | Interactive Mode (`/remote-control`, `agy --remote-control`) | Headless Daemon (`agy remote-control start`) |
| :--- | :--- | :--- |
| **Scope** | Single interactive CLI terminal session | Entire host machine (background OS service) |
| **Lifecycle** | Active only while the terminal process is open and enabled | Persistent background service across logouts and reboots |
| **Hostname / Instance Name** | Ephemeral per-session name (e.g., `devbox-swift-falcon`) | Persistent machine name via `--name` or `cliRemoteControlHostname` |
| **Concurrency** | Multiple concurrent terminal tabs/windows per machine | Single daemon service per machine |
| **Shared Local Server (`v1.6.0+`)** | Standalone session (does not act as shared local server) | Acts as the shared local CLI server for `agy agentview` and `agy --server` |
| **Access Entry Point** | Direct handoff URL (`https://antigravity.google.com/r/<instance-id>?p=c%2F<conversation-id>`) | Instance switcher on `antigravity.google.com`, Desktop App sidebar, or Antigravity Mobile |

### Hostname & Naming Configuration Specification

Instance names identify your host across the Web Dashboard, Desktop App sidebar, and Antigravity Mobile device switcher.

| Configuration Surface | Setting / Flag | Scope | Applies When |
| :--- | :--- | :--- | :--- |
| **CLI Headless Daemon Flag** | `agy remote-control start --name "<hostname>"` | CLI daemon only | Immediately upon command execution (re-running with a new value renames the host). |
| **Config File (CLI Daemon)** | `cliRemoteControlHostname` in `~/.gemini/config/config.json` (Windows: `%USERPROFILE%\.gemini\config\config.json`) | CLI daemon only | Read on daemon startup; requires running `agy remote-control start` to apply manual edits. |
| **Config File (Desktop App)** | `remoteControlHostname` in `~/.gemini/config/config.json` (Windows: `%USERPROFILE%\.gemini\config\config.json`) | Antigravity App only | Editable directly in **Settings (`Ctrl + ,`) > System > Environments > Remote Control > Device name**. |
| **CLI Interactive Session** | Auto-generated (`<host>-<adjective>-<noun>`) | Single CLI process | Generated per session; cannot be overridden via `--name`. |

> [!NOTE]
> `cliRemoteControlHostname` and `remoteControlHostname` are intentionally separate keys in `config.json`. If both the Desktop App and the CLI daemon run on the same workstation, they register as two distinct entries in the Remote Control dashboard; assign distinct names (for example, `workstation-app` and `workstation-cli`) to avoid ambiguity.

### Headless Daemon OS Service Behavior

| Behavior | Linux (`systemd --user`) | macOS (`LaunchAgent`) | Windows (`Scheduled Task`) |
| :--- | :--- | :--- | :--- |
| **Start trigger** | At boot (no login required) | At user login | At boot (when registered from an Administrator prompt); at user login otherwise |
| **Survives sign-out** | Yes | No (resumes at next login) | Yes (boot install); No (login-scoped install or `--session`) |
| **Crash recovery** | Automatic restart | Automatic restart | Up to 3 automatic restarts, then next boot or manual `agy remote-control start` |
| **Log location** | `journalctl --user -u antigravity-cli-daemon -n 50` | `~/Library/Logs/antigravity-cli-daemon.log` | Newest `cli-*.log` under `%USERPROFILE%\.gemini\antigravity-cli\log` |

### CLI Daemon Subcommands

```text
agy remote-control start [--name <name>] [--session]   Register and start (or rename/restart) the daemon
agy remote-control status                              Show daemon state, active instance name, and auth status
agy remote-control stop                                Stop and unregister the daemon
agy remote-control pair                                Generate a one-time pairing code and link (Business accounts)
agy remote-control unpair                              Unpair a connected device by its index from status (Business accounts)
```

---

## 3. Shared Local CLI Server & Agent View (`v1.6.0+`)

The shared local CLI server keeps conversations, background turns, and Agent View state alive across multiple terminals and SSH disconnects.

### Server Subcommands & Flags

```text
agy server start       Start the shared local CLI server in the background
agy server status      Show status, version skew, and active turns
agy server stop        Stop the running shared local CLI server
agy server restart     Safely restart (warns on active turns; supports --wait and --force)
agy server run         Run the shared local CLI server in the foreground (default)
```

### `settings.json` Configuration Keys (`~/.gemini/antigravity-cli/settings.json`)

| Key | Type | Default | Behavior |
| :--- | :--- | :--- | :--- |
| **`sharedServer`** | `string` | `"off"` | `"off"` (standalone unless `--server` or `agy agentview` is used), `"attach"` (attach if running, else standalone), or `"auto-start"` (attach or auto-start in background). |
| **`agentViewOnStart`** | `boolean` | `false` | Launches bare interactive `agy` sessions directly into Agent View (attaches to or starts the shared server unless `--no-server` is passed). |

### Server Ownership & Mid-Session Invariants

- **Remote Control Unification (`v1.6.0+`)**: When `agy remote-control start` is active, it owns the shared local CLI server process. Use `agy remote-control stop` and `agy remote-control start` instead of `agy server stop` or `agy server restart`.
- **No Mid-Session Attachment**: Opening Agent View (`Alt + [` on Windows/Linux, `Option + [` on macOS) inside a standalone `agy` session keeps that session standalone; it cannot attach to the shared server mid-session.
- **Detach Without Stopping**: Run `/detach` inside a shared-server session to close the TUI while active turns continue running in the background. Reattach later via `agy agentview` or `agy --server`.

---

## 4. Local Web UI (`agy --hub`, CLI `v1.6.0+`)

`agy --hub` serves the Antigravity visual workspace directly from the CLI binary over loopback HTTP (`http://localhost:4400` by default) with no cloud relay.

### Flags & Compatibility Matrix

| Category | Flags | Status with `--hub` |
| :--- | :--- | :--- |
| **Hub Flags** | `--hub`, `--hub-port <port>` (default `4400`) | Supported |
| **Companion Flags** | `--add-dir <path>` (repeatable), `--remote-control`, `--log-file <path>`, `--settings` (`modelProvider` only), `--model <id>` | Supported |
| **Incompatible Flags** | `-p`/`--print`, `-i`, `-c`, `-r`/`--resume`, `--mode`, `--sandbox`, `--dangerously-skip-permissions`, `--agent`, `--effort`, `--project`, `--remote-agent`, `--server`, `--no-server`, and any subcommand (`agentview`, `server`) | Rejected at startup with error |

### Security & Networking Invariants

- **Loopback Only**: Binds strictly to `localhost` and validates both `Host` and `Origin` headers. Direct LAN/Tailscale IP access returns `401 Unauthorized Host (Localhost only)`.
- **Bootstrap Token**: The printed URL includes `#t=<token>` (URL fragment, never sent in HTTP headers). Opening it authenticates the browser tab and clears the fragment from the address bar.
- **SSH Port Symmetry**: When tunneling over `ssh -L <port>:localhost:<port> user@host`, local and remote ports MUST match; mismatched ports fail with `403 Forbidden Origin`.
- **Shared Data Directory**: Uses `~/.gemini/antigravity-cli/` (isolated from the Desktop App's `~/.gemini/antigravity/`) while loading global customizations from `~/.gemini/config/` and workspace customizations from `<workspace>/.agents/`.
- **Desktop-Only Capabilities Absent in `--hub`**: Embedded side-panel browser, plugin Sidecars, Workspace Trust Restricted Mode prompts, managed Connect over SSH windows, and in-app auto-updater (use `agy update`).

---

## 5. Cloud Remote Agents (`--remote-agent`), Projects & Environment Setup

Remote Agents execute in a Google-managed cloud sandbox independently of your local machine.

### 5.1 Availability Matrix

| Account Tier | Remote Agents | Remote Control | Cloud Automations |
| :--- | :--- | :--- | :--- |
| **Personal Google Account (Free / Plus)** | Supported (Web, App, Mobile, CLI) | Supported | Not included |
| **Personal Google Account (Pro / Ultra)** | Supported | Supported | Supported |
| **Gemini Team / Workspace PAYG** | Opt-in via Gemini Admin Console (`Hosted remote agents`, requires App `2.40.0+` / CLI `1.5.28+`) | Opt-in via Gemini Admin Console (`Remote Control`) | Supported (when enabled) |
| **Gemini Enterprise** | Not supported (use local App/CLI or Connect over SSH) | Not supported | Not supported |

### 5.2 Antigravity Projects: Local vs. CLI vs. Cloud Remote Projects

| Project Type | Scope & Storage | How to Create / Select | Plugin & Customization Loading |
| :--- | :--- | :--- | :--- |
| **Default CLI Project (`default-cli-project` / `CLI Project`)** | Implicit catch-all for `agy` launches without `--project` | Automatic on `agy` startup | Existing conversations remember their launch directory (loading `<repo>/.agents/plugins.json`), but **new conversations** started from Mobile (`+ New`) only load global plugins (`~/.gemini/config/plugins*`) unless you explicitly pick the workspace folder (**Open Folder...**). |
| **Named Local Project (Desktop App / CLI)** | One or more local folders/Git checkouts with isolated project permissions and worktree mode | Desktop App: **Create New Project**; CLI: `agy --new-project` or `agy --project=<id>`; move threads via `/fork <project_id>` | Loads global plugins plus workspace `.agents/` from every attached folder. Syncs to Android/Web when connected via Remote Control. |
| **Cloud Remote Project (`Remote Agents`)** | Attached **Resources**: GitHub repositories (personal Google Accounts only), Google Drive files, and uploaded files (up to 8 MiB/file, 50 files / 100 MiB per project, 2 GiB account total at `/home/antigravity/upload`) | Web/App: **New Project > Remote**; CLI: `agy --remote-agent` + `/projects` (`+ New project...`) | Loads `AGENTS.md`, `GEMINI.md`, `.agents/skills/` from attached repos, uploaded personal skills (`Plugins > Skills > + Add Skill`), and supported Marketplace plugins. **All private GitHub repos in one Remote Project must belong to the same GitHub owner/org.** |

> [!NOTE]
> **Antigravity Projects vs. GitHub Projects (v2):** They are completely independent concepts. GitHub Projects (`gh project list`, requiring `read:project` token scope) are issue/PR planning boards on GitHub and do not affect Antigravity workspace discovery. Antigravity Cloud Remote Projects connect to GitHub **repositories** via personal Google Account OAuth (requiring organization OAuth approval for private `tupynambalucas-dev` repositories, separate from the org's 5 internal GitHub Apps).

### 5.3 Repeatable Cloud Setup & Secrets (`.agents/environment.json`)

Each new Remote Agents conversation starts in a clean cloud container. Automate environment bootstrap with:

- **Repository setup (`<repo>/.agents/environment.json`)**: Commit `{"install": "<command>", "terminals": [{"name": "<tab>", "command": "<command>"}]}` (or run `/env-setup` inside a remote chat to auto-detect and open a PR).
- **Project setup script**: Saved under **Project Settings > Environment > Setup script** (or CLI `/projects` > Setup Script); executes at `/home/antigravity/env-setup.sh` after `.agents/environment.json`.
- **Network secrets vs. Environment variables** (CLI `/credentials` or Web/App **Project Settings > Environment**):
  - **Network secrets** (preferred): Never exposed inside the sandbox; injected by the egress proxy only on outbound HTTP requests to allowed hosts (Bearer, custom header, Basic, cookie, or query parameter).
  - **Environment variables**: Exposed as shell `KEY=VALUE` inside the sandbox.

### 5.4 CLI Limitations in `--remote-agent` Mode

- Unsupported: `--print` (`-p`), `--conversation-path`, `GEMINI_API_KEY` (requires Google Account OAuth), `auto` mode, `/diff`, `/fork`, `/rewind`, `/btw`, `/voice live` (dictation `/voice` is supported), and local-only MCP servers/plugins (repository `AGENTS.md`, `GEMINI.md`, `.agents/skills`, and uploaded skills work).

---

## 6. Client Connectivity Specifications

### 6.1 Connect over SSH (Antigravity App)

| Requirement | Specification |
| :--- | :--- |
| **Local Host** | Antigravity App (Windows/macOS/Linux) + OpenSSH (`ssh` / `ssh.exe` in `PATH` or `ANTIGRAVITY_SSH_BIN`) |
| **Remote Host OS** | 64-bit Linux (`x86_64` or `arm64`) with `glibc` 2.26+ (Ubuntu 18.04+, Debian 10+, RHEL 8+). macOS, Windows, and `musl` (Alpine) are not supported. |
| **Remote `sshd_config`** | `AllowTcpForwarding yes` (or `local`) on target and any `ProxyJump` host |
| **Remote Storage** | Writable, executable `$HOME` (`~/.antigravity-hub-server/` for server binary/logs, `~/.gemini/` for agent state) |
| **SSH Overrides Applied** | `ForwardAgent=no`, `ForwardX11=no`, `ControlMaster=no`, `ControlPath=none`, `RemoteCommand=none`, `ServerAliveInterval=15`, `ServerAliveCountMax=3` |

### 6.2 Antigravity Mobile (Android, iOS, iPadOS)

| Category | Specification |
| :--- | :--- |
| **Android** | Android 14 (API 34) or later via Google Play (`com.google.android.apps.antigravity`) — phones, foldables (`600dp+` two-pane), tablets |
| **iOS / iPadOS** | iOS 26 / iPadOS 26 or later via Apple App Store — iPhone, iPhone Duo, iPad (adaptive SwiftUI split-view) |
| **Pairing Methods** | In-app QR scanner (against Desktop App **Settings > Environments > Remote Control**), `/r/` or `/remote/` links, or **All devices > Connect a Computer...** |
| **Host States** | `Connected · Direct` (LAN WebRTC), `Connected · Relayed` (remote WebRTC), `Available` (standby when >2 hosts online), `Locked`, `Offline` |
| **Security** | Biometric / device screen-lock gate enabled by default (**Settings > Connected machines > Require authentication**) |
| **Regional Exclusions** | Unavailable in EEA (EU, Iceland, Liechtenstein, Norway), UK, and Switzerland (use Desktop, Web, IDE, or CLI in those regions) |

### 6.3 Multi-User & Household Sharing Security Matrix

Antigravity Remote Control enforces a strict single-account invariant (`1 daemon = 1 Google Account`, bound to `$HOME/.gemini/`). Use the matrix below to choose the appropriate isolation boundary when sharing a workstation with another person:

| Approach | Authentication | Filesystem & Credential Isolation | Multi-Conversation (Web / Mobile) | New Windows Login User | Recommended Use Case |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Isolated WSL2 Distro (`antigravity-home`)** | Separate Google Account per user (`1 daemon / Linux user`) | **Maximum**: `[automount] enabled=false`, `[interop] enabled=false`, `UID >= 2001` (no `sudo`), `chmod 700` homes + `chmod 700` on `/mnt/wsl/projects` | Yes (LAN + Internet, Web + Mobile) | No | Household members needing local Linux execution on the workstation with full isolation (requires a WSL2 keepalive task such as `wsl.exe -d antigravity-home -u homeadmin --exec /usr/bin/sleep infinity`). |
| **Cloud Remote Agents (`Remote`)** | User's own Google Account | **Maximum**: Google-managed cloud sandbox (zero access to host hardware) | Yes (even when workstation is off) | No | Users who do not require local workstation toolchains or hardware. |
| **Dedicated Windows Standard User** | User's own Google Account | **High**: Native Windows NTFS profile isolation | Yes (LAN + Internet) | Yes | Users who explicitly require native Windows desktop tooling on the workstation. |
| **LAN `ssh -L 4400` + `agy --hub`** | URL fragment token `#t=` (no client Google sign-in) | **Low**: Shares host OS user, files, and Google Account quota | Browser only on LAN | No | Temporary trusted-LAN collaboration. |
| **Same Google Account on another device** | Maintainer's Google Account | **None**: Full access to maintainer host, secrets, and history | Yes | No | Maintainer's own secondary devices only. |

> [!WARNING]
> **Google One Family Quota Pooling:** Personal Google Accounts outside your family group consume independent quotas with zero impact on the host maintainer. However, members of a shared **Google One Family Group** (AI Pro / AI Ultra) draw from a **single pooled quota** (5-hour and weekly windows with no per-member cap), meaning heavy agent usage by a family member directly reduces available quota for the maintainer.

---

## 7. Plugin Sharing Across Local Servers, Remote Control & Mobile (Android / iOS)

Where a plugin executes—and whether local/custom plugins (including local `stdio` MCP servers such as `@tupynambalucas-dev/agent-mesh`) are available—depends strictly on the target execution environment.

### 7.1 Local Host Sharing Matrix (Same Machine)

All local Antigravity runtimes on a workstation read from the same global and workspace customization directories:

| Discovery Scope | Filesystem Path | Shared Across | Notes |
| :--- | :--- | :--- | :--- |
| **Global Plugins** | `~/.gemini/config/plugins/` and `~/.gemini/config/plugins.json` (Windows: `%USERPROFILE%\.gemini\config\`) | Desktop App, CLI (`agy`), Shared Server (`agy server`), Local Web UI (`agy --hub`), Remote Control Daemon (`agy remote-control start`) | Marketplace installs in the Desktop App automatically appear in CLI **Installed** and vice versa. |
| **Workspace Plugins** | `<workspace>/.agents/plugins/` and `<workspace>/.agents/plugins.json` | Any local runtime opening `<workspace>` (or passing `--add-dir <workspace>`) | In Desktop App `v2.43.0+`, executable components (MCP servers, JSON hooks, custom agents) stay blocked in **Restricted Mode** until the workspace folder is trusted. |
| **CLI-Only Skill Paths** | `~/.gemini/antigravity-cli/skills/` and `~/.gemini/skills/` | Antigravity CLI only (including `agy server`, `agy --hub`, CLI Remote Control) | Not read by the Desktop App. Place shared personal skills in `~/.gemini/config/skills/` for full App + CLI parity. |

### 7.2 Mobile & Remote Plugin Availability Matrix (Android / iOS / Web)

| Plugin / Customization Type | Paired Host via Remote Control (`<Computer> plugins`) | Cloud Sandbox via Remote Agents (`Remote plugins`) |
| :--- | :--- | :--- |
| **Local custom plugins (`~/.gemini/config/plugins/`, `.agents/plugins/`, `.agents/plugins.json`)** | **Supported** (executes on the paired host machine; skills `/`, rules `@`, MCP prompts, and tools are streamed to Mobile/Web) | **Not supported** (local-only plugins and local `stdio` MCP servers are not carried over to cloud sandboxes) |
| **Local `stdio` MCP servers (e.g., `agent-mesh` sovereign bundles)** | **Supported** (runs locally on the paired workstation/server; Android/iOS invokes tools and approves calls remotely) | **Not supported** |
| **Marketplace plugins (Google Workspace, GitHub, Linear, Notion, Sentry, etc.)** | **Supported** (manage under **Settings > Manage plugins > `<Computer> plugins`** on Android or **Settings > Plugins** on iOS) | **Supported** on personal Google Accounts (two-way sync with Desktop App `v2.43.0+`; manage under **Remote plugins**) |
| **Repository `AGENTS.md`, `GEMINI.md`, and `.agents/skills/`** | **Supported** (loaded from the paired host's local checkout) | **Supported** (loaded automatically from attached GitHub repositories) |
| **Uploaded personal skills (`Plugins > Skills > + Add Skill`)** | Local disk skills used instead | **Supported** (up to 2 MiB and 100 files per skill folder, stored with your Google Account) |
| **Desktop-only Sidecars (`sidecars/<name>/sidecar.json`)** | Runs only when the host is the Desktop Antigravity App (not started by `agy --hub` or CLI-only hosts) | **Not supported** |

### 7.3 Two-Way Marketplace Sync & Security Gates

- **Desktop-to-Cloud Sync (`App v2.43.0+`)**: For personal Google Accounts, supported Marketplace plugin installs, enable/disable toggles, uninstalls, and OAuth sign-ins sync bidirectionally between the Desktop App and Remote Agents. Newly synced plugins containing local hooks pause for review before executing.
- **Mobile Auth & Install Prompts**: On Android, OAuth/credential sign-in opens via Chrome Custom Tabs (on iOS, `ASWebAuthenticationSession`). Inline plugin cards inside a Remote Control conversation can install and connect plugins directly on the paired host (Android prompts for explicit confirmation before installing on the host).

---

## 8. Official Documentation Sources

- Remote Control: `https://antigravity.google/docs/remote-control`
- Working Remotely Overview: `https://antigravity.google/docs/learn/working-remotely`
- Projects, Workspaces & Git Worktrees: `https://antigravity.google/docs/projects`
- Local Web UI (`agy --hub`): `https://antigravity.google/docs/cli/hub`
- Agent View & Shared Local Server: `https://antigravity.google/docs/cli/agent-view`
- Connect over SSH: `https://antigravity.google/docs/ssh`
- Cloud Remote Agents: `https://antigravity.google/docs/remote-agents`
- Antigravity Mobile: `https://antigravity.google/docs/mobile/overview`
- Plugins & Customization Discovery: `https://antigravity.google/docs/plugins` and `https://antigravity.google/docs/customization-discovery`

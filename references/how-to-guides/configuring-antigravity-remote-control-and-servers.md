# How to Configure Antigravity Remote Control, Shared Servers & Multi-Device Access (`how-to-guides/configuring-antigravity-remote-control-and-servers.md`)

This runbook provides task-focused operational recipes for naming and running Antigravity Remote Control hosts, operating local and cloud shared servers, launching the local Web UI (`--hub`), and connecting from SSH, Android/iOS mobile devices, and secondary computers.

For full specification matrices, configuration schemas, and compatibility tables, see [Antigravity Remote Control, Shared Servers & Connectivity Reference](../reference/antigravity-remote-control-and-shared-servers-reference.md).

---

## 1. Choosing the Right Remote or Shared Mode

```text
                       +-------------------------------------------+
                       | WHERE DO YOUR CODE AND TOOLCHAINS LIVE?   |
                       +-------------------------------------------+
                                             |
                   +-------------------------+-------------------------+
                   |                                                   |
                   v                                                   v
    +-----------------------------+                     +-----------------------------+
    | LOCAL WORKSTATION / SERVER  |                     | GOOGLE-MANAGED CLOUD        |
    | (Local repo, SDKs, Docker)  |                     | (No host needs to stay on)  |
    +-----------------------------+                     +-----------------------------+
                   |                                                   |
       +-----------+-----------+--------------------+                  v
       |                       |                    |       +-------------------------+
       v                       v                    v       | Remote Agents (Cloud)   |
+-------------+      +------------------+   +------------+  | agy --remote-agent      |
| Need Mobile |      | Direct SSH to    |   | Local-only |  | antigravity.google.com  |
| or Web from |      | 64-bit Linux     |   | visual UI  |  | Antigravity Mobile      |
| anywhere?   |      | (no cloud relay) |   | or TUI?    |  +-------------------------+
+-------------+      +------------------+   +------------+
       |                       |                    |
       v                       v                    +------------------+
+------------------+   +----------------+           |                  |
| Remote Control   |   | Connect over   |           v                  v
| Daemon:          |   | SSH (Desktop   |   +---------------+  +------------------+
| agy remote-      |   | App) OR        |   | Local Web UI: |  | Shared Terminal: |
| control start    |   | ssh -L +       |   | agy --hub     |  | agy server start |
| --name "<host>"  |   | agy --hub      |   | (:4400)       |  | + agy agentview  |
+------------------+   +----------------+   +---------------+  +------------------+
```

---

## 2. Starting & Naming Remote Control with a Custom Hostname

### 2.1 Persistent Headless Daemon (Recommended)

Use the headless daemon when you want your machine to remain reachable across logouts and reboots—and simultaneously act as the shared local CLI server (`v1.6.0+`).

1. **Register and start with a custom hostname:**
   ```bash
   agy remote-control start --name "workstation-primary"
   ```
   - **Windows boot persistence:** Run the command in an **Administrator** PowerShell or Command Prompt to register a start-at-boot Scheduled Task. Running from a standard prompt registers a login-scoped service (or pass `--session` explicitly to force login-scoped behavior).
   - **Renaming later:** Re-run `agy remote-control start --name "new-hostname"`; the daemon updates the name and restarts cleanly.

2. **Verify status and active instance name:**
   ```bash
   agy remote-control status
   ```

3. **Alternative — rename via `config.json`:**
   - Open `~/.gemini/config/config.json` (Windows: `%USERPROFILE%\.gemini\config\config.json`).
   - Set `"cliRemoteControlHostname": "workstation-primary"` (do not confuse with `"remoteControlHostname"`, which belongs to the Desktop Antigravity App).
   - Save and apply the change by restarting the daemon:
     ```bash
     agy remote-control start
     ```

4. **Stop and unregister the daemon:**
   ```bash
   agy remote-control stop
   ```

### 2.2 Desktop Antigravity App Hostname

If you run the Desktop Antigravity App alongside the CLI daemon on the same machine, assign distinct names to avoid duplicate-looking entries:

1. Press `Ctrl + ,` (macOS: `Cmd + ,`) to open **Settings**.
2. Go to **System > Environments > Remote Control**.
3. Toggle **Enable Remote Control** on.
4. Set **Device name** (for example, `workstation-app`) to distinguish it from the CLI daemon (`workstation-cli`).

### 2.3 Sharing an Active CLI Session Without Leaving It

If you are already inside a standalone `agy` terminal session and want to continue it from a browser or phone without exiting:

1. Run inside the active prompt:
   ```text
   /remote-control
   ```
2. Antigravity creates a temporary per-session hostname (e.g., `devbox-swift-falcon`) and prints a direct link (`https://antigravity.google.com/r/<instance-id>?p=c%2F<conversation-id>`).
3. Open that URL on any device signed into the same Google Account for live bidirectional sync (prompts, diffs, and tool approvals stay synchronized in real time).
4. To close the remote tunnel while keeping the local terminal open:
   ```text
   /remote-control off
   ```

---

## 3. Running a Shared Server (Local vs. Cloud)

### 3.1 Local Shared Server for Parallel Terminal Sessions

Use the shared local CLI server (`v1.6.0+`) so multiple terminal tabs share live state and active agent turns survive disconnects.

- **Option A — Standalone local shared server (no Remote Control):**
  ```bash
  agy server start
  agy agentview
  ```
  Attach additional terminals in other repositories:
  ```bash
  agy --server
  ```
- **Option B — Unified local shared server + Remote Control (recommended for hybrid access):**
  ```bash
  agy remote-control start --name "workstation-cli"
  agy agentview
  ```
  In `v1.6.0+`, the Remote Control daemon owns the shared local server process. Always stop or restart it via `agy remote-control stop` / `agy remote-control start` (never `agy server stop`).
- **Auto-attach every new terminal:** Add to `~/.gemini/antigravity-cli/settings.json`:
  ```json
  {
    "sharedServer": "auto-start",
    "agentViewOnStart": false
  }
  ```
- **Detach without stopping active work:** Run `/detach` inside any shared-server session. Active turns continue in the background; run `agy agentview` later to reattach.

> [!NOTE]
> A standalone `agy` session cannot be attached to the shared server mid-session, and `agy --hub` cannot be combined with `--server`, `server`, or `agentview`.

### 3.2 Local Web UI (`agy --hub`) Without Cloud Relay

Use `--hub` when you want the visual Antigravity workspace in your browser directly on `localhost` (great for WSL2, headless Linux, or non-VS Code editors):

```bash
# Default port 4400
agy --hub

# Custom port if 4400 is already occupied
agy --hub --hub-port 8080
```

1. Open the printed URL **including the `#t=<token>` fragment** (e.g., `http://localhost:4400/#t=<token>`) in your browser.
2. **WSL2 tip:** Run the Linux `agy --hub` binary inside WSL2 and open the printed `http://localhost:4400/#t=<token>` URL directly in your Windows browser (use `127.0.0.1` if IPv6 localhost forwarding fails).
3. Press `Ctrl + C` in the terminal to stop the server.

### 3.3 Cloud Shared Environment (Remote Agents)

Run autonomous tasks in Google-managed cloud sandboxes that continue working even when your laptop is powered off:

- **From CLI:**
  ```bash
  # Start a cloud Remote Agents session in the default remote project
  agy --remote-agent

  # Target a specific cloud project by name or ID
  agy --remote-agent --project "<project-name-or-id>"

  # Monitor all cloud conversations in Agent View
  agy agentview --remote-agent
  ```
- **From Web or Mobile:** Open `https://antigravity.google.com` or **Antigravity Mobile**, select **Remote**, attach GitHub repositories or Google Drive resources to a Project, and start a run.

---

## 4. Connecting via SSH

### 4.1 Antigravity App: Managed Connect over SSH (Recommended for Linux Hosts)

1. Ensure the remote host is 64-bit Linux (`glibc` 2.26+) with `AllowTcpForwarding yes` in `/etc/ssh/sshd_config`.
2. Add your host alias to `~/.ssh/config`:
   ```text
   Host devbox
     HostName 203.0.113.10
     User alice
     Port 2222
     IdentityFile ~/.ssh/id_ed25519
   ```
3. In the Antigravity App, press `Ctrl + Shift + P` (macOS: `Cmd + Shift + P`) and run **Connect to SSH Host...**, or launch from CLI with `antigravity --ssh-host=devbox`.
4. Authenticate via your OpenSSH keys/`ssh-agent` and complete OAuth sign-in in the `(SSH: devbox)` window.
   - **Windows tip:** Load your key into `ssh-agent` and run `ssh devbox` once in PowerShell to populate `known_hosts` before connecting from the App.
5. Closing the window disconnects the tunnel while leaving the remote server and agents running. To shut down the remote server completely, run **Stop SSH Server...** from the sidebar or command palette.

### 4.2 Browser over SSH Tunnel (`ssh -L` + `agy --hub`)

Use this when you do not want to install the Desktop App or prefer working in a browser with no cloud relay:

```bash
# Terminal 1 (local machine): forward matching port to the remote host
ssh -L 4400:localhost:4400 user@remote-host

# Inside the SSH session (use tmux/screen to survive SSH drops)
agy --hub
```

Open the printed `http://localhost:4400/#t=<token>` URL in your local browser. Always keep the local and remote port numbers identical (e.g., `ssh -L 4401:localhost:4401` with `agy --hub --hub-port 4401`) to satisfy `Origin` header validation.

---

## 5. Connecting from Android, iOS/iPadOS & Other Computers

### 5.1 Connecting from Antigravity Mobile (Android / iOS / iPadOS)

1. Install **Antigravity Mobile** (Android 14+ via Google Play; iOS 26+ / iPadOS 26+ via Apple App Store) and sign in with the same eligible Google Account used on your host.
2. Pair your host using one of three methods:
   - **QR Code (Desktop App):** Open **Settings > Environments > Remote Control** (or conversation menu `⋮` > **Remote Control**) and scan the QR code with the in-app scanner.
   - **Direct Link (CLI or App):** Open an `antigravity.google.com/r/...` link on your phone.
   - **Device Picker:** Open **All devices > Connect a Computer...** on the Mobile Home screen.
3. Unlock the host with biometrics or device screen lock when prompted (`Require authentication` is enabled by default under **Settings > Connected machines**).
4. Select your online computer (`Connected · Direct` on LAN or `Connected · Relayed` remotely) to inspect diffs, approve tool calls, pick Git branches/worktrees, or take over live browser subagents.

### 5.2 Connecting from Other Computers (Web & Desktop App)

- **Any Web Browser:** Navigate to `https://antigravity.google.com`, sign in with the same Google Account, and pick your host (e.g., `workstation-cli` or `workstation-app`) from the instance switcher.
- **Another Desktop Antigravity App (`v2.43.0+`):** Paired Remote Control computers and their projects/conversations appear directly in the left sidebar alongside local projects, enabling seamless handoff across workstations.

### 5.3 Sharing a Host with Another Person (Multi-User & Household Access)

Antigravity Remote Control enforces a strict **single-account invariant (`1 daemon = 1 Google Account`)**: cross-account pairing against the same daemon is blocked by design, and the `agy` CLI binds a single Google Account to the OS user's `$HOME` (`~/.gemini/`). Never sign a second person into your own Google Account or give them access to your personal OS user/shell.

1. **Recommended for local execution on a shared Windows workstation (Dedicated WSL2 Sandbox Distro `antigravity-home`):**
   - Provision the isolated WSL2 distribution `antigravity-home` (`gh tl distro install antigravity-home` from `foundation/distributions/home/`), configured with `[automount] enabled=false`, `[interop] enabled=false`, `appendWindowsPath=false`, and `systemd=true`.
   - Create each household member as an unprivileged Linux user with `UID >= 2001` (outside `sudo`, `chmod 700` home directory, `systemd` linger enabled) via `sudo home-add-user <name>`. Reserving `UID 1000` (`homeadmin`) for local maintenance and applying `chmod 700` on the maintainer's `/home/tupy/projects` bind-mounted at `/mnt/wsl/projects` ensures zero cross-distro file leakage.
   - Have each person authenticate with **their own Google Account** and start their own daemon:
     ```bash
     wsl -d antigravity-home -u <name> -- bash -lc 'agy login && agy remote-control start --name "home-<name>"'
     ```
   - Because WSL2 terminates idle distributions even when `systemd` user services are active, register a lightweight hidden Windows Scheduled Task keepalive:
     ```powershell
     wsl.exe -d antigravity-home -u homeadmin --exec /usr/bin/sleep infinity
     ```
2. **Alternatives by trust & workload boundary:**
   - **Cloud Remote Agents (`Remote`):** Best when the other person does not need local execution on your workstation—each person signs into their own Google Account and runs in Google-managed cloud sandboxes.
   - **Dedicated Windows Standard User:** Use only if the other person specifically needs native Windows apps/toolchains on the workstation.
   - **LAN `ssh -L 4400:localhost:4400` + `agy --hub`:** Ad-hoc browser access on a trusted LAN (shares host OS user, files, and quota; not isolated).
3. **Google One Family Quota Governance Warning:**
   - Independent personal Google Accounts (Free or their own AI Plus/Pro/Ultra) consume their own separate quota with zero impact on the maintainer.
   - Members of the maintainer's **Google One Family Group** (AI Pro / AI Ultra) share a **single pooled quota** across the family (5-hour and weekly limits without per-member caps); heavy autonomous agent runs by a family member directly deplete the maintainer's shared pool.

---

## 6. Sharing Local Server Plugins & Making Plugins Work on Android / iOS

### 6.1 Sharing Plugins Installed Locally on the Host Server

Any plugin installed on the computer running the Antigravity server is automatically shared across all local runtimes (`agy`, `agy server`, `agy --hub`, `agy remote-control start`, and the Desktop App) when placed in the standard discovery paths:

1. **Global plugins (available in every workspace on the host):**
   - Install via Marketplace or local path:
     ```bash
     agy plugin install <plugin-name>@antigravity-plugins-official
     agy plugin install /path/to/local/plugin
     ```
   - Or place/register plugins in `~/.gemini/config/plugins/` and `~/.gemini/config/plugins.json` (Windows: `%USERPROFILE%\.gemini\config\`).
   - Verify active plugins and component counts:
     ```bash
     agy plugin list
     ```
2. **Workspace-scoped plugins (for example, `org/.agents/plugins.json` loading `agent-mesh/plugins/packages`):**
   - Commit or configure `.agents/plugins.json` (or `.agents/plugins/`) in the repository root.
   - Start your server or open your project inside that workspace directory (or pass `--add-dir <path>`).
   - If using the Desktop App (`v2.43.0+`), approve the **Trust Folder** prompt so repository-level MCP servers, hooks, and custom agents are not blocked by Restricted Mode.

### 6.2 Making Local & Custom Plugins Work on Android for NEW Conversations (Fixing `CLI Project`)

A common pitfall when connecting Android to a CLI host is that workspace plugins (such as `org/.agents/plugins.json`) work inside **existing** conversations (which remember their launch folder), but do **not** appear when tapping **`+ New`** on Android under the default **`CLI Project`** (`default-cli-project`).

Apply these three practices together so every new conversation on Android has full access to your local plugins and MCP servers:

1. **Run the persistent headless daemon with a fixed hostname (instead of ephemeral `/remote-control`):**
   ```powershell
   agy remote-control start --name "tupymachine-cli"
   ```
   This eliminates random session hostnames (such as `tupymachine-warp-crazy`), survives terminal exits, and doubles as the shared local CLI server (`v1.6.0+`).
2. **Register custom org plugins globally in `~/.gemini/config/plugins.json` (Windows: `%USERPROFILE%\.gemini\config\plugins.json`):**
   ```json
   {
     "entries": [
       {
         "path": "C:/Users/<user>/projects/org/agent-mesh/plugins/packages"
       }
     ]
   }
   ```
   Once declared globally, every new conversation on that host—regardless of which folder or project is opened from Android, Web, `agy --hub`, or `agy agentview`—automatically discovers all `agent-mesh` plugins, skills, rules, and local `stdio` MCP servers.
3. **Create a named Antigravity Project (or select the workspace folder on Android):**
   - **Desktop App:** Click **Create New Project**, add your repository folders (e.g., `C:\Users\<user>\projects\org`), trust the folder, and configure per-project permissions. That named project appears automatically on Android when connected via Remote Control.
   - **CLI:** Launch with `agy --new-project` or `agy --project=<project_id>`, or move an active thread with `/fork <project_id>`.
   - **Android:** Select your paired host (`tupymachine-cli`) in the **Environment / Devices** sheet, tap **Open Folder...** to target your repo checkout, and invoke host skills with `/` or rules/files with `@`.
4. **Manage or authorize host plugins from Android:**
   - Open **Settings > Manage plugins** (Android) or **Settings > Plugins** (iOS/iPadOS).
   - Switch to **`<Computer> plugins`** to toggle plugins on/off or reconnect any plugin flagged **Needs reconnect** via Chrome Custom Tabs (Android) or `ASWebAuthenticationSession` (iOS).

### 6.3 Configuring Cloud Remote Agents Projects (`--remote-agent`) & Org GitHub Considerations

When you select **Remote** (cloud sandbox) on Android, Web, or CLI (`agy --remote-agent`) so your workstation can stay offline:

1. **Create a Remote Project with GitHub repositories:**
   - In CLI: run `agy --remote-agent`, then `/projects` > **`+ New project...`**, attach your `tupynambalucas-dev` repositories, and press `Ctrl + S`.
   - **Same-owner invariant:** All private repositories inside a single Remote Project must share the same GitHub owner (keep `tupynambalucas-dev/*` private repos in one Remote Project and personal `@tupynambalucas` private repos in another).
2. **Bootstrap the cloud environment with `.agents/environment.json` and `/credentials`:**
   - Run `/env-setup` inside a remote conversation to generate `<repo>/.agents/environment.json` (with `install` and optional `terminals` commands) and open a PR.
   - Run `/credentials` (or Web/App **Project Settings > Environment**) to store API tokens as host-scoped **Network secrets** (never hardcoded in `environment.json`).
3. **Bring plugins and skills to Cloud Remote Agents:**
   - **Marketplace plugins:** Open **Settings > Manage plugins > `Remote plugins`** on Android (or Desktop/Web **Plugins > Marketplace**; supported Marketplace plugins sync bidirectionally with Desktop App `v2.43.0+` on personal Google Accounts).
   - **Repository rules and skills:** Commit `AGENTS.md`, `GEMINI.md`, and `.agents/skills/<name>/SKILL.md` to attached GitHub repositories.
   - **Personal skills (without a repo):** Upload skill folders (up to 2 MiB and 100 files) from Desktop/Web under **Plugins > Skills > `+` (Add Skill)**.
   - **Local `stdio` MCP limitation:** Disk-only plugins and local `stdio` MCP servers (`agent-mesh/mcp/servers/*/dist/bin.cjs`) cannot execute in cloud **Remote** sandboxes—switch back to your paired Remote Control host whenever you need them.
4. **GitHub Projects vs. Antigravity Projects (`tupynambalucas-dev` governance note):**
   - **GitHub Projects (v2)** boards (`gh project list`, which requires `gh auth refresh -s read:project`) are independent of **Antigravity Projects** and do not change how Antigravity loads workspaces or plugins.
   - Because `tupynambalucas-dev` enforces `web_commit_signoff_required: true` and SSH commit signing on protected branches, treat Cloud Remote Agents PRs as draft/staging branches or verify branch ruleset compliance before merging.

---

## 7. Quick Troubleshooting Checklist

| Symptom | Resolution |
| :--- | :--- |
| **Rename did not take effect on CLI daemon** | The daemon reads `cliRemoteControlHostname` only at startup. Run `agy remote-control start --name "<new-name>"`. |
| **Windows daemon stops after reboot** | Re-run `agy remote-control start` from an **Administrator** prompt to register a boot-time Scheduled Task. |
| **Two entries for the same workstation in dashboard** | One is the Desktop App (`remoteControlHostname`) and one is the CLI daemon (`cliRemoteControlHostname`). Give them distinct names. |
| **`shared server is managed by remote-control`** | Do not use `agy server stop`/`restart`; use `agy remote-control stop` and `agy remote-control start`. |
| **`403 Forbidden Origin` over `ssh -L` with `--hub`** | Local and remote ports do not match. Align both ports (e.g., `-L 8080:localhost:8080` and `--hub-port 8080`). |
| **Machine missing from Web/Mobile dashboard** | Run `agy remote-control status`. If auth expired, run `agy login` and then `agy remote-control start`. For Google Workspace accounts, confirm an admin enabled **Remote Control** in the Gemini Admin Console. |
| **Custom local plugins missing on Android** | Confirm the Android composer is targeting your **paired Remote Control computer** (not **Remote**) and has opened the workspace folder containing `.agents/plugins.json` (or that the plugin is installed globally in `~/.gemini/config/plugins/`). |
| **Plugin shows `Needs reconnect` on Android** | Open **Settings > Manage plugins** (Android), pick **Remote** or `<Computer> plugins`, and re-authorize via Chrome Custom Tabs. |

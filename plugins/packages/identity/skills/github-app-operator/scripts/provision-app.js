#!/usr/bin/env node

/**
 * Automated GitHub App Provisioning via Manifest Flow
 * Encapsulated within @tupynambalucas-dev/agent-plugin-plugin-github-org
 *
 * Usage:
 *   node provision-app.js --profile=manager
 *   node provision-app.js --profile=assistant
 */

import http from 'node:http';
import https from 'node:https';
import { exec } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3333;
const ORG_NAME = 'tupynambalucas-dev';

const profileArg = process.argv.find((a) => a.startsWith('--profile='));
const profile = profileArg ? profileArg.split('=')[1] : 'manager';

const PROFILES = {
  manager: {
    appName: 'tupynambalucas-org-manager',
    description: 'High-privilege organizational governance operator for tupynambalucas-dev.',
    permissions: {
      organization_administration: 'write',
      members: 'write',
      administration: 'write',
      contents: 'write',
      pull_requests: 'write',
      issues: 'write',
      actions: 'write',
      packages: 'write',
      secret_scanning_alerts: 'write',
      dependabot_alerts: 'write',
    },
    events: [],
  },
  automation: {
    appName: 'tupynambalucas-automation',
    description: 'Autonomous CI/CD, continuous delivery, and repository automation identity for tupynambalucas-dev.',
    permissions: {
      actions: 'write',
      checks: 'write',
      contents: 'write',
      deployments: 'write',
      issues: 'write',
      metadata: 'read',
      packages: 'write',
      pull_requests: 'write',
      statuses: 'write',
      workflows: 'write',
      attestations: 'write',
    },
    events: [],
  },
  guardian: {
    appName: 'tupynambalucas-guardian',
    description: 'Autonomous policy enforcement, security compliance auditing, and Pull Request quality gate guardian for tupynambalucas-dev.',
    permissions: {
      checks: 'read',
      contents: 'read',
      issues: 'write',
      metadata: 'read',
      pull_requests: 'write',
      security_events: 'read',
      statuses: 'read',
      vulnerability_alerts: 'read',
    },
    events: ['pull_request', 'pull_request_review', 'check_suite', 'check_run'],
  },
  'developer-tools': {
    appName: 'tupynambalucas-developer-tools',
    description: 'Developer workstation identity, CLI extensions (gh-tl), and autonomous agent workflows for tupynambalucas-dev.',
    permissions: {
      contents: 'write',
      pull_requests: 'write',
      issues: 'write',
      actions: 'read',
      packages: 'read',
    },
    events: [],
  },
};

const selected = PROFILES[profile] || PROFILES.manager;

function tryLoadDeclarativeManifest(profileName) {
  const mapping = {
    manager: 'org-manager',
    'org-manager': 'org-manager',
    automation: 'automation',
    guardian: 'guardian',
    'developer-tools': 'developer-tools',
  };
  const dirName = mapping[profileName] || profileName;
  const candidatePaths = [
    path.resolve(process.cwd(), 'foundation', 'identity', 'apps', 'github', dirName, 'manifest.json'),
    path.resolve(__dirname, '../../../../../../foundation/identity/apps/github', dirName, 'manifest.json'),
    path.resolve(process.cwd(), '..', 'foundation', 'identity', 'apps', 'github', dirName, 'manifest.json'),
  ];
  for (const p of candidatePaths) {
    if (fs.existsSync(p)) {
      try {
        return JSON.parse(fs.readFileSync(p, 'utf8'));
      } catch {}
    }
  }
  return null;
}

const declarative = tryLoadDeclarativeManifest(profile);

const MANIFEST = {
  name: declarative?.name || selected.appName,
  url: declarative?.url || 'https://identity-portal.tupynambalucas.dev',
  description: declarative?.description || selected.description,
  hook_attributes: declarative?.hook_attributes || {
    url: 'https://identity-portal.tupynambalucas.dev/webhooks/github',
    active: false,
  },
  redirect_url: `http://localhost:${PORT}/callback`,
  public: declarative?.public ?? false,
  default_permissions: declarative?.default_permissions || selected.permissions,
  default_events: declarative?.default_events || selected.events || [],
};

function openBrowser(url) {
  const start =
    process.platform === 'darwin'
      ? 'open'
      : process.platform === 'win32'
      ? 'start ""'
      : 'xdg-open';
  exec(`${start} "${url}"`);
}

function exchangeCode(code) {
  return new Promise((resolve, reject) => {
    const postData = '';
    const req = https.request(
      `https://api.github.com/app-manifests/${code}/conversions`,
      {
        method: 'POST',
        headers: {
          'User-Agent': 'tupynamba-github-app-provisioner/1.0.0',
          Accept: 'application/vnd.github+json',
          'Content-Length': Buffer.byteLength(postData),
        },
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try {
              resolve(JSON.parse(body));
            } catch (err) {
              reject(new Error(`Failed to parse response: ${err.message}`));
            }
          } else {
            reject(new Error(`Conversion failed with status ${res.statusCode}: ${body}`));
          }
        });
      }
    );

    req.on('error', reject);
    req.write(postData);
    req.end();
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  if (url.pathname === '/') {
    const formHtml = `<!DOCTYPE html>
<html>
<head>
  <title>Provisioning GitHub App: ${selected.appName}</title>
  <style>
    body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0d1117; color: #c9d1d9; }
    .card { background: #161b22; padding: 2rem; border-radius: 8px; border: 1px solid #30363d; max-width: 500px; text-align: center; }
    button { background: #238636; color: white; border: none; padding: 10px 20px; font-size: 16px; border-radius: 6px; cursor: pointer; margin-top: 15px; }
    button:hover { background: #2ea043; }
  </style>
</head>
<body>
  <div class="card">
    <h2>GitHub App Manifest Provisioning</h2>
    <p>Creating <strong>${selected.appName}</strong> (Profile: <code>${profile}</code>) in organization <strong>${ORG_NAME}</strong>.</p>
    <form id="manifestForm" action="https://github.com/organizations/${ORG_NAME}/settings/apps/new" method="post">
      <textarea id="manifestInput" name="manifest" style="display:none"></textarea>
      <button type="submit">Click Here to Confirm on GitHub</button>
    </form>
  </div>
  <script>
    const manifestJson = ${JSON.stringify(JSON.stringify(MANIFEST))};
    document.getElementById('manifestInput').value = manifestJson;
    document.getElementById('manifestForm').submit();
  </script>
</body>
</html>`;

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(formHtml);
    return;
  }

  if (url.pathname === '/callback') {
    const code = url.searchParams.get('code');
    if (!code) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Missing code parameter.');
      return;
    }

    try {
      const appData = await exchangeCode(code);

      console.log('\n======================================================');
      console.log(`GITHUB APP CREATED: ${appData.name}`);
      console.log('======================================================');
      console.log(`App ID:          ${appData.id}`);
      console.log(`Client ID:       ${appData.client_id}`);
      console.log(`Slug:            ${appData.slug}`);
      console.log('------------------------------------------------------');
      console.log('INSTALLATION URL:');
      console.log(`https://github.com/organizations/${ORG_NAME}/settings/apps/${appData.slug}/installations`);
      console.log('------------------------------------------------------');
      console.log('CREDENTIALS:');
      console.log(`GITHUB_APP_ID=${appData.id}`);
      console.log(`GITHUB_APP_CLIENT_ID=${appData.client_id}`);
      console.log(`GITHUB_APP_SLUG=${appData.slug}`);

      // Save .pem file locally into agent-mesh root
      const agentMeshRoot = path.resolve(__dirname, '../../../../');
      const pemFileName = `${appData.slug}.private-key.pem`;
      const pemPath = path.resolve(agentMeshRoot, pemFileName);
      fs.writeFileSync(pemPath, appData.pem, { mode: 0o600 });
      console.log(`Private key written to: ${pemPath}`);
      console.log('======================================================\n');

      const successHtml = `<!DOCTYPE html>
<html>
<head>
  <title>GitHub App Created</title>
  <style>
    body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #0d1117; color: #c9d1d9; }
    .card { background: #161b22; padding: 2rem; border-radius: 8px; border: 1px solid #30363d; max-width: 600px; text-align: left; }
    code { background: #21262d; padding: 2px 6px; border-radius: 4px; color: #58a6ff; }
    a { color: #58a6ff; }
  </style>
</head>
<body>
  <div class="card">
    <h2 style="color: #3fb950; text-align: center;">GitHub App Provisioned Successfully</h2>
    <p><strong>App Name:</strong> ${appData.name}</p>
    <p><strong>App ID:</strong> <code>${appData.id}</code></p>
    <p><strong>Private Key:</strong> Saved to <code>${pemFileName}</code></p>
    <hr style="border-color: #30363d;" />
    <p><strong>Next Step:</strong> Install the App in your organization:</p>
    <p><a href="https://github.com/organizations/${ORG_NAME}/settings/apps/${appData.slug}/installations" target="_blank">Open Installation Page on GitHub</a></p>
  </div>
</body>
</html>`;

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(successHtml);

      setTimeout(() => {
        const installUrl = `https://github.com/organizations/${ORG_NAME}/settings/apps/${appData.slug}/installations`;
        console.log(`Opening installation page: ${installUrl}`);
        openBrowser(installUrl);
      }, 1000);

      setTimeout(() => {
        console.log('Provisioning complete. Closing server.');
        server.close();
        process.exit(0);
      }, 5000);
    } catch (err) {
      console.error('Error exchanging code:', err.message);
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end(`Error: ${err.message}`);
    }
  }
});

server.listen(PORT, () => {
  console.log(`GitHub App Provisioner listening on http://localhost:${PORT}`);
  console.log(`Initiating flow for profile '${profile}' (${selected.appName})...`);
  console.log(`If your browser did not open automatically, please open: http://localhost:${PORT}`);
  openBrowser(`http://localhost:${PORT}`);
});

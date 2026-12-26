#!/usr/bin/env node

/**
 * Sovereign Plugin MCP Launcher - mercadopago plugin
 * Enterprise Standard for @tupynambalucas-dev
 *
 * Pure Node.js Stdio-to-Streamable-HTTP JSON-RPC bridge for Mercado Pago's
 * official remote MCP server (https://mcp.mercadopago.com/mcp).
 *
 * Architectural Guarantees:
 * 1. Zero OAuth Browser Popups: Exposes a pure 'stdio' transport to Antigravity
 *    and Claude Code without spawning 'mcp-remote' or OAuth browser flows.
 * 2. Client-Scoped Credential Cascade: Resolves MERCADOPAGO_ACCESS_TOKEN from
 *    process env (Infisical) -> cwd/.env (client repo) -> parent .env files.
 * 3. Rate-Limit & Auth Hold Circuit-Breaker: Holds rejected tokens locally for
 *    60s (resetting immediately when .env changes) to avoid repeated 401/429s.
 * 4. Zero Plaintext Leakage: Credentials stay strictly in Node.js memory and
 *    never appear in OS process arguments or stderr logs.
 */

const path = require('path');
const fs = require('fs');
const readline = require('readline');

const PLUGIN_NAME = 'mercadopago';
const DEFAULT_MCP_URL = 'https://mcp.mercadopago.com/mcp';
const REQUEST_TIMEOUT_MS = 120_000;
const AUTH_HOLD_MS = 60_000;

const ENV_CANDIDATES = [
  path.resolve(process.cwd(), '.env'),
  path.resolve(process.cwd(), '..', '.env'),
  path.resolve(__dirname, '..', '.env'),
  path.resolve(__dirname, '..', '..', '..', '.env'),
  path.resolve(__dirname, '..', '..', '..', '..', '.env'),
  path.resolve(__dirname, '..', '..', '..', '..', '..', '.env')
];

const INITIAL_ENV_TOKEN = (process.env.MERCADOPAGO_ACCESS_TOKEN || '').trim();

function resolveRuntimeConfig() {
  const merged = {};
  for (const envPath of ENV_CANDIDATES) {
    if (fs.existsSync(envPath)) {
      try {
        const raw = fs.readFileSync(envPath, 'utf8');
        for (const line of raw.split('\n')) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) continue;
          const eqIdx = trimmed.indexOf('=');
          if (eqIdx > 0) {
            const k = trimmed.slice(0, eqIdx).trim();
            const v = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
            if (v && !v.startsWith('<YOUR_') && merged[k] === undefined) {
              merged[k] = v;
            }
          }
        }
      } catch (e) {}
    }
  }

  const token =
    INITIAL_ENV_TOKEN && !INITIAL_ENV_TOKEN.startsWith('<YOUR_')
      ? INITIAL_ENV_TOKEN
      : merged.MERCADOPAGO_ACCESS_TOKEN || null;

  const rawBaseUrl = process.env.MERCADOPAGO_MCP_URL || merged.MERCADOPAGO_MCP_URL || '';
  const targetUrl =
    rawBaseUrl && !rawBaseUrl.startsWith('<YOUR_') ? rawBaseUrl : DEFAULT_MCP_URL;

  const profile = process.env.MESH_PROFILE || merged.MESH_PROFILE || 'local';
  const isClusterMode =
    profile === 'cluster' ||
    (process.env.CORTEX_GATEWAY_ENABLED || merged.CORTEX_GATEWAY_ENABLED) === 'true';
  const gatewayBaseUrl =
    process.env.CORTEX_GATEWAY_URL || merged.CORTEX_GATEWAY_URL || 'http://localhost:8080';
  const gatewayToken =
    process.env.TUPYNAMBA_GATEWAY_TOKEN || merged.TUPYNAMBA_GATEWAY_TOKEN || null;

  return {
    token: token ? token.trim() : null,
    targetUrl: isClusterMode ? `${gatewayBaseUrl.replace(/\/+$/, '')}/mcp` : targetUrl,
    isClusterMode,
    gatewayToken: gatewayToken && !gatewayToken.startsWith('<YOUR_') ? gatewayToken.trim() : null
  };
}

const OFFLINE_MERCADOPAGO_TOOLS = [
  {
    name: 'search_documentation',
    description: 'Search Mercado Pago Developers official documentation in pt, es, or en.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
        language: { type: 'string', enum: ['pt', 'en', 'es'], description: 'Documentation language' }
      },
      required: ['query', 'language']
    }
  },
  {
    name: 'quality_checklist',
    description: 'Retrieve required fields and best practices evaluated by Mercado Pago integration quality.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'quality_evaluation',
    description: 'Evaluate production integration quality using an order_id or payment_id.',
    inputSchema: {
      type: 'object',
      properties: {
        order_id: { type: 'string', description: 'Production Order ID (Orders API)' },
        payment_id: { type: 'number', description: 'Production Payment ID (Payments API)' }
      }
    }
  },
  {
    name: 'save_webhook',
    description: 'Configure or update production and sandbox webhook callback URLs and notification topics.',
    inputSchema: {
      type: 'object',
      properties: {
        callback: { type: 'string', description: 'Production webhook URL' },
        callback_sandbox: { type: 'string', description: 'Sandbox webhook URL' },
        topics: { type: 'array', items: { type: 'string' }, description: 'Notification topics' }
      }
    }
  },
  {
    name: 'notifications_history',
    description: 'Diagnose webhook notification delivery history and failure reports.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'create_test_user',
    description: 'Create a Mercado Pago sandbox test user (seller, buyer, or integrator) with initial balance.',
    inputSchema: {
      type: 'object',
      properties: {
        site_id: { type: 'string', description: 'Country site ID (e.g., MLB for Brazil)' },
        description: { type: 'string', description: 'Test user description' },
        profile: { type: 'string', enum: ['seller', 'buyer', 'integrator'] },
        amount: { type: 'number', description: 'Initial balance' }
      },
      required: ['site_id', 'description', 'profile']
    }
  },
  {
    name: 'add_money_test_user',
    description: 'Add sandbox balance to an existing Mercado Pago test user.',
    inputSchema: {
      type: 'object',
      properties: {
        test_user_id: { type: 'number', description: 'Test user ID' },
        amount: { type: 'number', description: 'Amount to credit (MLB: 100-50000 BRL)' }
      },
      required: ['test_user_id', 'amount']
    }
  },
  {
    name: 'list_test_orders',
    description: 'List sandbox Orders API test orders for an application.',
    inputSchema: {
      type: 'object',
      properties: {
        application_id: { type: 'string', description: 'Mercado Pago application ID' },
        begin_date: { type: 'string' },
        end_date: { type: 'string' },
        page: { type: 'integer' },
        status: { type: 'string' },
        payment_method_type: { type: 'string' }
      },
      required: ['application_id']
    }
  },
  {
    name: 'simulate_test_order_status',
    description: 'Simulate approved, canceled, or refunded status transition on a test order (ORDTST*).',
    inputSchema: {
      type: 'object',
      properties: {
        application_id: { type: 'string' },
        order_id: { type: 'string' },
        status: { type: 'string', enum: ['approved', 'canceled', 'refunded'] }
      },
      required: ['application_id', 'order_id', 'status']
    }
  },
  {
    name: 'search_order_logs',
    description: 'Search Orders API request metadata logs in test or production environments.',
    inputSchema: {
      type: 'object',
      properties: {
        application_id: { type: 'string' },
        environment: { type: 'string', enum: ['test', 'production'] },
        date_from: { type: 'string' },
        date_to: { type: 'string' },
        page: { type: 'number' },
        limit: { type: 'number' }
      },
      required: ['application_id', 'environment']
    }
  }
];

function classifyTokenDiagnostic(status, wwwAuth, rawBody) {
  return (
    `Mercado Pago MCP HTTP ${status}${wwwAuth ? ` (${wwwAuth})` : ''}${rawBody ? `: ${rawBody.slice(0, 300)}` : ''}. ` +
    'Verify MERCADOPAGO_ACCESS_TOKEN (TEST-* for sandbox or APP_USR-* for production) in Infisical or client .env. ' +
    'Note: create_application, application_list, and get_credentials require interactive OAuth 2.0.'
  );
}

function writeJsonRpc(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function answerLocalFallback(msg, reasonText) {
  if (msg.method === 'initialize') {
    writeJsonRpc({
      jsonrpc: '2.0',
      id: msg.id,
      result: {
        protocolVersion: (msg.params && msg.params.protocolVersion) || '2025-03-26',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'mercadopago-mcp-bridge', version: '1.0.0' }
      }
    });
    return;
  }
  if (msg.method === 'ping') {
    writeJsonRpc({ jsonrpc: '2.0', id: msg.id, result: {} });
    return;
  }
  if (msg.method === 'tools/list') {
    writeJsonRpc({
      jsonrpc: '2.0',
      id: msg.id,
      result: { tools: OFFLINE_MERCADOPAGO_TOOLS }
    });
    return;
  }
  if (msg.method === 'resources/list') {
    writeJsonRpc({ jsonrpc: '2.0', id: msg.id, result: { resources: [] } });
    return;
  }
  if (msg.method === 'prompts/list') {
    writeJsonRpc({ jsonrpc: '2.0', id: msg.id, result: { prompts: [] } });
    return;
  }
  if (msg.method === 'tools/call') {
    writeJsonRpc({
      jsonrpc: '2.0',
      id: msg.id,
      result: {
        isError: true,
        content: [{ type: 'text', text: reasonText }]
      }
    });
    return;
  }
  writeJsonRpc({
    jsonrpc: '2.0',
    id: msg.id,
    error: { code: -32001, message: reasonText }
  });
}

function startNativeStreamableHttpBridge() {
  let sessionId = null;
  let negotiatedProtocolVersion = null;
  let heldTokenState = null;
  let inFlight = 0;
  let stdinClosed = false;

  function maybeExit() {
    if (stdinClosed && inFlight === 0) {
      process.exit(0);
    }
  }

  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity,
    terminal: false
  });

  rl.on('line', async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    inFlight += 1;
    try {
      let msg;
      try {
        msg = JSON.parse(trimmed);
      } catch (e) {
        return;
      }

      const isNotification = msg && !Array.isArray(msg) && msg.id === undefined;
      const cfg = resolveRuntimeConfig();
      const bearer = cfg.isClusterMode ? cfg.gatewayToken : cfg.token;

      if (!cfg.isClusterMode && !bearer) {
        if (isNotification) return;
        answerLocalFallback(
          msg,
          'MERCADOPAGO_ACCESS_TOKEN is not configured. Populate MERCADOPAGO_ACCESS_TOKEN in your client .env (e.g., ecosystem/clients/<client>/.env) or Infisical. Hot-reload applies immediately on the next call.'
        );
        return;
      }

      if (
        !cfg.isClusterMode &&
        heldTokenState &&
        heldTokenState.token === bearer &&
        Date.now() < heldTokenState.until
      ) {
        if (isNotification) return;
        const waitSec = Math.ceil((heldTokenState.until - Date.now()) / 1000);
        answerLocalFallback(
          msg,
          `${heldTokenState.message} (Local probe hold active for ${waitSec}s; updating MERCADOPAGO_ACCESS_TOKEN in .env resets this immediately.)`
        );
        return;
      }

      const headers = {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream'
      };
      if (bearer) {
        headers.Authorization = `Bearer ${bearer}`;
      }
      if (sessionId) {
        headers['Mcp-Session-Id'] = sessionId;
      }
      if (negotiatedProtocolVersion && msg.method !== 'initialize') {
        headers['MCP-Protocol-Version'] = negotiatedProtocolVersion;
      }

      try {
        const response = await fetch(cfg.targetUrl, {
          method: 'POST',
          headers,
          body: trimmed,
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
        });

        const respSession = response.headers.get('mcp-session-id');
        if (respSession) sessionId = respSession;

        if (response.status === 202 || response.status === 204 || isNotification) {
          return;
        }

        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        const rawBody = await response.text();

        if (!response.ok) {
          let parsedErr = null;
          try {
            parsedErr = JSON.parse(rawBody);
          } catch (e) {}
          if (parsedErr && parsedErr.jsonrpc) {
            writeJsonRpc(parsedErr);
            return;
          }

          const wwwAuth = response.headers.get('www-authenticate') || '';
          const detail = cfg.isClusterMode
            ? `Cortex Gateway MCP HTTP ${response.status}: ${rawBody.slice(0, 300)}`
            : classifyTokenDiagnostic(response.status, wwwAuth, rawBody);

          if (
            !cfg.isClusterMode &&
            bearer &&
            (response.status === 401 || response.status === 403 || response.status === 429)
          ) {
            const retryAfter = Number(response.headers.get('retry-after'));
            const holdMs = retryAfter > 0 ? retryAfter * 1000 : AUTH_HOLD_MS;
            heldTokenState = { token: bearer, until: Date.now() + holdMs, message: detail };
            if (msg.method === 'initialize' || msg.method === 'tools/list') {
              process.stderr.write(`[launcher:${PLUGIN_NAME}] ${detail}\n`);
              answerLocalFallback(msg, detail);
              return;
            }
          }

          if (msg.method === 'tools/call') {
            writeJsonRpc({
              jsonrpc: '2.0',
              id: msg.id,
              result: { isError: true, content: [{ type: 'text', text: detail }] }
            });
          } else {
            writeJsonRpc({
              jsonrpc: '2.0',
              id: msg.id,
              error: { code: -32000, message: detail }
            });
          }
          return;
        }

        if (heldTokenState && heldTokenState.token === bearer) {
          heldTokenState = null;
        }

        if (contentType.includes('text/event-stream')) {
          let dataLines = [];
          for (const sseLine of rawBody.split(/\r?\n/)) {
            if (sseLine.startsWith('data:')) {
              dataLines.push(sseLine.slice(5).trimStart());
            } else if (sseLine === '' && dataLines.length > 0) {
              const payload = dataLines.join('\n').trim();
              dataLines = [];
              if (payload) {
                try {
                  const parsed = JSON.parse(payload);
                  if (msg.method === 'initialize' && parsed?.result?.protocolVersion) {
                    negotiatedProtocolVersion = parsed.result.protocolVersion;
                  }
                  writeJsonRpc(parsed);
                } catch (e) {}
              }
            }
          }
          if (dataLines.length > 0) {
            const payload = dataLines.join('\n').trim();
            if (payload) {
              try {
                const parsed = JSON.parse(payload);
                if (msg.method === 'initialize' && parsed?.result?.protocolVersion) {
                  negotiatedProtocolVersion = parsed.result.protocolVersion;
                }
                writeJsonRpc(parsed);
              } catch (e) {}
            }
          }
        } else if (rawBody.trim()) {
          const parsed = JSON.parse(rawBody);
          if (Array.isArray(parsed)) {
            for (const item of parsed) writeJsonRpc(item);
          } else {
            if (msg.method === 'initialize' && parsed?.result?.protocolVersion) {
              negotiatedProtocolVersion = parsed.result.protocolVersion;
            }
            writeJsonRpc(parsed);
          }
        }
      } catch (err) {
        if (!isNotification) {
          const errMsg = `Mercado Pago MCP transport error: ${err instanceof Error ? err.message : String(err)}`;
          if (msg.method === 'tools/call') {
            writeJsonRpc({
              jsonrpc: '2.0',
              id: msg.id,
              result: { isError: true, content: [{ type: 'text', text: errMsg }] }
            });
          } else {
            writeJsonRpc({
              jsonrpc: '2.0',
              id: msg.id,
              error: { code: -32000, message: errMsg }
            });
          }
        }
      }
    } finally {
      inFlight -= 1;
      maybeExit();
    }
  });

  rl.on('close', () => {
    stdinClosed = true;
    maybeExit();
  });
}

const targetService = process.argv[2] || 'mercadopago';
if (targetService !== 'mercadopago') {
  process.stderr.write(
    `[launcher:${PLUGIN_NAME}] Error: Unknown service '${targetService}'. Available: mercadopago\n`
  );
  process.exit(1);
}

startNativeStreamableHttpBridge();

# Mercado Pago Operations Plugin (`@tupynambalucas-dev/plugin-mercadopago`)

Enterprise plugin bridging the official remote [Mercado Pago MCP Server](https://github.com/mercadolibre/mercadopago-mcp-server) (`https://mcp.mercadopago.com/mcp`) over a pure Node.js `stdio -> Streamable HTTP` bridge with client-scoped credential isolation.

## Configuration

Set `MERCADOPAGO_ACCESS_TOKEN` via Infisical (`infisical run -- ...`) or a client-local `.env` file (e.g., `ecosystem/clients/<client>/.env`). The bridge resolves the token in memory with zero OAuth browser popups and never exposes credentials in CLI arguments.

For the 3 OAuth-only account management tools (`create_application`, `application_list`, `get_credentials`), connect temporarily to `https://mcp.mercadopago.com/mcp` via an OAuth-capable MCP client or manage the initial application in the Mercado Pago Developers dashboard.

## Included Capabilities

- **Rule**: `rules/mercadopago.md` (zero secret echo, production webhook confirmation gate, Split 1:1 API invariants, HMAC signature verification).
- **Skill**: `skills/mercadopago-ops-operator/SKILL.md` (sandbox test user bootstrap, webhook provisioning and diagnostics, quality audits, Orders API logs and simulation).

# Infisical CLI Personas Reference

- **Admin**: `infisical login --profile admin` -> used only for creating projects, machine identities, and org RBAC. Reads `.infisical.yaml` automatically (`project-id`, `environment`, `secret-path`).
- **Developer**:
  - Interactive: `infisical login` -> reads `.infisical.yaml` automatically (`environment: dev`).
  - Machine Identity: Universal Auth with `tupynambalucas-developer-operator` -> scoped to `dev` across `platform`/`agent-mesh`/`ecosystem`. Requires explicit `--projectId` or `INFISICAL_PROJECT_ID` (CLI ignores `project-id` in `.infisical.yaml` for Machine Identities).
- **Agent**: Universal Auth with `tupynambalucas-agent-operator` -> headless automation via `INFISICAL_CLIENT_ID` / `INFISICAL_CLIENT_SECRET`. Prefer `@tupynambalucas-dev/mcp-infisical`, which natively resolves `.infisical.yaml`.

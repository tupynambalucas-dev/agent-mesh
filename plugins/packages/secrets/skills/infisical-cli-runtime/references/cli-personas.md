# Infisical CLI Personas Reference

- **Admin**: `infisical login --profile admin` -> used only for creating projects, machine identities, and org RBAC.
- **Developer**: Universal Auth with `tupynambalucas-developer-operator` -> scoped to `dev` across platform/agent-mesh/ecosystem.
- **Agent**: Universal Auth with `tupynambalucas-agent-operator` -> headless automation via `INFISICAL_CLIENT_ID` / `INFISICAL_CLIENT_SECRET`.

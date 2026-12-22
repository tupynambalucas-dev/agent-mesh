# Changelog - @tupynambalucas-dev/mcp-communications

<!-- changelog-start -->

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-communications-v1.0.0...mcp-communications-v1.1.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **communications:** support releases and changelogs channels and 9-category Discord skill ([#114](https://github.com/tupynambalucas-dev/agent-mesh/issues/114)) ([594fe67](https://github.com/tupynambalucas-dev/agent-mesh/commit/594fe6750340ba3ecf3d4c9cc6101d3ec4cf906f))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Refactoring & Internal Architecture

* **cloudflare:** standardize worker and atomic token naming conventions ([#103](https://github.com/tupynambalucas-dev/agent-mesh/issues/103)) ([61f0d6d](https://github.com/tupynambalucas-dev/agent-mesh/commit/61f0d6d6c031d08d9698da7df787317e66bbd99f))
* **communications:** rename notifications plugin and mcp to communications ([#99](https://github.com/tupynambalucas-dev/agent-mesh/issues/99)) ([7833f33](https://github.com/tupynambalucas-dev/agent-mesh/commit/7833f3305f2c6f916dec8365b0564ceef923914e))


### Documentation & Specifications

* **discord:** document ops setup, bitfield 805325968, and MCP segregation ([#108](https://github.com/tupynambalucas-dev/agent-mesh/issues/108)) ([cbc4416](https://github.com/tupynambalucas-dev/agent-mesh/commit/cbc4416be3846d8625a9264c89e00a1ec9873425))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-communications bumped to 1.1.0

## [1.0.0] - 2026-12-06

### Features & Capabilities

* Initial release of the stateless Edge Notifications MCP server targeting `notify.tupynambalucas.dev`.

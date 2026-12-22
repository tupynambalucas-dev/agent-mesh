# Changelog - @tupynambalucas-dev/mcp-playwright

<!-- changelog-start -->

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-playwright-v1.2.0...mcp-playwright-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp-playwright:** ensure resilient fallback to @playwright/mcp when unbundled ([#54](https://github.com/tupynambalucas-dev/agent-mesh/issues/54)) ([9a97d53](https://github.com/tupynambalucas-dev/agent-mesh/commit/9a97d5348b64cda1b753a3523e867034b59b8085))
* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))

## [1.2.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-playwright-v1.1.0...mcp-playwright-v1.2.0) (2026-11-28)


### Features & Capabilities

* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp-playwright:** ensure resilient fallback to @playwright/mcp when unbundled ([#54](https://github.com/tupynambalucas-dev/agent-mesh/issues/54)) ([9a97d53](https://github.com/tupynambalucas-dev/agent-mesh/commit/9a97d5348b64cda1b753a3523e867034b59b8085))
* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))

## [1.0.0] - 2026-11-03

### Features & Capabilities

- [9c99bf8](https://github.com/tupynambalucas-dev/agent-mesh/commit/9c99bf8) feat(playwright): initial enterprise release of dual-mode MCP server for browser automation ([@tupynambalucas](https://github.com/tupynambalucas))
- [a1b2c3d](https://github.com/tupynambalucas-dev/agent-mesh/commit/a1b2c3d) feat(playwright): provide dual-mode transport with Kubernetes HTTP :8080 and Stdio failover ([@tupynambalucas](https://github.com/tupynambalucas))

### Committers: 1

- Tupynambá Lucas V. R. ([@tupynambalucas](https://github.com/tupynambalucas))

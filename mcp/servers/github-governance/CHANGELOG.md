# Changelog - @tupynambalucas-dev/mcp-github-governance

<!-- changelog-start -->

## [1.2.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-github-governance-v1.1.0...mcp-github-governance-v1.2.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **github-org:** implement declarative apps drift auditor and webhook reconciler ([#78](https://github.com/tupynambalucas-dev/agent-mesh/issues/78)) ([1f1f643](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f1f64368e7657670a474254bb7c711cd419429f))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))


### Refactoring & Internal Architecture

* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-github bumped to 1.2.0

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-github-governance-v1.0.0...mcp-github-governance-v1.1.0) (2026-11-28)


### Features & Capabilities

* **github-org:** implement declarative apps drift auditor and webhook reconciler ([#78](https://github.com/tupynambalucas-dev/agent-mesh/issues/78)) ([1f1f643](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f1f64368e7657670a474254bb7c711cd419429f))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-github bumped to 1.1.0

## [1.0.0] - 2026-11-23

### Features & Capabilities

- `mcp/servers/github-governance`
  - [#24](https://github.com/tupynambalucas-dev/agent-mesh/pull/24) feat(mcp): evolve server to Governance Plane with GitHub App auditing and token caching ([@tupynambalucas](https://github.com/tupynambalucas))

### Committers: 1

- Tupynambá Lucas V. R. ([@tupynambalucas](https://github.com/tupynambalucas))

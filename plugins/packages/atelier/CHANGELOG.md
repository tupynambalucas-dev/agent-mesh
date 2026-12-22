# Changelog

## [1.3.0] (2026-12-22)

### Features

* **plugins:** add vscode-workspace-architect skill and mercadopago plugin (@tupynambalucas) ([#123](https://github.com/tupynambalucas-dev/agent-mesh/pull/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **atelier:** add audit-agents.cjs and standardize agent-mesh routers (@tupynambalucas) ([#120](https://github.com/tupynambalucas-dev/agent-mesh/pull/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** migrate mcp-firecrawl to Firecrawl v2 API and modernize AGENTS.md and identity skills (@tupynambalucas) ([#117](https://github.com/tupynambalucas-dev/agent-mesh/pull/117)) ([2f6e7b7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2f6e7b78bd416e5388b2b1ae3320847c1010bc5c))
* **discord:** add community enable tool REST API fallback and plan-architect living sync (@tupynambalucas) ([#112](https://github.com/tupynambalucas-dev/agent-mesh/pull/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **identity:** consolidate multi-provider app creation skills (@tupynambalucas) ([#110](https://github.com/tupynambalucas-dev/agent-mesh/pull/110)) ([990d90c](https://github.com/tupynambalucas-dev/agent-mesh/commit/990d90c73b68654f13919b9ced3718377188c0bd))
* **plugins:** add cf token admin operator and plan decisions artifact (@tupynambalucas) ([#106](https://github.com/tupynambalucas-dev/agent-mesh/pull/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **atelier:** enforce lean pending-only manual-actions pruning (@tupynambalucas) ([#105](https://github.com/tupynambalucas-dev/agent-mesh/pull/105)) ([6bd560c](https://github.com/tupynambalucas-dev/agent-mesh/commit/6bd560ccd8ea40e3cc1cc815d6f454c51dd92d12))
* **atelier:** align skill, rule, hook, and plugin architects with token economy (@tupynambalucas) ([#93](https://github.com/tupynambalucas-dev/agent-mesh/pull/93)) ([a3c8f0a](https://github.com/tupynambalucas-dev/agent-mesh/commit/a3c8f0aa5113b7790913528dd1070fa3f3058365))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build (@tupynambalucas) ([#90](https://github.com/tupynambalucas-dev/agent-mesh/pull/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **atelier:** enforce 3-state plan lifecycle and pt-BR suite standard (@tupynambalucas) ([#80](https://github.com/tupynambalucas-dev/agent-mesh/pull/80)) ([d01c8cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/d01c8cba08f3f4bc28f3c8d35099b660fd2103c3))
* **release:** support guardian tier and docusaurus changelog format (@tupynambalucas) ([#75](https://github.com/tupynambalucas-dev/agent-mesh/pull/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **plugins:** make skills generic and hermetic per spec v1.0.0 (@tupynambalucas) ([#67](https://github.com/tupynambalucas-dev/agent-mesh/pull/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **atelier:** enforce target-repo .agents/plans artifact storage (@tupynambalucas) ([#63](https://github.com/tupynambalucas-dev/agent-mesh/pull/63)) ([1848855](https://github.com/tupynambalucas-dev/agent-mesh/commit/1848855ffe77d89402eb5caa58c300ff95f5c381))
* **skills:** add mani-operator and plan-architect domain skills (@tupynambalucas) ([#57](https://github.com/tupynambalucas-dev/agent-mesh/pull/57)) ([11f29c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/11f29c4f61ef8ed2c5fd5120efa95540fb65915d))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers (@tupynambalucas) ([#40](https://github.com/tupynambalucas-dev/agent-mesh/pull/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **runtime:** standardize env templates and add dynamic multi-mode playwright launcher (@tupynambalucas) ([#26](https://github.com/tupynambalucas-dev/agent-mesh/pull/26)) ([138b00d](https://github.com/tupynambalucas-dev/agent-mesh/commit/138b00da6ca942e0a70429037029899293f02b53))
* **release:** author v1.0.0 changelogs and update package manifest files (@tupynambalucas) ([#23](https://github.com/tupynambalucas-dev/agent-mesh/pull/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **plugins:** implement sovereign per-plugin launchers and retire root router (@tupynambalucas) ([#17](https://github.com/tupynambalucas-dev/agent-mesh/pull/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks (@tupynambalucas) ([#11](https://github.com/tupynambalucas-dev/agent-mesh/pull/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references (@tupynambalucas) ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))
* **atelier:** add workspace context detection and npm packaging standards to plugin-architect (@tupynambalucas) ([e7205e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/e7205e3b2d9712685495893dfb81c4c55325b8f7))


### Bug Fixes

* **atelier:** refine diataxis quadrant regex to allow root references readme (@tupynambalucas) ([#35](https://github.com/tupynambalucas-dev/agent-mesh/pull/35)) ([5af2296](https://github.com/tupynambalucas-dev/agent-mesh/commit/5af2296702915419b926ab658a5e66f6b0420091))


### Documentation

* **atelier:** formalize Layer-3 declarative SSOT catalog routers (@tupynambalucas) ([#119](https://github.com/tupynambalucas-dev/agent-mesh/pull/119)) ([225a92f](https://github.com/tupynambalucas-dev/agent-mesh/commit/225a92f833c1801403a8df21fc052be06ece8c30))
* **changelog:** standardize changelog author attribution and monorepo hierarchy (@tupynambalucas) ([#71](https://github.com/tupynambalucas-dev/agent-mesh/pull/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **atelier,repo:** codify artifact dual-storage and plan topologies (@tupynambalucas) ([#58](https://github.com/tupynambalucas-dev/agent-mesh/pull/58)) ([99d4547](https://github.com/tupynambalucas-dev/agent-mesh/commit/99d45475c038eb9cde298879b7b601f48e1d9304))
* **mesh:** align docs with umbrella package and sovereign launchers (@tupynambalucas) ([#55](https://github.com/tupynambalucas-dev/agent-mesh/pull/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **mesh:** restructure references into diataxis and enforce 3-layer ceiling (@tupynambalucas) ([#10](https://github.com/tupynambalucas-dev/agent-mesh/pull/10)) ([86b990f](https://github.com/tupynambalucas-dev/agent-mesh/commit/86b990faaaaefcc989eecb9d177e8613b928a4fe))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations (@tupynambalucas) ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))


### Code Refactoring

* **identity:** remove dormant token broker client and enforce guardian SoD (@tupynambalucas) ([#121](https://github.com/tupynambalucas-dev/agent-mesh/pull/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))
* **paths:** align references to org and ecosystem meta-repositories (@tupynambalucas) ([#76](https://github.com/tupynambalucas-dev/agent-mesh/pull/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** unify repo and github-repo into consolidated domain plugin (@tupynambalucas) ([#69](https://github.com/tupynambalucas-dev/agent-mesh/pull/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))
* **plugins:** enhance portability and generic execution across organizations (@tupynambalucas) ([#61](https://github.com/tupynambalucas-dev/agent-mesh/pull/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))
* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions (@tupynambalucas) ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))

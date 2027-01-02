# Changelog

## [1.5.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-gwork-v1.4.0...plugin-gwork-v1.5.0) (2027-01-02)


### Features

* **mcp:** Implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** Partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** Modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **personas:** Add personas plugin and upgrade manifests to Spec 1.1.0 ([#144](https://github.com/tupynambalucas-dev/agent-mesh/issues/144)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([3b1ea87](https://github.com/tupynambalucas-dev/agent-mesh/commit/3b1ea87a7831d6a897bf566e17a8b5463eccffc6))
* **plugins:** Add gcp and google-admin plugins and align identity/gwork to v2 ([#141](https://github.com/tupynambalucas-dev/agent-mesh/issues/141)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c999d33](https://github.com/tupynambalucas-dev/agent-mesh/commit/c999d33fcdf5d9225d87255305d76d5e4d0b4ad0))
* **plugins:** Add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **plugins:** Implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** Make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** Author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** Support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** Add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([@tupynambalucas](https://github.com/tupynambalucas)) ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Documentation

* **changelog:** Standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** Align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** Expand plugin readmes with comprehensive skills layouts and configurations ([@tupynambalucas](https://github.com/tupynambalucas)) ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **plugins:** Fix broken plugin rule links and document nested Mani sync ([#140](https://github.com/tupynambalucas-dev/agent-mesh/issues/140)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([26e3222](https://github.com/tupynambalucas-dev/agent-mesh/commit/26e3222360c18ca7b0a3e30fb4a7a891d008b0d7))
* **routers:** Align mcp routers, skills and readme references with enterprise naming ([@tupynambalucas](https://github.com/tupynambalucas)) ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Code Refactoring

* **naming:** Align monorepo, plugins, mcps, and skills with enterprise conventions ([@tupynambalucas](https://github.com/tupynambalucas)) ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** Align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))

## [1.4.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-gwork-v1.3.0...plugin-gwork-v1.4.0) (2027-01-01)


### Features

* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **personas:** add personas plugin and upgrade manifests to Spec 1.1.0 ([#144](https://github.com/tupynambalucas-dev/agent-mesh/issues/144)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([3b1ea87](https://github.com/tupynambalucas-dev/agent-mesh/commit/3b1ea87a7831d6a897bf566e17a8b5463eccffc6))
* **plugins:** add gcp and google-admin plugins and align identity/gwork to v2 ([#141](https://github.com/tupynambalucas-dev/agent-mesh/issues/141)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c999d33](https://github.com/tupynambalucas-dev/agent-mesh/commit/c999d33fcdf5d9225d87255305d76d5e4d0b4ad0))
* **plugins:** add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([@tupynambalucas](https://github.com/tupynambalucas)) ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Documentation

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([@tupynambalucas](https://github.com/tupynambalucas)) ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **plugins:** fix broken plugin rule links and document nested Mani sync ([#140](https://github.com/tupynambalucas-dev/agent-mesh/issues/140)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([26e3222](https://github.com/tupynambalucas-dev/agent-mesh/commit/26e3222360c18ca7b0a3e30fb4a7a891d008b0d7))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([@tupynambalucas](https://github.com/tupynambalucas)) ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Code Refactoring

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([@tupynambalucas](https://github.com/tupynambalucas)) ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))

## [1.3.0] (2026-12-22)

### Features

* **plugins:** add hostinger plugin and gwork dual-mode oauth (@tupynambalucas) ([#122](https://github.com/tupynambalucas-dev/agent-mesh/pull/122)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build (@tupynambalucas) ([#90](https://github.com/tupynambalucas-dev/agent-mesh/pull/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **release:** support guardian tier and docusaurus changelog format (@tupynambalucas) ([#75](https://github.com/tupynambalucas-dev/agent-mesh/pull/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **plugins:** make skills generic and hermetic per spec v1.0.0 (@tupynambalucas) ([#67](https://github.com/tupynambalucas-dev/agent-mesh/pull/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **mcp:** implement sovereign launchers and self-contained bundling (@tupynambalucas) ([#52](https://github.com/tupynambalucas-dev/agent-mesh/pull/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers (@tupynambalucas) ([#40](https://github.com/tupynambalucas-dev/agent-mesh/pull/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **release:** author v1.0.0 changelogs and update package manifest files (@tupynambalucas) ([#23](https://github.com/tupynambalucas-dev/agent-mesh/pull/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **plugins:** implement sovereign per-plugin launchers and retire root router (@tupynambalucas) ([#17](https://github.com/tupynambalucas-dev/agent-mesh/pull/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references (@tupynambalucas) ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Documentation

* **changelog:** standardize changelog author attribution and monorepo hierarchy (@tupynambalucas) ([#71](https://github.com/tupynambalucas-dev/agent-mesh/pull/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers (@tupynambalucas) ([#55](https://github.com/tupynambalucas-dev/agent-mesh/pull/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations (@tupynambalucas) ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **routers:** align mcp routers, skills and readme references with enterprise naming (@tupynambalucas) ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Code Refactoring

* **paths:** align references to org and ecosystem meta-repositories (@tupynambalucas) ([#76](https://github.com/tupynambalucas-dev/agent-mesh/pull/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions (@tupynambalucas) ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))

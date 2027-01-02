# Changelog

## [1.5.1](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-releases-v1.5.0...plugin-github-releases-v1.5.1) (2027-01-02)


### Bug Fixes

* **release:** Use default release-please title patterns and plugin config ([#159](https://github.com/tupynambalucas-dev/agent-mesh/issues/159)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([782e4c8](https://github.com/tupynambalucas-dev/agent-mesh/commit/782e4c8efd32aa6e706ed110b3bcc3148bba48bb))


### Documentation

* **github-releases:** Align default grouped release title example with upstream ([#161](https://github.com/tupynambalucas-dev/agent-mesh/issues/161)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c422d34](https://github.com/tupynambalucas-dev/agent-mesh/commit/c422d349731ba8ee72a4595d58f428d6a24e7336))

## [1.5.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-releases-v1.4.0...plugin-github-releases-v1.5.0) (2027-01-02)


### Features

* **github-releases:** Add distribution-release-operator skill and Archetype E README ([#148](https://github.com/tupynambalucas-dev/agent-mesh/issues/148)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([797b50b](https://github.com/tupynambalucas-dev/agent-mesh/commit/797b50b1fb387081408f5ceae0594e80f1a365d3))
* **github-releases:** Remove changesets and standardize release skills ([#127](https://github.com/tupynambalucas-dev/agent-mesh/issues/127)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([4948e8f](https://github.com/tupynambalucas-dev/agent-mesh/commit/4948e8f3a1701ce20b37f8070aecc518e8864a86))
* **mcp:** Evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** Modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **personas:** Add personas plugin and upgrade manifests to Spec 1.1.0 ([#144](https://github.com/tupynambalucas-dev/agent-mesh/issues/144)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([3b1ea87](https://github.com/tupynambalucas-dev/agent-mesh/commit/3b1ea87a7831d6a897bf566e17a8b5463eccffc6))
* **plugins:** Add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** Decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **release:** Support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes

* **changelog:** Align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))
* **ci:** Strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))


### Documentation

* **changelog:** Standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **github-releases:** Add official SemVer 2.0.0 specification reference ([#150](https://github.com/tupynambalucas-dev/agent-mesh/issues/150)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([59374e8](https://github.com/tupynambalucas-dev/agent-mesh/commit/59374e898bcbae8d2bd426f3324e938f71523498))
* **github-releases:** Document client-id input and skip-github-release pending cleanup ([#154](https://github.com/tupynambalucas-dev/agent-mesh/issues/154)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([9b3e566](https://github.com/tupynambalucas-dev/agent-mesh/commit/9b3e56616b51eaa3f288519d36cd0a2f4280c372))


### Code Refactoring

* **paths:** Align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** Unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))

## [1.4.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-releases-v1.3.0...plugin-github-releases-v1.4.0) (2027-01-01)


### Features

* **github-releases:** add distribution-release-operator skill and Archetype E README ([#148](https://github.com/tupynambalucas-dev/agent-mesh/issues/148)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([797b50b](https://github.com/tupynambalucas-dev/agent-mesh/commit/797b50b1fb387081408f5ceae0594e80f1a365d3))
* **github-releases:** remove changesets and standardize release skills ([#127](https://github.com/tupynambalucas-dev/agent-mesh/issues/127)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([4948e8f](https://github.com/tupynambalucas-dev/agent-mesh/commit/4948e8f3a1701ce20b37f8070aecc518e8864a86))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **personas:** add personas plugin and upgrade manifests to Spec 1.1.0 ([#144](https://github.com/tupynambalucas-dev/agent-mesh/issues/144)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([3b1ea87](https://github.com/tupynambalucas-dev/agent-mesh/commit/3b1ea87a7831d6a897bf566e17a8b5463eccffc6))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes

* **changelog:** align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))
* **ci:** strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))


### Documentation

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))


### Code Refactoring

* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([@tupynambalucas](https://github.com/tupynambalucas)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))

## [1.3.0] (2026-12-22)

### Features

* **github-releases:** remove changesets and standardize release skills (@tupynambalucas) ([#127](https://github.com/tupynambalucas-dev/agent-mesh/pull/127)) ([4948e8f](https://github.com/tupynambalucas-dev/agent-mesh/commit/4948e8f3a1701ce20b37f8070aecc518e8864a86))
* **plugins:** add cf token admin operator and plan decisions artifact (@tupynambalucas) ([#106](https://github.com/tupynambalucas-dev/agent-mesh/pull/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build (@tupynambalucas) ([#90](https://github.com/tupynambalucas-dev/agent-mesh/pull/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **mcp:** evolve github servers to governance and delivery planes (@tupynambalucas) ([#77](https://github.com/tupynambalucas-dev/agent-mesh/pull/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **release:** support guardian tier and docusaurus changelog format (@tupynambalucas) ([#75](https://github.com/tupynambalucas-dev/agent-mesh/pull/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **plugins:** decouple 5 modular github plugins and configure release please (@tupynambalucas) ([#68](https://github.com/tupynambalucas-dev/agent-mesh/pull/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))


### Bug Fixes

* **changelog:** align release engineering standard and plugin validation with docusaurus format (@tupynambalucas) ([#74](https://github.com/tupynambalucas-dev/agent-mesh/pull/74)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))
* **ci:** strip utf-8 bom and configure ci-bot app token for release-please (@tupynambalucas) ([#72](https://github.com/tupynambalucas-dev/agent-mesh/pull/72)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))


### Documentation

* **changelog:** standardize changelog author attribution and monorepo hierarchy (@tupynambalucas) ([#71](https://github.com/tupynambalucas-dev/agent-mesh/pull/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))


### Code Refactoring

* **paths:** align references to org and ecosystem meta-repositories (@tupynambalucas) ([#76](https://github.com/tupynambalucas-dev/agent-mesh/pull/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** unify repo and github-repo into consolidated domain plugin (@tupynambalucas) ([#69](https://github.com/tupynambalucas-dev/agent-mesh/pull/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))

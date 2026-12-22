:robot: I have created a release *beep* *boop*
---


<details><summary>agent-mesh: 1.5.0</summary>

## [1.5.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/agent-mesh-v1.4.0...agent-mesh-v1.5.0) (2026-12-22)


### Features & Capabilities

* **agent-mesh:** introduce docusaurus and meta plugins with smart mcp router ([5e27e8e](https://github.com/tupynambalucas-dev/agent-mesh/commit/5e27e8e4f46fd6edf499cddd4c7c4170d8530953))
* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **atelier:** add workspace context detection and npm packaging standards to plugin-architect ([e7205e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/e7205e3b2d9712685495893dfb81c4c55325b8f7))
* **atelier:** align skill, rule, hook, and plugin architects with token economy ([#93](https://github.com/tupynambalucas-dev/agent-mesh/issues/93)) ([a3c8f0a](https://github.com/tupynambalucas-dev/agent-mesh/commit/a3c8f0aa5113b7790913528dd1070fa3f3058365))
* **atelier:** enforce 3-state plan lifecycle and pt-BR suite standard ([#80](https://github.com/tupynambalucas-dev/agent-mesh/issues/80)) ([d01c8cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/d01c8cba08f3f4bc28f3c8d35099b660fd2103c3))
* **atelier:** enforce lean pending-only manual-actions pruning ([#105](https://github.com/tupynambalucas-dev/agent-mesh/issues/105)) ([6bd560c](https://github.com/tupynambalucas-dev/agent-mesh/commit/6bd560ccd8ea40e3cc1cc815d6f454c51dd92d12))
* **atelier:** enforce target-repo .agents/plans artifact storage ([#63](https://github.com/tupynambalucas-dev/agent-mesh/issues/63)) ([1848855](https://github.com/tupynambalucas-dev/agent-mesh/commit/1848855ffe77d89402eb5caa58c300ff95f5c381))
* **ci:** discover historical packages dynamically via git history ([#43](https://github.com/tupynambalucas-dev/agent-mesh/issues/43)) ([e568eba](https://github.com/tupynambalucas-dev/agent-mesh/commit/e568ebaebad16646db9aa893a02854b24cf417e0))
* **ci:** modularize workflow composite actions and enhance repo standards ([#22](https://github.com/tupynambalucas-dev/agent-mesh/issues/22)) ([a2858ac](https://github.com/tupynambalucas-dev/agent-mesh/commit/a2858acd7fa3c51da4819754680f034d2e8da734))
* **cloudflare:** add Cloudflare plugin and Antigravity model docs ([#79](https://github.com/tupynambalucas-dev/agent-mesh/issues/79)) ([a233fa5](https://github.com/tupynambalucas-dev/agent-mesh/commit/a233fa51f240d2b90d1049da88e106593df92617))
* **cloudflare:** add cloudflare-api-token-architect skill and atomic token naming rule ([#102](https://github.com/tupynambalucas-dev/agent-mesh/issues/102)) ([d94a3ba](https://github.com/tupynambalucas-dev/agent-mesh/commit/d94a3ba9f64472b8793115e6202414f8a56fb16c))
* **cloudflare:** add cloudflare-mcp-operator skill for Code Mode and Email Routing ([#92](https://github.com/tupynambalucas-dev/agent-mesh/issues/92)) ([63e5e9e](https://github.com/tupynambalucas-dev/agent-mesh/commit/63e5e9e2f9b6f3436bbb22bfdb22ce7af5dd666e))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **communications:** support releases and changelogs channels and 9-category Discord skill ([#114](https://github.com/tupynambalucas-dev/agent-mesh/issues/114)) ([594fe67](https://github.com/tupynambalucas-dev/agent-mesh/commit/594fe6750340ba3ecf3d4c9cc6101d3ec4cf906f))
* **discord:** add community enable tool REST API fallback and plan-architect living sync ([#112](https://github.com/tupynambalucas-dev/agent-mesh/issues/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **discord:** enable Discord UI emojis by default and add visual formatting playbook ([#113](https://github.com/tupynambalucas-dev/agent-mesh/issues/113)) ([39b9525](https://github.com/tupynambalucas-dev/agent-mesh/commit/39b95256170c2efc9596ff8fb9ddf796970a54d8))
* **discord:** expand mcp-discord to 43 full-control tools and UI icon opt-in ([#111](https://github.com/tupynambalucas-dev/agent-mesh/issues/111)) ([d5b871a](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5b871aa0a07a4c32f993d4befc147e7b75d1294))
* **distribution:** implement hybrid umbrella package and presets ([#49](https://github.com/tupynambalucas-dev/agent-mesh/issues/49)) ([4932bea](https://github.com/tupynambalucas-dev/agent-mesh/commit/4932bea2314a7d6e7295f0feb4c8c3cac42b5980))
* **github-org-manager:** add dynamic caller role resolution and document infisical vs env ([5bfc461](https://github.com/tupynambalucas-dev/agent-mesh/commit/5bfc461d20c94dc703b329062e926ecf1ad2b5b2))
* **github-org-manager:** add security-managers team to rbac matrix and automation runbooks ([fd1b3df](https://github.com/tupynambalucas-dev/agent-mesh/commit/fd1b3df4f8dbfb7b3b54db56787c4ec17d1e4b35))
* **github-org-manager:** expand team topology and repository rbac matrix ([353dfc4](https://github.com/tupynambalucas-dev/agent-mesh/commit/353dfc4f9d06cbbd3c8616a0482c8fe94631ad59))
* **github-org:** implement declarative apps drift auditor and webhook reconciler ([#78](https://github.com/tupynambalucas-dev/agent-mesh/issues/78)) ([1f1f643](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f1f64368e7657670a474254bb7c711cd419429f))
* **github-releases:** remove changesets and standardize release skills ([#127](https://github.com/tupynambalucas-dev/agent-mesh/issues/127)) ([4948e8f](https://github.com/tupynambalucas-dev/agent-mesh/commit/4948e8f3a1701ce20b37f8070aecc518e8864a86))
* **identity:** consolidate multi-provider app creation skills ([#110](https://github.com/tupynambalucas-dev/agent-mesh/issues/110)) ([990d90c](https://github.com/tupynambalucas-dev/agent-mesh/commit/990d90c73b68654f13919b9ced3718377188c0bd))
* **identity:** integrate github app token generation and package governance ([#24](https://github.com/tupynambalucas-dev/agent-mesh/issues/24)) ([fbe6f2e](https://github.com/tupynambalucas-dev/agent-mesh/commit/fbe6f2e9f94685e9ea274bf6cfe381773935261a))
* **identity:** standardize 3-file app anatomy, Zod SSOT, SSG portal, and dynamic audit-apps ([#86](https://github.com/tupynambalucas-dev/agent-mesh/issues/86)) ([1f3654b](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f3654b12e84d87998e832873a680ace5c156302))
* **infisical:** add infisical_list_projects tool and update vault manager docs ([07c02ef](https://github.com/tupynambalucas-dev/agent-mesh/commit/07c02efa7efb275a33cae9ecb9616a4cd3126de8))
* **infisical:** add project provisioning tools (create, get, delete) ([6b82b90](https://github.com/tupynambalucas-dev/agent-mesh/commit/6b82b90ebf2d198762f37380085d0a96fcf1e812))
* initial commit for universal agent-toolkit ([69f408a](https://github.com/tupynambalucas-dev/agent-mesh/commit/69f408affe27c675ada7160880eff09b007ee2f4))
* **mcp-core-github:** enforce tier isolation and ci-bot client resolution ([#46](https://github.com/tupynambalucas-dev/agent-mesh/issues/46)) ([4ff7485](https://github.com/tupynambalucas-dev/agent-mesh/commit/4ff7485fb503049f0bf9fd310de7567fe340c55a))
* **mcp-github:** add base64 and filesystem path private key resolution ([#34](https://github.com/tupynambalucas-dev/agent-mesh/issues/34)) ([0a4cd26](https://github.com/tupynambalucas-dev/agent-mesh/commit/0a4cd265341b017b7c2cda86d2e7d4ceb567f4c7))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp-infisical:** add multi-project guard, folder tools, and value masking ([#88](https://github.com/tupynambalucas-dev/agent-mesh/issues/88)) ([d5fd049](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5fd049d46e3d213c9f90f44603595e288995d67))
* **mcp-playwright:** implement sovereign in-house mcp playwright package and web plugin skills ([8b8b62e](https://github.com/tupynambalucas-dev/agent-mesh/commit/8b8b62e4edcb5353550585ea6b27aaf7f3373e7d))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** implement universal layered mcp runner to enable seamless local execution without blocking setup prompt ([37c1ecc](https://github.com/tupynambalucas-dev/agent-mesh/commit/37c1eccf42ccfde26b8a4954e70bdae21a4f585f))
* **mcp:** migrate mcp-firecrawl to Firecrawl v2 API and modernize AGENTS.md and identity skills ([#117](https://github.com/tupynambalucas-dev/agent-mesh/issues/117)) ([2f6e7b7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2f6e7b78bd416e5388b2b1ae3320847c1010bc5c))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mcp:** relocate in-house mcp servers and scaffold domain plugins with zero-dockerfile standard ([e89d2e4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e89d2e452162e1b17ecb69975d924578ec83df5f))
* **mcp:** support dual-mode execution and document cluster playwright ([#15](https://github.com/tupynambalucas-dev/agent-mesh/issues/15)) ([981ddfd](https://github.com/tupynambalucas-dev/agent-mesh/commit/981ddfd214ef47de7b16c366933c8ee646cdfcab))
* **mcp:** support universal auth in infisical-mcp and add comprehensive fine-grained env documentation ([019bff8](https://github.com/tupynambalucas-dev/agent-mesh/commit/019bff8393f41da49f1a9d05ead87519357ab93b))
* **mesh:** align package identities, multi-package publish workflow, and mesh nomenclature ([a4a7f36](https://github.com/tupynambalucas-dev/agent-mesh/commit/a4a7f36535ff5e81a4a32ab668205ee0c39ba16b))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **mesh:** purge root plugin artifacts, add cortex-mcp-infisical, and convert to marketplace structure ([b80e97e](https://github.com/tupynambalucas-dev/agent-mesh/commit/b80e97e83e83b0e47060cab56579fec612bd780f))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **notifications:** add private RBAC overwrites and prs channel support ([#98](https://github.com/tupynambalucas-dev/agent-mesh/issues/98)) ([131e540](https://github.com/tupynambalucas-dev/agent-mesh/commit/131e54036364a34ce5ead148442502abf51cbfbb))
* **notifications:** add stateless discord mcp server and notifications plugin ([#94](https://github.com/tupynambalucas-dev/agent-mesh/issues/94)) ([5d1b90e](https://github.com/tupynambalucas-dev/agent-mesh/commit/5d1b90ef77947caa77e368385c59b993f0f9e9fd))
* **playwright:** add official mcp references and automated extension token bypass ([36d9554](https://github.com/tupynambalucas-dev/agent-mesh/commit/36d95541f9c874a6f9b92d9520d4b9614efabff7))
* **playwright:** adopt universal zero-path extension bridge and channel architecture ([8e3d84f](https://github.com/tupynambalucas-dev/agent-mesh/commit/8e3d84f841ee0d96fcec9f386641384ec54b14fc))
* **plugin-secrets:** add env-template-architect skill and zero-.env-commit rules ([#89](https://github.com/tupynambalucas-dev/agent-mesh/issues/89)) ([fa72a9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/fa72a9afff78b0f1b8f45aef7c2f3d7594e5e4b9))
* **plugins:** add @tupynambalucas-dev/plugin-identity for apps, portal, and broker governance ([#83](https://github.com/tupynambalucas-dev/agent-mesh/issues/83)) ([d685f39](https://github.com/tupynambalucas-dev/agent-mesh/commit/d685f39b88c69cfda509c077aaa1304042808b54))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **plugins:** align DDD naming rules and identity-portal domain ([#97](https://github.com/tupynambalucas-dev/agent-mesh/issues/97)) ([87d584b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87d584b9ae0a702268f43329413ff9ac11ed2695))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **plugins:** decouple ai meta engineering and introduce repo-manager plugin ([05ea9e9](https://github.com/tupynambalucas-dev/agent-mesh/commit/05ea9e99e9ef59d104fbbf2f46d027b55e356e74))
* **plugins:** enable total autonomy with appsheet playwright and web plugin ([bc35e47](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc35e474f68a371314cb251746c269f670a1a0a6))
* **plugins:** fortify all domain plugins with dedicated rules, references, and enhanced skills ([7f58296](https://github.com/tupynambalucas-dev/agent-mesh/commit/7f58296dadddd83452fb761bea1a3a78cc26dded))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** introduce research plugin with firecrawl and context7 ([1c2df5a](https://github.com/tupynambalucas-dev/agent-mesh/commit/1c2df5a61b297914e385783736f457578721db64))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **plugins:** split github into github-manager and github-assistant plugins ([5405c79](https://github.com/tupynambalucas-dev/agent-mesh/commit/5405c7976362055e9ed322aa95ee700eefa61cd6))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **profile:** migrate LinkedIn HTTP/Voyager MCP and modularize plugin skills ([#125](https://github.com/tupynambalucas-dev/agent-mesh/issues/125)) ([101d6c1](https://github.com/tupynambalucas-dev/agent-mesh/commit/101d6c16a7a863ae738dcb143e8e597f5025dc88))
* **references:** establish centralized github operator architecture for multi-team governance ([efff3cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/efff3cba37172b3f1409f0f8b69a40db8285b23e))
* **release:** adopt zero-script pnpm publishing and add github standards skill ([#20](https://github.com/tupynambalucas-dev/agent-mesh/issues/20)) ([d1d7ed7](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1d7ed73816fcee05a9dd9cf27ed5c7be0866538))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add enterprise package scoping and naming taxonomy to monorepo-architect ([af2bd4f](https://github.com/tupynambalucas-dev/agent-mesh/commit/af2bd4fe32dc3e4a85b6392285f03d02bc983183))
* **repo:** add enterprise readme standard and readme-auditor skill ([#62](https://github.com/tupynambalucas-dev/agent-mesh/issues/62)) ([63bdac9](https://github.com/tupynambalucas-dev/agent-mesh/commit/63bdac9b93cbd894d4a9404aacb85ba076b8d42d))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))
* **runtime:** standardize env templates and add dynamic multi-mode playwright launcher ([#26](https://github.com/tupynambalucas-dev/agent-mesh/issues/26)) ([138b00d](https://github.com/tupynambalucas-dev/agent-mesh/commit/138b00da6ca942e0a70429037029899293f02b53))
* **scripts:** add automated GitHub App manifest provisioning helper ([004d71d](https://github.com/tupynambalucas-dev/agent-mesh/commit/004d71dc43364f6777cc15f5f161dee2f1b23e54))
* **scripts:** add automated workstation bootstrapper and 7-gate pre-flight readiness verifier ([93110e5](https://github.com/tupynambalucas-dev/agent-mesh/commit/93110e54f78fc9260f9e20e34224ea131e8f036f))
* **secrets:** add infisical-cli-operator skill and 4-operator governance rules ([#87](https://github.com/tupynambalucas-dev/agent-mesh/issues/87)) ([b5f303c](https://github.com/tupynambalucas-dev/agent-mesh/commit/b5f303c67a872af2d949987efbfa614a6fa8d8f5))
* **skills:** add mani-operator and plan-architect domain skills ([#57](https://github.com/tupynambalucas-dev/agent-mesh/issues/57)) ([11f29c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/11f29c4f61ef8ed2c5fd5120efa95540fb65915d))
* **vscode,mcp:** add vscode workspace settings and fallback mcp definitions ([3da43d1](https://github.com/tupynambalucas-dev/agent-mesh/commit/3da43d1b1783e9ef5baa6eb90fe250b93a9d1aaf))


### Bug Fixes & Corrections

* **agent-mesh:** position node shebang at start of router script ([#7](https://github.com/tupynambalucas-dev/agent-mesh/issues/7)) ([88bf1ab](https://github.com/tupynambalucas-dev/agent-mesh/commit/88bf1ab85af1a926f1650c5fb8b27f4851ca4a77))
* **atelier:** refine diataxis quadrant regex to allow root references readme ([#35](https://github.com/tupynambalucas-dev/agent-mesh/issues/35)) ([5af2296](https://github.com/tupynambalucas-dev/agent-mesh/commit/5af2296702915419b926ab658a5e66f6b0420091))
* **changelog:** align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))
* **ci:** add ^build dependency to turbo typecheck and use GITHUB_TOKEN for npm registry publish ([#41](https://github.com/tupynambalucas-dev/agent-mesh/issues/41)) ([f7a57c3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f7a57c337a335d2965c71cfd31fd1870489efe47))
* **ci:** fix release-please action repository name to googleapis ([#70](https://github.com/tupynambalucas-dev/agent-mesh/issues/70)) ([a5bc930](https://github.com/tupynambalucas-dev/agent-mesh/commit/a5bc9303d7516a241994e1e28fa005add2e59f93))
* **ci:** map secrets to env context before conditional evaluation in publish and admin workflows ([#28](https://github.com/tupynambalucas-dev/agent-mesh/issues/28)) ([fd8c4f2](https://github.com/tupynambalucas-dev/agent-mesh/commit/fd8c4f26ba8302f7465812dd1aa541d4a8581433))
* **ci:** reconcile package registry and purge obsolete packages ([#42](https://github.com/tupynambalucas-dev/agent-mesh/issues/42)) ([92ffafc](https://github.com/tupynambalucas-dev/agent-mesh/commit/92ffafc6973e8804ddc1264346348338f4e1647b))
* **ci:** remove glob comment delimiter in manage-packages.js ([#44](https://github.com/tupynambalucas-dev/agent-mesh/issues/44)) ([c60c0a3](https://github.com/tupynambalucas-dev/agent-mesh/commit/c60c0a3a13f89c58e71f85a62f53cedfb3919e9b))
* **ci:** strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))
* **ci:** synchronize pnpm lockfile, fix playwright config zod transform, and constrain dependabot majors ([#18](https://github.com/tupynambalucas-dev/agent-mesh/issues/18)) ([2974aa7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2974aa769c90426f451dbcd87556dc1260849a8a))
* **hooks:** add word boundary to git push branch protection regex ([#33](https://github.com/tupynambalucas-dev/agent-mesh/issues/33)) ([aab25c6](https://github.com/tupynambalucas-dev/agent-mesh/commit/aab25c6febf380bb21a22809137f32e7af48e9f2))
* **hooks:** replace prepare with hooks:install to avoid pnpm git-dep error ([#96](https://github.com/tupynambalucas-dev/agent-mesh/issues/96)) ([4207cf1](https://github.com/tupynambalucas-dev/agent-mesh/commit/4207cf16c395fcbcc2f320b7b290b66e5c3efdc1))
* **mcp-playwright:** ensure resilient fallback to @playwright/mcp when unbundled ([#54](https://github.com/tupynambalucas-dev/agent-mesh/issues/54)) ([9a97d53](https://github.com/tupynambalucas-dev/agent-mesh/commit/9a97d5348b64cda1b753a3523e867034b59b8085))
* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))
* **provisioner:** add required hook_attributes url and safe json textarea serialization ([cd5f29d](https://github.com/tupynambalucas-dev/agent-mesh/commit/cd5f29d48c69fc8c6fc0bda8bae7ab654c8c360e))
* **provisioner:** clean manifest permissions to valid GitHub App scopes ([db0f841](https://github.com/tupynambalucas-dev/agent-mesh/commit/db0f841f0eda195f6fbc423485ab930ee6a259cb))
* **provisioner:** improve browser launch and auto open installation page ([83b93e7](https://github.com/tupynambalucas-dev/agent-mesh/commit/83b93e729eebfbe748ba0ea3af7b29337f600590))
* **publish:** bump agent-mesh to 1.0.1 and add publish-root script ([#50](https://github.com/tupynambalucas-dev/agent-mesh/issues/50)) ([a5d4c54](https://github.com/tupynambalucas-dev/agent-mesh/commit/a5d4c5430221a801d1eb9e1d9c146e5ccb775357))
* **publish:** bump agent-mesh to 1.1.0 and capture publish output ([#51](https://github.com/tupynambalucas-dev/agent-mesh/issues/51)) ([99005f2](https://github.com/tupynambalucas-dev/agent-mesh/commit/99005f2dd2f8aa515dd24831a0ea226465fa7039))
* **router:** enforce repository sovereignty and relative depth bounds in AGENTS.md ([25bae9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/25bae9a55fd3bbf3c359c3f26b111f59cb13b8dc))
* **vscode:** enable deep workspace search indexing without ignore file restrictions ([#8](https://github.com/tupynambalucas-dev/agent-mesh/issues/8)) ([c939d67](https://github.com/tupynambalucas-dev/agent-mesh/commit/c939d6784f8fe68944398889273a5ebf94b2deea))


### Refactoring & Internal Architecture

* **cloudflare:** standardize worker and atomic token naming conventions ([#103](https://github.com/tupynambalucas-dev/agent-mesh/issues/103)) ([61f0d6d](https://github.com/tupynambalucas-dev/agent-mesh/commit/61f0d6d6c031d08d9698da7df787317e66bbd99f))
* **communications:** rename notifications plugin and mcp to communications ([#99](https://github.com/tupynambalucas-dev/agent-mesh/issues/99)) ([7833f33](https://github.com/tupynambalucas-dev/agent-mesh/commit/7833f3305f2c6f916dec8365b0564ceef923914e))
* **discord:** align bot name and slug to tupynambalucas-org-comms ([#109](https://github.com/tupynambalucas-dev/agent-mesh/issues/109)) ([38d5114](https://github.com/tupynambalucas-dev/agent-mesh/commit/38d5114bb76401e8867603ae0486f06b098a2e0e))
* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))
* **mcp-github:** standardize app env vars and workflow secrets without github prefix ([#36](https://github.com/tupynambalucas-dev/agent-mesh/issues/36)) ([d83877a](https://github.com/tupynambalucas-dev/agent-mesh/commit/d83877af3710b269e76cf6d14df464060253b9b6))
* **mcp:** align package names with agent-mcp prefix ([f976a0d](https://github.com/tupynambalucas-dev/agent-mesh/commit/f976a0d28871b2cd517e11be9c4dc82717bd3278))
* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))
* **scripts:** relocate workstation scripts to governance repository ([#9](https://github.com/tupynambalucas-dev/agent-mesh/issues/9)) ([1c32cb7](https://github.com/tupynambalucas-dev/agent-mesh/commit/1c32cb727e630cced5e879134e9f4eab7b77abf8))


### Documentation & Specifications

* **agents:** document plan dual-storage and register plugins ([#60](https://github.com/tupynambalucas-dev/agent-mesh/issues/60)) ([aeea9cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/aeea9cba119f293df2adad85c4ad0dade3b1e83e))
* **analyses:** add recursive AGENTS.md and README.md governance matrix ([#39](https://github.com/tupynambalucas-dev/agent-mesh/issues/39)) ([b2ceab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/b2ceab4107ed527448b0a1b001df94933f1fe57d))
* **analyses:** author comparative analysis on monolithic vs scoped mcp servers for github apps ([#37](https://github.com/tupynambalucas-dev/agent-mesh/issues/37)) ([1a1a825](https://github.com/tupynambalucas-dev/agent-mesh/commit/1a1a82597da41533eab8ecb79d5dfb330dd306a9))
* **analyses:** document env hygiene and router deprecation roadmap ([#16](https://github.com/tupynambalucas-dev/agent-mesh/issues/16)) ([44200f0](https://github.com/tupynambalucas-dev/agent-mesh/commit/44200f0e1b583eb19c47a87999c51e7c695a0b4d))
* **analyses:** document playwright isolation and lifecycle hooks architecture ([#14](https://github.com/tupynambalucas-dev/agent-mesh/issues/14)) ([dc097ac](https://github.com/tupynambalucas-dev/agent-mesh/commit/dc097acbc4823dddb6f82ee495a3f0ee97c14820))
* **analyses:** incorporate bounded context monorepo directory taxonomy into mcp architecture record ([#38](https://github.com/tupynambalucas-dev/agent-mesh/issues/38)) ([efcda74](https://github.com/tupynambalucas-dev/agent-mesh/commit/efcda740fdef9cf9c86699a4d584b2e9ca86cc7b))
* **architecture:** adopt agent-mesh naming and agent-plugin prefix with pnpm dlx ([248875e](https://github.com/tupynambalucas-dev/agent-mesh/commit/248875e2d803691e37c1dcb1b7640b131bda257c))
* **architecture:** consolidate cortex mcp ssot and plugin package distribution ([84df288](https://github.com/tupynambalucas-dev/agent-mesh/commit/84df28862d16dd00fdc5d888a2019a2b194c4513))
* **architecture:** define cortex gateway fallback and self-contained agent mesh ([1c73fe5](https://github.com/tupynambalucas-dev/agent-mesh/commit/1c73fe53565d97f343df6a54a23c42cca05e3171))
* **architecture:** document marketplace layout and granular consumption patterns ([1147f87](https://github.com/tupynambalucas-dev/agent-mesh/commit/1147f874705e298137c975f50e0866226fa016dd))
* **architecture:** refine cortex mcp services and dual-target pattern ([9b7108d](https://github.com/tupynambalucas-dev/agent-mesh/commit/9b7108de972245b9fe72b572586cd71a072eecba))
* **architecture:** specify agent monorepo structure and github app integration ([dbc50ed](https://github.com/tupynambalucas-dev/agent-mesh/commit/dbc50ed2654225393765f8b7e1f1c917852f8cef))
* **architecture:** specify zero-dockerfile and agent-mesh servers layout ([c293893](https://github.com/tupynambalucas-dev/agent-mesh/commit/c29389383c6d9418c05c70bc3f04f6c5c557eed0))
* **atelier,repo:** codify artifact dual-storage and plan topologies ([#58](https://github.com/tupynambalucas-dev/agent-mesh/issues/58)) ([99d4547](https://github.com/tupynambalucas-dev/agent-mesh/commit/99d45475c038eb9cde298879b7b601f48e1d9304))
* **atelier:** formalize Layer-3 declarative SSOT catalog routers ([#119](https://github.com/tupynambalucas-dev/agent-mesh/issues/119)) ([225a92f](https://github.com/tupynambalucas-dev/agent-mesh/commit/225a92f833c1801403a8df21fc052be06ece8c30))
* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **cloudflare:** add prerequisites and step-by-step setup guide to README ([#107](https://github.com/tupynambalucas-dev/agent-mesh/issues/107)) ([6e49e72](https://github.com/tupynambalucas-dev/agent-mesh/commit/6e49e7240c8d7df39bb48a3f415925c8a6182ea6))
* **cloudflare:** document workflows coverage in individual workers editor ([#104](https://github.com/tupynambalucas-dev/agent-mesh/issues/104)) ([24bcb13](https://github.com/tupynambalucas-dev/agent-mesh/commit/24bcb13821f7978838ae02f5cdf871352e166384))
* **discord:** document ops setup, bitfield 805325968, and MCP segregation ([#108](https://github.com/tupynambalucas-dev/agent-mesh/issues/108)) ([cbc4416](https://github.com/tupynambalucas-dev/agent-mesh/commit/cbc4416be3846d8625a9264c89e00a1ec9873425))
* **env:** add github app machine identity variables to template ([#25](https://github.com/tupynambalucas-dev/agent-mesh/issues/25)) ([94fc0ca](https://github.com/tupynambalucas-dev/agent-mesh/commit/94fc0cab38450fef6fdd902eaaf69108d9fa36f2))
* **env:** reorganize env templates partitioned by domain plugin ([#56](https://github.com/tupynambalucas-dev/agent-mesh/issues/56)) ([3fd4543](https://github.com/tupynambalucas-dev/agent-mesh/commit/3fd4543dff3fd7de1df2c00c278b14e285ea3fc7))
* **github-org-manager:** add developer onboarding and gh cli runbook ([7d2cf0a](https://github.com/tupynambalucas-dev/agent-mesh/commit/7d2cf0ab9ac37041bb8fab3998434e42d9709673))
* **governance:** update org-core references to mani workspace orchestration ([#6](https://github.com/tupynambalucas-dev/agent-mesh/issues/6)) ([4705907](https://github.com/tupynambalucas-dev/agent-mesh/commit/4705907fc41c3b9f0667e32e5684d580d05a457e))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **mesh:** restructure references into diataxis and enforce 3-layer ceiling ([#10](https://github.com/tupynambalucas-dev/agent-mesh/issues/10)) ([86b990f](https://github.com/tupynambalucas-dev/agent-mesh/commit/86b990faaaaefcc989eecb9d177e8613b928a4fe))
* **plans:** add agent plugins distribution presets and external consumption architecture ([#47](https://github.com/tupynambalucas-dev/agent-mesh/issues/47)) ([187865e](https://github.com/tupynambalucas-dev/agent-mesh/commit/187865ea8cdcdabe6ff4e6d3525be752ecab77ca))
* **plans:** add github packages visibility and dynamic lifecycle specification ([#45](https://github.com/tupynambalucas-dev/agent-mesh/issues/45)) ([df47398](https://github.com/tupynambalucas-dev/agent-mesh/commit/df473982ae490c21ae127d730cb9f38100b9bc6b))
* **playwright:** add vivaldi cdp integration and browser ecosystem evaluation ([61749bc](https://github.com/tupynambalucas-dev/agent-mesh/commit/61749bca52d8e4bf815cfba463911b7d99b7fb52))
* **playwright:** document chromium security mandate for remote debugging flag ([87dd85b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87dd85b33f6d336fc5ff83ab902ef95991273faa))
* **playwright:** update context routers and documentation for dynamic multi-mode execution and reference lifecycle ([#27](https://github.com/tupynambalucas-dev/agent-mesh/issues/27)) ([914b9a9](https://github.com/tupynambalucas-dev/agent-mesh/commit/914b9a9bd085329eb7d02bf8f47fbe88469e3679))
* **plugins:** enforce safe mani sync and zero-residual branch hygiene ([#124](https://github.com/tupynambalucas-dev/agent-mesh/issues/124)) ([84df8e5](https://github.com/tupynambalucas-dev/agent-mesh/commit/84df8e5ace71b40a5f93e71ff2ea1a580bdf6264))
* **plugins:** expand hybrid umbrella specification and cross-repo mcp execution ([#48](https://github.com/tupynambalucas-dev/agent-mesh/issues/48)) ([9341c51](https://github.com/tupynambalucas-dev/agent-mesh/commit/9341c51ceb84375ec1aa784ac3d9909d36684602))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **rbac:** add core-maintainers team to GitHub RBAC matrix and Discord ops skill ([#115](https://github.com/tupynambalucas-dev/agent-mesh/issues/115)) ([c98a63c](https://github.com/tupynambalucas-dev/agent-mesh/commit/c98a63ca92838a23bc7573dbedce3ab93789157a))
* **readme:** detail secret governance and multi-context execution modes ([2a52180](https://github.com/tupynambalucas-dev/agent-mesh/commit/2a521809ac03a874d63d994c26f0e7c687ee0d5f))
* **readme:** remove changesets remnants from root and plugins README ([#128](https://github.com/tupynambalucas-dev/agent-mesh/issues/128)) ([f35b125](https://github.com/tupynambalucas-dev/agent-mesh/commit/f35b1251dd4723a607dacd147921ad9b70b211e0))
* **references:** add Antigravity token economy and context hygiene playbook ([#82](https://github.com/tupynambalucas-dev/agent-mesh/issues/82)) ([3ecbee2](https://github.com/tupynambalucas-dev/agent-mesh/commit/3ecbee26cbec1a9307698eb9d0fa69a0ae7ee5bd))
* **references:** add authoritative GitHub Apps configuration runbook ([d92cca6](https://github.com/tupynambalucas-dev/agent-mesh/commit/d92cca6b8cc9874e5e60305eb446029a1b6958ab))
* **references:** add github app architecture and least-privilege governance guide ([5be15d7](https://github.com/tupynambalucas-dev/agent-mesh/commit/5be15d7530866935211af269f59aefb14e7e14c6))
* **references:** add in-house playwright mcp and dual-mode spec ([2c2ea5a](https://github.com/tupynambalucas-dev/agent-mesh/commit/2c2ea5a00d99640f0160088c04e77a48ece69767))
* **references:** evaluate github mcp ecosystem and domain 3 cli justification ([e3601f2](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3601f24f2b20b83cc8d9f53cc3eaa52d4560951))
* **references:** tailor github app governance for org-manager and mcp integration ([2adf3ea](https://github.com/tupynambalucas-dev/agent-mesh/commit/2adf3ea70b9834c0d95d22ae1c3f6a065910a771))
* **references:** update GitHub Apps manual configuration runbook with UI steps ([7cc148e](https://github.com/tupynambalucas-dev/agent-mesh/commit/7cc148ecf7be1ff1e4f2affaa57705ebbd3ccda3))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))
* **scripts:** remove mcp-runner catalog references ([#5](https://github.com/tupynambalucas-dev/agent-mesh/issues/5)) ([dc8f218](https://github.com/tupynambalucas-dev/agent-mesh/commit/dc8f218075cbce086eec5112a977ef97535be72c))
* **skills:** align github-flow-operator and onboarding with mani multi-repo model ([#2](https://github.com/tupynambalucas-dev/agent-mesh/issues/2)) ([6db3351](https://github.com/tupynambalucas-dev/agent-mesh/commit/6db33515a1edb8a14064b4b7026a015f86be6614))
* **verification:** record package publish results and submodule migration alignment ([ebd8b82](https://github.com/tupynambalucas-dev/agent-mesh/commit/ebd8b825f021ec12538c10ef7290a76e6f439f0d))


### Dependencies

* **deps:** bump actions/create-github-app-token ([#29](https://github.com/tupynambalucas-dev/agent-mesh/issues/29)) ([1991014](https://github.com/tupynambalucas-dev/agent-mesh/commit/199101467ea1198b413ab33bdc9bd7529195e505))
* **deps:** bump pnpm/action-setup ([#19](https://github.com/tupynambalucas-dev/agent-mesh/issues/19)) ([4ecef82](https://github.com/tupynambalucas-dev/agent-mesh/commit/4ecef82ac8a3c81dee09c82f2b5c5b5e1652915b))
* **deps:** bump the dependencies group across 1 directory with 7 updates ([#116](https://github.com/tupynambalucas-dev/agent-mesh/issues/116)) ([1a01834](https://github.com/tupynambalucas-dev/agent-mesh/commit/1a0183402987c8f3c9ae1cdfb4db5c00024034fb))
* **deps:** bump ws from 8.22.0 to 8.22.1 in the dependencies group ([#30](https://github.com/tupynambalucas-dev/agent-mesh/issues/30)) ([b399843](https://github.com/tupynambalucas-dev/agent-mesh/commit/b399843dd28acc80a0fb2d2ebb926bd21b41a1b6))
* **deps:** bump ws from 8.22.1 to 8.23.0 ([#91](https://github.com/tupynambalucas-dev/agent-mesh/issues/91)) ([ef2bce3](https://github.com/tupynambalucas-dev/agent-mesh/commit/ef2bce3f9db1b6b42c0e6be852f7d56e39eaad34))


### Maintenance

* add GitHub Packages publication workflow and npmrc config ([5602e24](https://github.com/tupynambalucas-dev/agent-mesh/commit/5602e24345c3c7fced4edbf608d4addc48577a18))
* **ci:** retire legacy cleanup-packages workflow in favor of admin-packages ([#21](https://github.com/tupynambalucas-dev/agent-mesh/issues/21)) ([82b3b2c](https://github.com/tupynambalucas-dev/agent-mesh/commit/82b3b2cd0a4871901f834a2d46ca9dbe03dff6ce))
* **config:** remove obsolete rules entry from files and prune empty scripts directories ([c9490ea](https://github.com/tupynambalucas-dev/agent-mesh/commit/c9490ea761f085898ca45c09a72724a834ff7942))
* **env:** add github app machine identity variables to env template and ignore keys directory ([#31](https://github.com/tupynambalucas-dev/agent-mesh/issues/31)) ([b337df6](https://github.com/tupynambalucas-dev/agent-mesh/commit/b337df6418fe703c58a79e9e27422a90d4f200b3))
* **env:** remove legacy CI_BOT aliases and align mcp-core-github docs ([#84](https://github.com/tupynambalucas-dev/agent-mesh/issues/84)) ([ec357c5](https://github.com/tupynambalucas-dev/agent-mesh/commit/ec357c546163b0b66c8fedf7279ac7b55b44881a))
* **env:** standardize domain-prefixed github app environment variables ([#32](https://github.com/tupynambalucas-dev/agent-mesh/issues/32)) ([c455923](https://github.com/tupynambalucas-dev/agent-mesh/commit/c455923a6b4c1bceada766d230ee3942123089d0))
* **git,env:** add gitignore and env template for fallback secrets ([4751928](https://github.com/tupynambalucas-dev/agent-mesh/commit/47519287a95b7640e476349056c2639c3b60d414))
* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
* **hooks:** standardize lefthook v2 jobs schema and cross-platform hooks ([#95](https://github.com/tupynambalucas-dev/agent-mesh/issues/95)) ([852304b](https://github.com/tupynambalucas-dev/agent-mesh/commit/852304be3ed5136f0e6e75c6cec51a2cfb1a9926))
* **plans:** untrack plans and blueprints from git repository ([#59](https://github.com/tupynambalucas-dev/agent-mesh/issues/59)) ([7de575b](https://github.com/tupynambalucas-dev/agent-mesh/commit/7de575bced3824e82ec924442306af736862a083))
* **release:** migrate release-please to org reusable workflow ([#85](https://github.com/tupynambalucas-dev/agent-mesh/issues/85)) ([a892355](https://github.com/tupynambalucas-dev/agent-mesh/commit/a892355b625488f2a648761a76dedfe695f56565))
* **scripts:** add mcp:playwright:build and mcp:playwright:dev to agent-mesh ([4d712dc](https://github.com/tupynambalucas-dev/agent-mesh/commit/4d712dc348a5c91fe6dcc07fe14361da49487365))
* **scripts:** align workstation bootstrap and verification gates with mani ([#3](https://github.com/tupynambalucas-dev/agent-mesh/issues/3)) ([0e48c01](https://github.com/tupynambalucas-dev/agent-mesh/commit/0e48c018dca95936cab8151b066e87fd95e8adb5))
* **scripts:** remove obsolete legacy mcp-runner script ([#4](https://github.com/tupynambalucas-dev/agent-mesh/issues/4)) ([168e45b](https://github.com/tupynambalucas-dev/agent-mesh/commit/168e45bc3cab0b1ea2109d12183d5bab35f4e1bb))
* **subtrees:** remove temporary reference subtrees after feature completion ([#66](https://github.com/tupynambalucas-dev/agent-mesh/issues/66)) ([d74151d](https://github.com/tupynambalucas-dev/agent-mesh/commit/d74151df7f7eef0b8ac06cdce5706476f2d6c899))
* **workflows:** add cleanup-packages workflow for obsolete registry packages ([f96d1c2](https://github.com/tupynambalucas-dev/agent-mesh/commit/f96d1c217fc27b60489e8e9550dc8ca9cd2fefad))
* **workflows:** make github packages publication idempotent to avoid 409 conflicts ([68c9903](https://github.com/tupynambalucas-dev/agent-mesh/commit/68c9903fcc640da359cec2e6ef1b65b07719bfa9))
</details>

<details><summary>mcp-appsheet: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-appsheet-v1.2.0...mcp-appsheet-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
</details>

<details><summary>mcp-communications: 1.1.0</summary>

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
</details>

<details><summary>mcp-core-communications: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-core-communications-v1.0.0...mcp-core-communications-v1.1.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **communications:** support releases and changelogs channels and 9-category Discord skill ([#114](https://github.com/tupynambalucas-dev/agent-mesh/issues/114)) ([594fe67](https://github.com/tupynambalucas-dev/agent-mesh/commit/594fe6750340ba3ecf3d4c9cc6101d3ec4cf906f))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Refactoring & Internal Architecture

* **discord:** align bot name and slug to tupynambalucas-org-comms ([#109](https://github.com/tupynambalucas-dev/agent-mesh/issues/109)) ([38d5114](https://github.com/tupynambalucas-dev/agent-mesh/commit/38d5114bb76401e8867603ae0486f06b098a2e0e))
</details>

<details><summary>mcp-core-github: 1.2.0</summary>

## [1.2.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-core-github-v1.1.0...mcp-core-github-v1.2.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp-core-github:** enforce tier isolation and ci-bot client resolution ([#46](https://github.com/tupynambalucas-dev/agent-mesh/issues/46)) ([4ff7485](https://github.com/tupynambalucas-dev/agent-mesh/commit/4ff7485fb503049f0bf9fd310de7567fe340c55a))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Refactoring & Internal Architecture

* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))


### Maintenance

* **env:** remove legacy CI_BOT aliases and align mcp-core-github docs ([#84](https://github.com/tupynambalucas-dev/agent-mesh/issues/84)) ([ec357c5](https://github.com/tupynambalucas-dev/agent-mesh/commit/ec357c546163b0b66c8fedf7279ac7b55b44881a))
</details>

<details><summary>mcp-discord: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-discord-v1.0.0...mcp-discord-v1.1.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **discord:** add community enable tool REST API fallback and plan-architect living sync ([#112](https://github.com/tupynambalucas-dev/agent-mesh/issues/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **discord:** enable Discord UI emojis by default and add visual formatting playbook ([#113](https://github.com/tupynambalucas-dev/agent-mesh/issues/113)) ([39b9525](https://github.com/tupynambalucas-dev/agent-mesh/commit/39b95256170c2efc9596ff8fb9ddf796970a54d8))
* **discord:** expand mcp-discord to 43 full-control tools and UI icon opt-in ([#111](https://github.com/tupynambalucas-dev/agent-mesh/issues/111)) ([d5b871a](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5b871aa0a07a4c32f993d4befc147e7b75d1294))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-communications bumped to 1.1.0
</details>

<details><summary>mcp-firecrawl: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-firecrawl-v1.2.0...mcp-firecrawl-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** migrate mcp-firecrawl to Firecrawl v2 API and modernize AGENTS.md and identity skills ([#117](https://github.com/tupynambalucas-dev/agent-mesh/issues/117)) ([2f6e7b7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2f6e7b78bd416e5388b2b1ae3320847c1010bc5c))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
</details>

<details><summary>mcp-github-delivery: 1.2.0</summary>

## [1.2.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-github-delivery-v1.1.0...mcp-github-delivery-v1.2.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))


### Refactoring & Internal Architecture

* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-github bumped to 1.2.0
</details>

<details><summary>mcp-github-governance: 1.2.0</summary>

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
</details>

<details><summary>mcp-gwork: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-gwork-v1.2.0...mcp-gwork-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
</details>

<details><summary>mcp-infisical: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-infisical-v1.2.0...mcp-infisical-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp-infisical:** add multi-project guard, folder tools, and value masking ([#88](https://github.com/tupynambalucas-dev/agent-mesh/issues/88)) ([d5fd049](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5fd049d46e3d213c9f90f44603595e288995d67))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
</details>

<details><summary>mcp-linkedin: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-linkedin-v1.2.0...mcp-linkedin-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **profile:** migrate LinkedIn HTTP/Voyager MCP and modularize plugin skills ([#125](https://github.com/tupynambalucas-dev/agent-mesh/issues/125)) ([101d6c1](https://github.com/tupynambalucas-dev/agent-mesh/commit/101d6c16a7a863ae738dcb143e8e597f5025dc88))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
</details>

<details><summary>mcp-memory: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-memory-v1.2.0...mcp-memory-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **mcp:** persist minified self-contained bundles for git package distribution ([#53](https://github.com/tupynambalucas-dev/agent-mesh/issues/53)) ([2e85aba](https://github.com/tupynambalucas-dev/agent-mesh/commit/2e85aba5247cf82ace4271829150249a254c0285))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
</details>

<details><summary>mcp-meta: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/mcp-meta-v1.0.0...mcp-meta-v1.1.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @tupynambalucas-dev/mcp-core-communications bumped to 1.1.0
</details>

<details><summary>mcp-playwright: 1.3.0</summary>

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
</details>

<details><summary>plugin-appsheet: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-appsheet-v1.2.0...plugin-appsheet-v1.3.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **playwright:** update context routers and documentation for dynamic multi-mode execution and reference lifecycle ([#27](https://github.com/tupynambalucas-dev/agent-mesh/issues/27)) ([914b9a9](https://github.com/tupynambalucas-dev/agent-mesh/commit/914b9a9bd085329eb7d02bf8f47fbe88469e3679))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-atelier: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-atelier-v1.2.0...plugin-atelier-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **atelier:** add workspace context detection and npm packaging standards to plugin-architect ([e7205e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/e7205e3b2d9712685495893dfb81c4c55325b8f7))
* **atelier:** align skill, rule, hook, and plugin architects with token economy ([#93](https://github.com/tupynambalucas-dev/agent-mesh/issues/93)) ([a3c8f0a](https://github.com/tupynambalucas-dev/agent-mesh/commit/a3c8f0aa5113b7790913528dd1070fa3f3058365))
* **atelier:** enforce 3-state plan lifecycle and pt-BR suite standard ([#80](https://github.com/tupynambalucas-dev/agent-mesh/issues/80)) ([d01c8cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/d01c8cba08f3f4bc28f3c8d35099b660fd2103c3))
* **atelier:** enforce lean pending-only manual-actions pruning ([#105](https://github.com/tupynambalucas-dev/agent-mesh/issues/105)) ([6bd560c](https://github.com/tupynambalucas-dev/agent-mesh/commit/6bd560ccd8ea40e3cc1cc815d6f454c51dd92d12))
* **atelier:** enforce target-repo .agents/plans artifact storage ([#63](https://github.com/tupynambalucas-dev/agent-mesh/issues/63)) ([1848855](https://github.com/tupynambalucas-dev/agent-mesh/commit/1848855ffe77d89402eb5caa58c300ff95f5c381))
* **discord:** add community enable tool REST API fallback and plan-architect living sync ([#112](https://github.com/tupynambalucas-dev/agent-mesh/issues/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **identity:** consolidate multi-provider app creation skills ([#110](https://github.com/tupynambalucas-dev/agent-mesh/issues/110)) ([990d90c](https://github.com/tupynambalucas-dev/agent-mesh/commit/990d90c73b68654f13919b9ced3718377188c0bd))
* **mcp:** migrate mcp-firecrawl to Firecrawl v2 API and modernize AGENTS.md and identity skills ([#117](https://github.com/tupynambalucas-dev/agent-mesh/issues/117)) ([2f6e7b7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2f6e7b78bd416e5388b2b1ae3320847c1010bc5c))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))
* **runtime:** standardize env templates and add dynamic multi-mode playwright launcher ([#26](https://github.com/tupynambalucas-dev/agent-mesh/issues/26)) ([138b00d](https://github.com/tupynambalucas-dev/agent-mesh/commit/138b00da6ca942e0a70429037029899293f02b53))
* **skills:** add mani-operator and plan-architect domain skills ([#57](https://github.com/tupynambalucas-dev/agent-mesh/issues/57)) ([11f29c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/11f29c4f61ef8ed2c5fd5120efa95540fb65915d))


### Bug Fixes & Corrections

* **atelier:** refine diataxis quadrant regex to allow root references readme ([#35](https://github.com/tupynambalucas-dev/agent-mesh/issues/35)) ([5af2296](https://github.com/tupynambalucas-dev/agent-mesh/commit/5af2296702915419b926ab658a5e66f6b0420091))


### Refactoring & Internal Architecture

* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))
* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))


### Documentation & Specifications

* **atelier,repo:** codify artifact dual-storage and plan topologies ([#58](https://github.com/tupynambalucas-dev/agent-mesh/issues/58)) ([99d4547](https://github.com/tupynambalucas-dev/agent-mesh/commit/99d45475c038eb9cde298879b7b601f48e1d9304))
* **atelier:** formalize Layer-3 declarative SSOT catalog routers ([#119](https://github.com/tupynambalucas-dev/agent-mesh/issues/119)) ([225a92f](https://github.com/tupynambalucas-dev/agent-mesh/commit/225a92f833c1801403a8df21fc052be06ece8c30))
* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **mesh:** restructure references into diataxis and enforce 3-layer ceiling ([#10](https://github.com/tupynambalucas-dev/agent-mesh/issues/10)) ([86b990f](https://github.com/tupynambalucas-dev/agent-mesh/commit/86b990faaaaefcc989eecb9d177e8613b928a4fe))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
* **plans:** untrack plans and blueprints from git repository ([#59](https://github.com/tupynambalucas-dev/agent-mesh/issues/59)) ([7de575b](https://github.com/tupynambalucas-dev/agent-mesh/commit/7de575bced3824e82ec924442306af736862a083))
</details>

<details><summary>plugin-cloudflare: 1.2.0</summary>

## [1.2.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-cloudflare-v1.1.0...plugin-cloudflare-v1.2.0) (2026-12-22)


### Features & Capabilities

* **atelier:** align skill, rule, hook, and plugin architects with token economy ([#93](https://github.com/tupynambalucas-dev/agent-mesh/issues/93)) ([a3c8f0a](https://github.com/tupynambalucas-dev/agent-mesh/commit/a3c8f0aa5113b7790913528dd1070fa3f3058365))
* **cloudflare:** add Cloudflare plugin and Antigravity model docs ([#79](https://github.com/tupynambalucas-dev/agent-mesh/issues/79)) ([a233fa5](https://github.com/tupynambalucas-dev/agent-mesh/commit/a233fa51f240d2b90d1049da88e106593df92617))
* **cloudflare:** add cloudflare-api-token-architect skill and atomic token naming rule ([#102](https://github.com/tupynambalucas-dev/agent-mesh/issues/102)) ([d94a3ba](https://github.com/tupynambalucas-dev/agent-mesh/commit/d94a3ba9f64472b8793115e6202414f8a56fb16c))
* **cloudflare:** add cloudflare-mcp-operator skill for Code Mode and Email Routing ([#92](https://github.com/tupynambalucas-dev/agent-mesh/issues/92)) ([63e5e9e](https://github.com/tupynambalucas-dev/agent-mesh/commit/63e5e9e2f9b6f3436bbb22bfdb22ce7af5dd666e))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **plugins:** align DDD naming rules and identity-portal domain ([#97](https://github.com/tupynambalucas-dev/agent-mesh/issues/97)) ([87d584b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87d584b9ae0a702268f43329413ff9ac11ed2695))


### Refactoring & Internal Architecture

* **cloudflare:** standardize worker and atomic token naming conventions ([#103](https://github.com/tupynambalucas-dev/agent-mesh/issues/103)) ([61f0d6d](https://github.com/tupynambalucas-dev/agent-mesh/commit/61f0d6d6c031d08d9698da7df787317e66bbd99f))


### Documentation & Specifications

* **cloudflare:** add prerequisites and step-by-step setup guide to README ([#107](https://github.com/tupynambalucas-dev/agent-mesh/issues/107)) ([6e49e72](https://github.com/tupynambalucas-dev/agent-mesh/commit/6e49e7240c8d7df39bb48a3f415925c8a6182ea6))
* **cloudflare:** document workflows coverage in individual workers editor ([#104](https://github.com/tupynambalucas-dev/agent-mesh/issues/104)) ([24bcb13](https://github.com/tupynambalucas-dev/agent-mesh/commit/24bcb13821f7978838ae02f5cdf871352e166384))
</details>

<details><summary>plugin-communications: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-communications-v1.0.0...plugin-communications-v1.1.0) (2026-12-22)


### Features & Capabilities

* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Refactoring & Internal Architecture

* **cloudflare:** standardize worker and atomic token naming conventions ([#103](https://github.com/tupynambalucas-dev/agent-mesh/issues/103)) ([61f0d6d](https://github.com/tupynambalucas-dev/agent-mesh/commit/61f0d6d6c031d08d9698da7df787317e66bbd99f))
* **communications:** rename notifications plugin and mcp to communications ([#99](https://github.com/tupynambalucas-dev/agent-mesh/issues/99)) ([7833f33](https://github.com/tupynambalucas-dev/agent-mesh/commit/7833f3305f2c6f916dec8365b0564ceef923914e))
</details>

<details><summary>plugin-discord: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-discord-v1.0.0...plugin-discord-v1.1.0) (2026-12-22)


### Features & Capabilities

* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **communications:** support releases and changelogs channels and 9-category Discord skill ([#114](https://github.com/tupynambalucas-dev/agent-mesh/issues/114)) ([594fe67](https://github.com/tupynambalucas-dev/agent-mesh/commit/594fe6750340ba3ecf3d4c9cc6101d3ec4cf906f))
* **discord:** add community enable tool REST API fallback and plan-architect living sync ([#112](https://github.com/tupynambalucas-dev/agent-mesh/issues/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **discord:** enable Discord UI emojis by default and add visual formatting playbook ([#113](https://github.com/tupynambalucas-dev/agent-mesh/issues/113)) ([39b9525](https://github.com/tupynambalucas-dev/agent-mesh/commit/39b95256170c2efc9596ff8fb9ddf796970a54d8))
* **discord:** expand mcp-discord to 43 full-control tools and UI icon opt-in ([#111](https://github.com/tupynambalucas-dev/agent-mesh/issues/111)) ([d5b871a](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5b871aa0a07a4c32f993d4befc147e7b75d1294))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))


### Refactoring & Internal Architecture

* **cloudflare:** standardize worker and atomic token naming conventions ([#103](https://github.com/tupynambalucas-dev/agent-mesh/issues/103)) ([61f0d6d](https://github.com/tupynambalucas-dev/agent-mesh/commit/61f0d6d6c031d08d9698da7df787317e66bbd99f))
* **discord:** align bot name and slug to tupynambalucas-org-comms ([#109](https://github.com/tupynambalucas-dev/agent-mesh/issues/109)) ([38d5114](https://github.com/tupynambalucas-dev/agent-mesh/commit/38d5114bb76401e8867603ae0486f06b098a2e0e))


### Documentation & Specifications

* **discord:** document ops setup, bitfield 805325968, and MCP segregation ([#108](https://github.com/tupynambalucas-dev/agent-mesh/issues/108)) ([cbc4416](https://github.com/tupynambalucas-dev/agent-mesh/commit/cbc4416be3846d8625a9264c89e00a1ec9873425))
* **rbac:** add core-maintainers team to GitHub RBAC matrix and Discord ops skill ([#115](https://github.com/tupynambalucas-dev/agent-mesh/issues/115)) ([c98a63c](https://github.com/tupynambalucas-dev/agent-mesh/commit/c98a63ca92838a23bc7573dbedce3ab93789157a))
</details>

<details><summary>plugin-docusaurus: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-docusaurus-v1.2.0...plugin-docusaurus-v1.3.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-github-actions: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-actions-v1.2.0...plugin-github-actions-v1.3.0) (2026-12-22)


### Features & Capabilities

* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **changelog:** align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))


### Refactoring & Internal Architecture

* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
</details>

<details><summary>plugin-github-flow: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-flow-v1.2.0...plugin-github-flow-v1.3.0) (2026-12-22)


### Features & Capabilities

* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Bug Fixes & Corrections

* **ci:** strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))
* **hooks:** add word boundary to git push branch protection regex ([#33](https://github.com/tupynambalucas-dev/agent-mesh/issues/33)) ([aab25c6](https://github.com/tupynambalucas-dev/agent-mesh/commit/aab25c6febf380bb21a22809137f32e7af48e9f2))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** enforce safe mani sync and zero-residual branch hygiene ([#124](https://github.com/tupynambalucas-dev/agent-mesh/issues/124)) ([84df8e5](https://github.com/tupynambalucas-dev/agent-mesh/commit/84df8e5ace71b40a5f93e71ff2ea1a580bdf6264))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **skills:** align github-flow-operator and onboarding with mani multi-repo model ([#2](https://github.com/tupynambalucas-dev/agent-mesh/issues/2)) ([6db3351](https://github.com/tupynambalucas-dev/agent-mesh/commit/6db33515a1edb8a14064b4b7026a015f86be6614))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-github-org: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-org-v1.2.0...plugin-github-org-v1.3.0) (2026-12-22)


### Features & Capabilities

* **github-org:** implement declarative apps drift auditor and webhook reconciler ([#78](https://github.com/tupynambalucas-dev/agent-mesh/issues/78)) ([1f1f643](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f1f64368e7657670a474254bb7c711cd419429f))
* **identity:** consolidate multi-provider app creation skills ([#110](https://github.com/tupynambalucas-dev/agent-mesh/issues/110)) ([990d90c](https://github.com/tupynambalucas-dev/agent-mesh/commit/990d90c73b68654f13919b9ced3718377188c0bd))
* **identity:** integrate github app token generation and package governance ([#24](https://github.com/tupynambalucas-dev/agent-mesh/issues/24)) ([fbe6f2e](https://github.com/tupynambalucas-dev/agent-mesh/commit/fbe6f2e9f94685e9ea274bf6cfe381773935261a))
* **identity:** standardize 3-file app anatomy, Zod SSOT, SSG portal, and dynamic audit-apps ([#86](https://github.com/tupynambalucas-dev/agent-mesh/issues/86)) ([1f3654b](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f3654b12e84d87998e832873a680ace5c156302))
* **mcp-github:** align Token Broker contract, add 7-gate PR evaluator, and harden app auditor ([#81](https://github.com/tupynambalucas-dev/agent-mesh/issues/81)) ([f8725e3](https://github.com/tupynambalucas-dev/agent-mesh/commit/f8725e3c620193abfc4d171d73ccd50861619914))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add @tupynambalucas-dev/plugin-identity for apps, portal, and broker governance ([#83](https://github.com/tupynambalucas-dev/agent-mesh/issues/83)) ([d685f39](https://github.com/tupynambalucas-dev/agent-mesh/commit/d685f39b88c69cfda509c077aaa1304042808b54))
* **plugins:** align DDD naming rules and identity-portal domain ([#97](https://github.com/tupynambalucas-dev/agent-mesh/issues/97)) ([87d584b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87d584b9ae0a702268f43329413ff9ac11ed2695))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Bug Fixes & Corrections

* **ci:** strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **mesh:** restructure references into diataxis and enforce 3-layer ceiling ([#10](https://github.com/tupynambalucas-dev/agent-mesh/issues/10)) ([86b990f](https://github.com/tupynambalucas-dev/agent-mesh/commit/86b990faaaaefcc989eecb9d177e8613b928a4fe))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **rbac:** add core-maintainers team to GitHub RBAC matrix and Discord ops skill ([#115](https://github.com/tupynambalucas-dev/agent-mesh/issues/115)) ([c98a63c](https://github.com/tupynambalucas-dev/agent-mesh/commit/c98a63ca92838a23bc7573dbedce3ab93789157a))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))
* **skills:** align github-flow-operator and onboarding with mani multi-repo model ([#2](https://github.com/tupynambalucas-dev/agent-mesh/issues/2)) ([6db3351](https://github.com/tupynambalucas-dev/agent-mesh/commit/6db33515a1edb8a14064b4b7026a015f86be6614))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-github-releases: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-releases-v1.2.0...plugin-github-releases-v1.3.0) (2026-12-22)


### Features & Capabilities

* **github-releases:** remove changesets and standardize release skills ([#127](https://github.com/tupynambalucas-dev/agent-mesh/issues/127)) ([4948e8f](https://github.com/tupynambalucas-dev/agent-mesh/commit/4948e8f3a1701ce20b37f8070aecc518e8864a86))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add cf token admin operator and plan decisions artifact ([#106](https://github.com/tupynambalucas-dev/agent-mesh/issues/106)) ([bc28dc1](https://github.com/tupynambalucas-dev/agent-mesh/commit/bc28dc1b5d3889e711b59aac7fbf17e659bce9b9))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **changelog:** align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))
* **ci:** strip utf-8 bom and configure ci-bot app token for release-please ([#72](https://github.com/tupynambalucas-dev/agent-mesh/issues/72)) ([31f9d93](https://github.com/tupynambalucas-dev/agent-mesh/commit/31f9d93b7dab7d8e40d70901807a60d976fb7e6a))


### Refactoring & Internal Architecture

* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
</details>

<details><summary>plugin-github-repo: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-github-repo-v1.2.0...plugin-github-repo-v1.3.0) (2026-12-22)


### Features & Capabilities

* **atelier:** add audit-agents.cjs and standardize agent-mesh routers ([#120](https://github.com/tupynambalucas-dev/agent-mesh/issues/120)) ([d1a8b63](https://github.com/tupynambalucas-dev/agent-mesh/commit/d1a8b63eb671e14dbd5f092a3a6e9d132d3550f7))
* **atelier:** enforce 3-state plan lifecycle and pt-BR suite standard ([#80](https://github.com/tupynambalucas-dev/agent-mesh/issues/80)) ([d01c8cb](https://github.com/tupynambalucas-dev/agent-mesh/commit/d01c8cba08f3f4bc28f3c8d35099b660fd2103c3))
* **mcp:** evolve github servers to governance and delivery planes ([#77](https://github.com/tupynambalucas-dev/agent-mesh/issues/77)) ([901979b](https://github.com/tupynambalucas-dev/agent-mesh/commit/901979b5ef7f6cfda5342e394ae97323f905e738))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **plugins:** align DDD naming rules and identity-portal domain ([#97](https://github.com/tupynambalucas-dev/agent-mesh/issues/97)) ([87d584b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87d584b9ae0a702268f43329413ff9ac11ed2695))
* **plugins:** decouple 5 modular github plugins and configure release please ([#68](https://github.com/tupynambalucas-dev/agent-mesh/issues/68)) ([84ffc27](https://github.com/tupynambalucas-dev/agent-mesh/commit/84ffc2778bd1ceb1c2ee84e10e3288f63dc0fa16))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Bug Fixes & Corrections

* **changelog:** align release engineering standard and plugin validation with docusaurus format ([#74](https://github.com/tupynambalucas-dev/agent-mesh/issues/74)) ([abe35a4](https://github.com/tupynambalucas-dev/agent-mesh/commit/abe35a43363fb31550029b7025f2e6a31d3301a9))


### Refactoring & Internal Architecture

* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** unify repo and github-repo into consolidated domain plugin ([#69](https://github.com/tupynambalucas-dev/agent-mesh/issues/69)) ([9260b72](https://github.com/tupynambalucas-dev/agent-mesh/commit/9260b7236f436634e10f5661b5a666a3e07c535b))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **plugins:** enforce safe mani sync and zero-residual branch hygiene ([#124](https://github.com/tupynambalucas-dev/agent-mesh/issues/124)) ([84df8e5](https://github.com/tupynambalucas-dev/agent-mesh/commit/84df8e5ace71b40a5f93e71ff2ea1a580bdf6264))
</details>

<details><summary>plugin-gwork: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-gwork-v1.2.0...plugin-gwork-v1.3.0) (2026-12-22)


### Features & Capabilities

* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **plugins:** add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-hostinger: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-hostinger-v1.0.0...plugin-hostinger-v1.1.0) (2026-12-22)


### Features & Capabilities

* **plugins:** add hostinger plugin and gwork dual-mode oauth ([#122](https://github.com/tupynambalucas-dev/agent-mesh/issues/122)) ([d3004c4](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3004c42835c5ecaa80f10eec393462739985a5d))
</details>

<details><summary>plugin-identity: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-identity-v1.0.0...plugin-identity-v1.1.0) (2026-12-22)


### Features & Capabilities

* **discord:** add community enable tool REST API fallback and plan-architect living sync ([#112](https://github.com/tupynambalucas-dev/agent-mesh/issues/112)) ([f5dad79](https://github.com/tupynambalucas-dev/agent-mesh/commit/f5dad79910460096f2c3d0a8c4e5571be416ba95))
* **discord:** expand mcp-discord to 43 full-control tools and UI icon opt-in ([#111](https://github.com/tupynambalucas-dev/agent-mesh/issues/111)) ([d5b871a](https://github.com/tupynambalucas-dev/agent-mesh/commit/d5b871aa0a07a4c32f993d4befc147e7b75d1294))
* **identity:** consolidate multi-provider app creation skills ([#110](https://github.com/tupynambalucas-dev/agent-mesh/issues/110)) ([990d90c](https://github.com/tupynambalucas-dev/agent-mesh/commit/990d90c73b68654f13919b9ced3718377188c0bd))
* **identity:** standardize 3-file app anatomy, Zod SSOT, SSG portal, and dynamic audit-apps ([#86](https://github.com/tupynambalucas-dev/agent-mesh/issues/86)) ([1f3654b](https://github.com/tupynambalucas-dev/agent-mesh/commit/1f3654b12e84d87998e832873a680ace5c156302))
* **mcp:** migrate mcp-firecrawl to Firecrawl v2 API and modernize AGENTS.md and identity skills ([#117](https://github.com/tupynambalucas-dev/agent-mesh/issues/117)) ([2f6e7b7](https://github.com/tupynambalucas-dev/agent-mesh/commit/2f6e7b78bd416e5388b2b1ae3320847c1010bc5c))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))
* **plugins:** add @tupynambalucas-dev/plugin-identity for apps, portal, and broker governance ([#83](https://github.com/tupynambalucas-dev/agent-mesh/issues/83)) ([d685f39](https://github.com/tupynambalucas-dev/agent-mesh/commit/d685f39b88c69cfda509c077aaa1304042808b54))
* **plugins:** align DDD naming rules and identity-portal domain ([#97](https://github.com/tupynambalucas-dev/agent-mesh/issues/97)) ([87d584b](https://github.com/tupynambalucas-dev/agent-mesh/commit/87d584b9ae0a702268f43329413ff9ac11ed2695))


### Refactoring & Internal Architecture

* **identity:** remove dormant token broker client and enforce guardian SoD ([#121](https://github.com/tupynambalucas-dev/agent-mesh/issues/121)) ([fc59877](https://github.com/tupynambalucas-dev/agent-mesh/commit/fc59877586de0fe993bb5bfa6c58581bc1d8ee4e))


### Documentation & Specifications

* **atelier:** formalize Layer-3 declarative SSOT catalog routers ([#119](https://github.com/tupynambalucas-dev/agent-mesh/issues/119)) ([225a92f](https://github.com/tupynambalucas-dev/agent-mesh/commit/225a92f833c1801403a8df21fc052be06ece8c30))
</details>

<details><summary>plugin-mercadopago: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-mercadopago-v1.0.0...plugin-mercadopago-v1.1.0) (2026-12-22)


### Features & Capabilities

* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
</details>

<details><summary>plugin-meta: 1.1.0</summary>

## [1.1.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-meta-v1.0.0...plugin-meta-v1.1.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **communications:** add mcp-core-communications, mcp-discord, mcp-meta, and split plugins ([#101](https://github.com/tupynambalucas-dev/agent-mesh/issues/101)) ([e383e9b](https://github.com/tupynambalucas-dev/agent-mesh/commit/e383e9b1678f21f3dc53e648824c5fba7da27424))
* **monorepo:** enforce bounded context standards, subpath exports, and discord onboarding ([#118](https://github.com/tupynambalucas-dev/agent-mesh/issues/118)) ([d846488](https://github.com/tupynambalucas-dev/agent-mesh/commit/d846488964bcc1e515b4608623ccaf9f6696d02e))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **plugins:** decouple ai meta engineering and introduce repo-manager plugin ([05ea9e9](https://github.com/tupynambalucas-dev/agent-mesh/commit/05ea9e99e9ef59d104fbbf2f46d027b55e356e74))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
</details>

<details><summary>plugin-profile: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-profile-v1.2.0...plugin-profile-v1.3.0) (2026-12-22)


### Features & Capabilities

* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **profile:** implement developer profile and career advancement plugin with linkedin mcp ([#64](https://github.com/tupynambalucas-dev/agent-mesh/issues/64)) ([e3d6ac4](https://github.com/tupynambalucas-dev/agent-mesh/commit/e3d6ac424d6631466e3017d3b8dcb8df5b9febfe))
* **profile:** migrate LinkedIn HTTP/Voyager MCP and modularize plugin skills ([#125](https://github.com/tupynambalucas-dev/agent-mesh/issues/125)) ([101d6c1](https://github.com/tupynambalucas-dev/agent-mesh/commit/101d6c16a7a863ae738dcb143e8e597f5025dc88))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))


### Refactoring & Internal Architecture

* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
</details>

<details><summary>plugin-research: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-research-v1.2.0...plugin-research-v1.3.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-secrets: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-secrets-v1.2.0...plugin-secrets-v1.3.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **plugin-secrets:** add env-template-architect skill and zero-.env-commit rules ([#89](https://github.com/tupynambalucas-dev/agent-mesh/issues/89)) ([fa72a9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/fa72a9afff78b0f1b8f45aef7c2f3d7594e5e4b9))
* **plugins:** add vscode-workspace-architect skill and mercadopago plugin ([#123](https://github.com/tupynambalucas-dev/agent-mesh/issues/123)) ([f498953](https://github.com/tupynambalucas-dev/agent-mesh/commit/f4989533b23404b9a93c43f0efa31b7b63c966ea))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **plugins:** make skills generic and hermetic per spec v1.0.0 ([#67](https://github.com/tupynambalucas-dev/agent-mesh/issues/67)) ([25070f8](https://github.com/tupynambalucas-dev/agent-mesh/commit/25070f8b01b8ba1382ec2901990b18153ef6ae8e))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))
* **runtime:** standardize env templates and add dynamic multi-mode playwright launcher ([#26](https://github.com/tupynambalucas-dev/agent-mesh/issues/26)) ([138b00d](https://github.com/tupynambalucas-dev/agent-mesh/commit/138b00da6ca942e0a70429037029899293f02b53))
* **secrets:** add infisical-cli-operator skill and 4-operator governance rules ([#87](https://github.com/tupynambalucas-dev/agent-mesh/issues/87)) ([b5f303c](https://github.com/tupynambalucas-dev/agent-mesh/commit/b5f303c67a872af2d949987efbfa614a6fa8d8f5))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

<details><summary>plugin-web: 1.3.0</summary>

## [1.3.0](https://github.com/tupynambalucas-dev/agent-mesh/compare/plugin-web-v1.2.0...plugin-web-v1.3.0) (2026-12-22)


### Features & Capabilities

* **architecture:** enforce bounded context hierarchy and autonomous plugin mandates ([01efcf7](https://github.com/tupynambalucas-dev/agent-mesh/commit/01efcf7b31a1110dcac8a133a0e7d7b53e405503))
* **mcp-playwright:** implement sovereign in-house mcp playwright package and web plugin skills ([8b8b62e](https://github.com/tupynambalucas-dev/agent-mesh/commit/8b8b62e4edcb5353550585ea6b27aaf7f3373e7d))
* **mcp:** implement sovereign launchers and self-contained bundling ([#52](https://github.com/tupynambalucas-dev/agent-mesh/issues/52)) ([320fab4](https://github.com/tupynambalucas-dev/agent-mesh/commit/320fab447dc1304caafc86973bca91682d17f528))
* **mcp:** partition into mcp/servers and mcp/core with scoped github-org and github-flow servers ([#40](https://github.com/tupynambalucas-dev/agent-mesh/issues/40)) ([42ed739](https://github.com/tupynambalucas-dev/agent-mesh/commit/42ed739c5220b663e50d95876f73470bd083dd84))
* **mesh:** establish plugin independence, playwright isolation, and lifecycle hooks ([#11](https://github.com/tupynambalucas-dev/agent-mesh/issues/11)) ([494eb9a](https://github.com/tupynambalucas-dev/agent-mesh/commit/494eb9a860e5b3fea42fa4579322d8d321428dca))
* **mesh:** modularize skills, cut always-on tokens 94%, add multi-harness build ([#90](https://github.com/tupynambalucas-dev/agent-mesh/issues/90)) ([e19c7a0](https://github.com/tupynambalucas-dev/agent-mesh/commit/e19c7a0d91f6907b65ae166bc9e7de584a2fd6ba))
* **monorepo:** introduce turborepo, pnpm catalogs, packages layout, and bounded AGENTS.md hierarchy ([67da161](https://github.com/tupynambalucas-dev/agent-mesh/commit/67da161ad9b3ec9447bcca98b2873c5266148a03))
* **plugins:** implement sovereign per-plugin launchers and retire root router ([#17](https://github.com/tupynambalucas-dev/agent-mesh/issues/17)) ([bfa15eb](https://github.com/tupynambalucas-dev/agent-mesh/commit/bfa15eb7bb91b5ad6e7b7c1d2a7a6e40eba57633))
* **release:** author v1.0.0 changelogs and update package manifest files ([#23](https://github.com/tupynambalucas-dev/agent-mesh/issues/23)) ([d3a0f02](https://github.com/tupynambalucas-dev/agent-mesh/commit/d3a0f025a1fc3f36437e28870a6a76ca51a5e926))
* **release:** support guardian tier and docusaurus changelog format ([#75](https://github.com/tupynambalucas-dev/agent-mesh/issues/75)) ([c2a1d3e](https://github.com/tupynambalucas-dev/agent-mesh/commit/c2a1d3e0048b0eac5cfaba06b07612b4189610ef))
* **repo:** add monorepo-architect skill, upgrade to typescript 6.0.3, and adopt project references ([67fc682](https://github.com/tupynambalucas-dev/agent-mesh/commit/67fc6827cd449fe2ab3b75476ea3ff2fc6fdb359))
* **runtime:** standardize env templates and add dynamic multi-mode playwright launcher ([#26](https://github.com/tupynambalucas-dev/agent-mesh/issues/26)) ([138b00d](https://github.com/tupynambalucas-dev/agent-mesh/commit/138b00da6ca942e0a70429037029899293f02b53))


### Refactoring & Internal Architecture

* **naming:** align monorepo, plugins, mcps, and skills with enterprise conventions ([066894f](https://github.com/tupynambalucas-dev/agent-mesh/commit/066894fbcfe4ea77799a11c628b5053e080a3ad5))
* **paths:** align references to org and ecosystem meta-repositories ([#76](https://github.com/tupynambalucas-dev/agent-mesh/issues/76)) ([005cdba](https://github.com/tupynambalucas-dev/agent-mesh/commit/005cdba72937a83396b8e9bbb7146af363698d02))
* **plugins:** enhance portability and generic execution across organizations ([#61](https://github.com/tupynambalucas-dev/agent-mesh/issues/61)) ([953397b](https://github.com/tupynambalucas-dev/agent-mesh/commit/953397b9ab9a5404eebf76133381d460d52e833f))


### Documentation & Specifications

* **changelog:** standardize changelog author attribution and monorepo hierarchy ([#71](https://github.com/tupynambalucas-dev/agent-mesh/issues/71)) ([986fa71](https://github.com/tupynambalucas-dev/agent-mesh/commit/986fa71917b301712ce160987a7b8724fb154670))
* **mesh:** align docs with umbrella package and sovereign launchers ([#55](https://github.com/tupynambalucas-dev/agent-mesh/issues/55)) ([a33b2f6](https://github.com/tupynambalucas-dev/agent-mesh/commit/a33b2f6d71340b63e018d1023ba9006fa01d4194))
* **playwright:** update context routers and documentation for dynamic multi-mode execution and reference lifecycle ([#27](https://github.com/tupynambalucas-dev/agent-mesh/issues/27)) ([914b9a9](https://github.com/tupynambalucas-dev/agent-mesh/commit/914b9a9bd085329eb7d02bf8f47fbe88469e3679))
* **plugins:** expand plugin readmes with comprehensive skills layouts and configurations ([d44fe0c](https://github.com/tupynambalucas-dev/agent-mesh/commit/d44fe0c6e279d2be582fe0ec5618bee54a03b950))
* **routers:** align mcp routers, skills and readme references with enterprise naming ([52d954f](https://github.com/tupynambalucas-dev/agent-mesh/commit/52d954f3c968ee9346ae863ccfd30b062343e8a9))


### Maintenance

* **governance:** align apache-2.0 license, changesets, and skills ([#1](https://github.com/tupynambalucas-dev/agent-mesh/issues/1)) ([f123739](https://github.com/tupynambalucas-dev/agent-mesh/commit/f1237396a758fbf776af351763141060816e4a7f))
</details>

---
This PR was generated with [Release Please](https://github.com/googleapis/release-please). See [documentation](https://github.com/googleapis/release-please#release-please).
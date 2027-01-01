# GitHub Releases Domain Plugin (`@tupynambalucas-dev/plugin-github-releases`)

Enterprise Antigravity and Claude Code domain plugin for SemVer 2.0.0 release engineering, Google Release Please Manifest Mode, `git-cliff` single-changelog curation, and signed package publishing.

---

## 1. Overview

`@tupynambalucas-dev/plugin-github-releases` enforces the Dual Release Engine standard across the organization:

1. **Release Please Manifest Mode**: Multi-workspace monorepos (`agent-mesh`, `foundation`, `platform`, `elo-organico`, `tupijara`) using `release-please-config.json`, `.release-please-manifest.json`, and `reusable-release-please.yml`.
2. **git-cliff Single-Changelog Engine**: Single-changelog repositories (`.github`, `.github-private`, `org`, `docs`, `ecosystem`, `omnichannel`, `tessel`) using `cliff.toml` and `reusable-release-cliff.yml`.
3. **Signed Package Distribution**: SemVer 2.0.0 validation, SSH-signed annotated tags (`vX.Y.Z`), and idempotent package publishing with mandatory human confirmation gates.

---

## 2. Modular Skills Catalog

| Skill | Primary Focus | Primary Tools |
| :--- | :--- | :--- |
| [**`release-please-operator`**](./skills/release-please-operator/SKILL.md) | Configures Google Release Please Manifest Mode, reusable workflows, and overflow recovery. | `release-please`, `gh`, `git` |
| [**`distribution-release-operator`**](./skills/distribution-release-operator/SKILL.md) | Orchestrates cross-repo release fan-out, modular `CHANGELOG.md` sync, and `README.distribution.md` for thin distribution repos. | `release-please`, `goreleaser`, `gh` |
| [**`changelog-cliff-operator`**](./skills/changelog-cliff-operator/SKILL.md) | Configures `cliff.toml`, `git-cliff-action` workflows, and single-changelog `CHANGELOG.md`. | `git-cliff`, `gh`, `git` |
| [**`package-publish-operator`**](./skills/package-publish-operator/SKILL.md) | Publishes workspace packages to npm/GitHub Packages/GHCR with signed tags (explicit invocation). | `git tag -s`, `pnpm publish`, `gh release` |

---

## 3. Directory Layout

```text
plugins/packages/github-releases/
├── mcp.json                     # Agent Plugins 1.0.0 stdio declaration
├── mcp_config.json              # Antigravity native launcher configuration
├── package.json                 # Scoped npm manifest (@tupynambalucas-dev/plugin-github-releases)
├── plugin.json                  # Authoritative Agent Plugins manifest
├── README.md                    # Layer 3 package documentation
├── CHANGELOG.md                 # Version history
├── LICENSE                      # Apache License 2.0
├── rules/
│   └── github-releases.md       # Domain rules (model_decision)
├── scripts/
│   └── launcher.cjs             # Sovereign MCP launcher
└── skills/
    ├── changelog-cliff-operator/
    │   ├── SKILL.md
    │   └── references/
    │       └── cliff-config-and-workflows.md
    ├── distribution-release-operator/
    │   ├── SKILL.md
    │   └── references/
    │       └── fanout-architecture.md
    ├── package-publish-operator/
    │   └── SKILL.md
    └── release-please-operator/
        ├── SKILL.md
        └── references/
            ├── manifest-and-workflows.md
            └── semver-2.0.0.md
```

---

## 4. Governance & Standards

- **Dual Release Engine Only**: Changesets is deprecated; migrate any legacy `.changeset/` configs to Release Please Manifest Mode.
- **Language**: Documentation written strictly in `en-US`.
- **License**: [Apache-2.0](./LICENSE).

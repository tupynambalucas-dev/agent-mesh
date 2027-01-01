# Cross-Repo Release Fan-Out Architecture Reference

Canonical patterns for publishing precompiled GitHub CLI extensions (`gh-*`) and modular changelogs from a multi-workspace monorepo (`foundation`) to thin public distribution repositories.

## 1. Release Please Manifest Configuration (`skip-github-release`)

Configure non-root / non-WSL2 workspaces with `"skip-github-release": true` so Release Please maintains independent SemVer versions, `package.json` bumps, and per-workspace `CHANGELOG.md` files without polluting the source monorepo's GitHub Releases or overwriting `/releases/latest`:

```json
{
  "packages": {
    "distributions": {
      "release-type": "node",
      "component": "wsl",
      "include-component-in-tag": false,
      "changelog-path": "CHANGELOG.md",
      "skip-github-release": false
    },
    "extensions/gh-tl": {
      "release-type": "node",
      "component": "gh-tl",
      "include-component-in-tag": true,
      "changelog-path": "CHANGELOG.md",
      "skip-github-release": true
    }
  }
}
```

## 2. GoReleaser v2 OSS + Clean SemVer Fan-Out

GoReleaser OSS does not support the Pro-only `monorepo:` block or `release.tag:` override. Use `release.disable: true` and `changelog.disable: true` in `.goreleaser.yaml`, then synthesize a local-only bare tag per released extension in CI:

```bash
VERSION=$(jq -r --arg p "extensions/${EXT}" '.[$p]' .release-please-manifest.json)
CLEAN_TAG="v${VERSION}"
git tag -f "${CLEAN_TAG}"
GORELEASER_CURRENT_TAG="${CLEAN_TAG}" goreleaser release --skip=publish --clean
```

This injects the exact SemVer (`{{.Version}}`), short commit (`{{.ShortCommit}}`), and RFC3339 timestamp (`{{.Date}}`) via `-ldflags "-s -w -X main.version={{.Version}} ..."` while targeting clean `vX.Y.Z` tags on `<owner>/<ext>` as required by `gh extension install` and `gh extension upgrade`.

## 3. Idempotent `CHANGELOG.md` Sync to Thin Distribution Repos

Before creating or updating the GitHub Release on `<owner>/<ext>`, sync `extensions/<ext>/CHANGELOG.md` via GitHub Contents API (`PUT /repos/<owner>/<ext>/contents/CHANGELOG.md`), comparing base64 payloads first so unchanged files produce zero redundant commits. Extract only the current version section (`## [X.Y.Z] ...`) into the GitHub Release body alongside installation commands and per-extension SHA-256 checksums.

## 4. `README.distribution.md` Editorial Contract

- Keep `extensions/<ext>/README.md` focused on architecture, local development, tests, and `AGENTS.md` governance.
- Keep `extensions/<ext>/README.distribution.md` focused strictly on end-user installation (`gh extension install`), upgrade (`gh extension upgrade`), usage/commands, `CHANGELOG.md` link, and a `Development & Source Code` pointer back to `https://github.com/<owner>/<monorepo>/blob/main/extensions/<ext>/README.md`.
- Sync `README.distribution.md` 1:1 to `<owner>/<ext>/README.md` via `provision-gh-extensions.yml` (Keyless OIDC `org-provisioner`) whenever `extensions/gh-*/README.distribution.md`, `package.json`, or `go.mod` changes on `main`.

# Semantic Versioning 2.0.0 Official Specification Reference

Canonical reference distilled from the official Semantic Versioning 2.0.0 specification (`https://semver.org/spec/v2.0.0.html` / `pt-BR` mirror `https://semver.org/lang/pt-BR/spec/v2.0.0.html`, authored by Tom Preston-Werner, CC BY 3.0) and mapped to Conventional Commits 1.0.0 + Google Release Please in `tupynambalucas-dev` repositories.

---

## 1. Summary (`MAJOR.MINOR.PATCH`)

Given a version number `MAJOR.MINOR.PATCH`, increment the:

1. **MAJOR** version when you make incompatible API changes.
2. **MINOR** version when you add functionality in a backward-compatible manner.
3. **PATCH** version when you make backward-compatible bug fixes.

Additional labels for **pre-release** and **build metadata** are available as extensions to the `MAJOR.MINOR.PATCH` format.

---

## 2. Normative Specification Rules (1-11)

1. **Public API Declaration**: Software using SemVer MUST declare a public API (in code or comprehensive documentation). For CLIs, this includes commands, flags, exit codes, and stdout/JSON contracts.
2. **Normal Version Format**: MUST take the form `X.Y.Z` where `X`, `Y`, and `Z` are non-negative integers with NO leading zeroes. Each element MUST increase numerically (e.g., `1.9.0` -> `1.10.0` -> `1.11.0`).
3. **Release Immutability**: Once a versioned package has been released, its contents MUST NOT be modified. Any modification MUST be released as a new version.
4. **Initial Development (`0.y.z`)**: Major version zero (`0.y.z`) is for initial development. Anything MAY change at any time. The public API SHOULD NOT be considered stable.
5. **First Stable Public API (`1.0.0`)**: Version `1.0.0` defines the public API. The way in which the version number is incremented after this release is dependent on this public API and how it changes.
6. **Patch Version (`x.y.Z | x > 0`)**: MUST be incremented if only backward-compatible bug fixes are introduced.
7. **Minor Version (`x.Y.z | x > 0`)**: MUST be incremented if new, backward-compatible functionality is introduced to the public API, or if any public API functionality is marked as deprecated. MAY be incremented if substantial new functionality or improvements are introduced within private code. Patch MUST be reset to `0` when Minor is incremented.
8. **Major Version (`X.y.z | X > 0`)**: MUST be incremented if any backward-incompatible changes are introduced to the public API. Patch and Minor MUST be reset to `0` when Major is incremented.
9. **Pre-Release Versions**: MAY be denoted by appending a hyphen and dot-separated identifiers (`[0-9A-Za-z-]`, non-empty, no leading zeroes on numeric identifiers) immediately following the patch version (e.g., `1.0.0-alpha`, `1.0.0-alpha.1`, `1.0.0-rc.1`). Pre-release versions have lower precedence than the associated normal version and indicate instability.
10. **Build Metadata**: MAY be denoted by appending a plus sign (`+`) and dot-separated identifiers (`[0-9A-Za-z-]`) after patch or pre-release (e.g., `1.0.0+20130313144700`, `1.0.0-beta+exp.sha.5114f85`). Build metadata MUST be ignored when determining version precedence.
11. **Precedence**: Calculated by comparing Major, Minor, Patch, and Pre-Release identifiers from left to right (numeric compared as integers, alphanumeric compared lexically in ASCII sort order; numeric < non-numeric; larger field set > smaller field set when preceding fields are equal). Example:
    `1.0.0-alpha < 1.0.0-alpha.1 < 1.0.0-alpha.beta < 1.0.0-beta < 1.0.0-beta.2 < 1.0.0-beta.11 < 1.0.0-rc.1 < 1.0.0`.

---

## 3. Official FAQ Guidance (Enterprise Decision Matrix)

### When to stay on `0.y.z` vs release `1.0.0`?

- **Stay on `0.y.z` (start at `0.1.0`)** when the software is still an experimental prototype whose public API/CLI changes daily without backward-compatibility guarantees.
- **Release `1.0.0`** (per official FAQ: *"How do I know when to release 1.0.0?"*) as soon as ANY of the following holds:
  1. The software is being used in production.
  2. Users or downstream automation depend on a stable API/CLI contract.
  3. You care about backward compatibility for consumers.

### How to handle deprecations?

1. Update documentation so consumers are aware of the change.
2. Release a **MINOR** version announcing the deprecation.
3. Only remove the deprecated functionality in a subsequent **MAJOR** version after at least one MINOR deprecation release.

### What if a breaking change was accidentally released as MINOR/PATCH?

Never mutate or overwrite the published release (Rule 3). Fix the regression and publish a new MINOR (or MAJOR if restoring compatibility itself impacts a wide audience) release, documenting the faulty version in release notes.

---

## 4. Conventional Commits -> SemVer 2.0.0 -> Release Please Mapping

| Commit Prefix / Footer | SemVer 2.0.0 Rule | Post-`1.0.0` Bump | Pre-`1.0.0` Default Bump | Pre-`1.0.0` with `bump-minor-pre-major: true` |
| :--- | :--- | :--- | :--- | :--- |
| `fix:` | Rule 6 (PATCH) | `1.0.0` -> `1.0.1` | `0.1.0` -> `0.1.1` | `0.1.0` -> `0.1.1` |
| `feat:` | Rule 7 (MINOR) | `1.0.1` -> `1.1.0` | `0.1.1` -> `0.2.0` | `0.1.1` -> `0.2.0` (or `0.1.2` with `bump-patch-for-minor-pre-major`) |
| `feat!:` / `BREAKING CHANGE:` | Rule 8 (MAJOR) | `1.1.0` -> `2.0.0` | `0.2.0` -> `1.0.0` | `0.2.0` -> `0.3.0` |
| `docs:` / `refactor:` / `perf:` / `chore:` | Non-breaking | No bump (unless configured) | No bump | No bump |

> [!NOTE]
> In Release Please Manifest Mode with `release-type: "node"`, a newly bootstrapped package with `{}` in `.release-please-manifest.json` starts at `0.1.0` if no breaking commits exist in history, or promotes straight to `1.0.0` if breaking commits exist (or when explicitly seeded / ready for production per SemVer Rule 5). Every repository is sovereign: choose `0.1.0` vs `1.0.0` strictly based on that repository's production readiness and API stability.

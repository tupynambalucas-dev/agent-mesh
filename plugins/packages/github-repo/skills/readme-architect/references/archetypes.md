# Enterprise README Archetype Layouts

## Archetype A: Meta-Repository / Mani Root (`org`, `ecosystem`)
1. `## 1. Architecture Overview`
2. `## 2. Managed Repositories & Navigation`
3. `## 3. Environment & Secret Governance`
4. `## 4. Getting Started`
5. `## 5. Multi-Repository Operations`
6. `## 6. Governance & Contributing Standards`
7. `## 7. License`

## Archetype B: Monorepo, Product, or Service Root
1. `## 1. Architecture Overview`
2. `## 2. Subsystems & Navigation`
3. `## 3. Environment & Secret Governance`
4. `## 4. Getting Started`
5. `## 5. Development & Pipeline Scripts`
6. `## 6. Governance & Contributing Standards`
7. `## 7. License`

## Archetype C: Governance Repository (`.github`, `.github-private`)
1. `## 1. Governance Scope`
2. `## 2. Inherited Assets & Templates`
3. `## 3. Maintenance & Contribution Rules`
4. `## 4. License`

## Archetype D: Layer-2 Subsystem & Layer-3 Package
1. `## 1. Overview & Responsibilities`
2. `## 2. Structure & Exports`
3. `## 3. Configuration & Usage`
4. `## 4. Development & Verification`

## Archetype E: Thin Distribution Showcase (`README.distribution.md`)
Source file located at `<monorepo>/extensions/<ext>/README.distribution.md` and synced 1:1 to `<owner>/<ext>/README.md` with full editorial freedom for end users (no internal monorepo scripts or relative links outside the distribution repo):
1. `# <ext-name>` + concise 1-sentence end-user summary
2. `## Installation` (`gh extension install <owner>/<ext>`)
3. `## Upgrade` (`gh extension upgrade <short-name>`)
4. `## Usage` + command overview table
5. `## Changelog` (pointer to `./CHANGELOG.md` and GitHub Releases)
6. `## Development & Source Code` (explicit pointer to `https://github.com/<owner>/<monorepo>/blob/main/extensions/<ext>/README.md`)
7. `## License` (`./LICENSE`)

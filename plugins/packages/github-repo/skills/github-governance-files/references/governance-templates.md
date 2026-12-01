# Canonical `.github/` Governance Templates

## 1. `.github/CODEOWNERS`
```text
# Global owners for all files in this repository
* @tupynambalucas-dev/core-maintainers

# Security and CI/CD critical configurations
/.github/ @tupynambalucas-dev/core-maintainers
```

## 2. `.github/dependabot.yml` (pnpm Monorepo + GitHub Actions)
```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    groups:
      dev-dependencies:
        dependency-type: "development"
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

## 3. `.github/release.yml`
```yaml
changelog:
  exclude:
    labels:
      - ignore-for-release
    authors:
      - dependabot
  categories:
    - title: Features & Capabilities
      labels: [feat, enhancement]
    - title: Bug Fixes & Corrections
      labels: [fix, bug]
    - title: Security & Vulnerability Patches
      labels: [security]
    - title: Maintenance
      labels: ["*"]
```

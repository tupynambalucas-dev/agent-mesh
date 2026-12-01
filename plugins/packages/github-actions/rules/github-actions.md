---
trigger: glob
globs: ".github/workflows/*.yml, .github/workflows/*.yaml, .github/actions/**"
description: "GitHub Actions least-privilege permissions, SHA pinning, composite actions, and concurrency rules."
---

# GitHub Actions Domain Rules

1. **Composite Action Modularization**: Encapsulate repeated setup/build routines in `.github/actions/<name>/action.yml` instead of monolithic inline bash in workflows.
2. **Least Privilege**: Declare minimal top-level `permissions: { contents: read }`; grant elevated scopes (`contents: write`, `id-token: write`, `attestations: write`, `packages: write`) only to jobs requiring them.
3. **Full-SHA Pinning**: Pin all third-party Actions to full 40-char commit SHAs with inline semver comments (e.g., `actions/checkout@<sha> # v4.2.2`).
4. **Concurrency Discipline**: Set `concurrency.cancel-in-progress: true` for CI workflows and `false` for production release workflows.

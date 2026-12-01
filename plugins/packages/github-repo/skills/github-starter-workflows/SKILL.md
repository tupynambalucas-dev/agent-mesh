---
name: github-starter-workflows
description: "Authors organization starter workflow templates (workflow-templates/*.yml and .properties.json)."
---

# GitHub Starter Workflows Architect (`github-starter-workflows`)

Manages reusable organization starter templates inside `tupynambalucas-dev/.github/workflow-templates/`.

## 1. Required File Pair
Every starter template MUST ship as a matching pair:
- `workflow-templates/<slug>.yml`: Parameterized workflow using `$default-branch` and SHA-pinned Actions.
- `workflow-templates/<slug>.properties.json`: Metadata with `name`, `description`, `iconName`, and `categories`.

## 2. Workflow
1. Verify target repository is `tupynambalucas-dev/.github`.
2. Ensure least-privilege `permissions: { contents: read }`, concurrency cancellation, and SHA-pinned Actions.
3. Validate JSON syntax for `.properties.json` and YAML syntax for `.yml`.

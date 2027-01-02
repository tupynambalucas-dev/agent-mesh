# Conventional Commits Reference Specification

All commits across `tupynambalucas-dev` must strictly conform to Conventional Commits v1.0.0.

---

## 1. Commit Structure

```text
<type>[optional (<scope>)][!]: <description>

[optional body]

[optional footer(s)]
```

### Constraints
- Zero emojis permitted in type, scope, subject, body, or footer.
- The description must be in `en-US`, lowercase, imperative mood ("add", "fix", not "added", "fixes").
- Subject line must not end with a period.
- Target subject line length: `<= 72` characters (`<= 100` hard max).

---

## 2. Permitted Types & SemVer Impact (Release Please)

| Type | SemVer Bump | Purpose | Example |
| :--- | :---: | :--- | :--- |
| `feat` | `MINOR` | A new user-facing or agent capability | `feat(auth): add universal auth token renewal` |
| `fix` | `PATCH` | A bug fix | `fix(router): resolve timeout probe race condition` |
| `perf` | `PATCH` | Code change that improves performance | `perf(turborepo): cache build output artifacts` |
| `docs` | None | Documentation only changes | `docs(readme): update mani workspace instructions` |
| `style` | None | Formatting, missing semi-colons, no code logic change | `style(linter): format yaml indentation` |
| `refactor` | None | Code change that neither fixes a bug nor adds a feature | `refactor(plugins): extract shared catalog deps` |
| `test` | None | Adding missing tests or correcting existing tests | `test(mcp): add integration test for failover probe` |
| `build` | None | Changes affecting build system or external dependencies | `build(deps): bump pnpm catalog version` |
| `ci` | None | Changes to CI configuration files and scripts | `ci(workflows): add ssh signature verification check` |
| `chore` | None | Other changes that don't modify src or test files | `chore(mani): update workspace orchestration manifest` |
| `revert` | Varies | Reverts a previous commit | `revert(mcp): revert commit abc1234` |

---

## 3. Breaking Changes (`MAJOR`) & Squash-Merge PR Titles

- **Breaking Change (`!` or footer)**: Append `!` right before `:` and/or add a `BREAKING CHANGE:` footer to trigger a `MAJOR` SemVer bump in Release Please:
  ```bash
  git commit -S -m "feat(api)!: remove legacy v1 token endpoint" -m "BREAKING CHANGE: clients must migrate to /v2/tokens."
  ```
- **Squash-Merge PR Title Invariant**: When merging Pull Requests into `main` with `--squash`, the **PR title becomes the commit subject read by Release Please**. Always format PR titles strictly as `<type>(<scope>): <description>` (or with `!` for breaking changes).

---

## 4. Cryptographic SSH Signature

All commits must include the `-S` flag:
```bash
git commit -S -m "feat(scope): concise description"
```

# Stacked Pull Requests (`gh stack`) & PowerShell PR Hygiene

Official GitHub CLI stacked PRs reference (`github/gh-stack`, requires `gh >= 2.90.0` and `git >= 2.36`).

## 1. Installation & Updates

```bash
gh extension install github/gh-stack
gh extension upgrade stack
```

## 2. Core Workflow Commands

| Command | Purpose |
| :--- | :--- |
| `gh stack init <branch>` | Initialize a stack from trunk (`main`) and enable `git rerere`. |
| `gh stack add <branch>` | Create a new branch on top of the current stack layer. |
| `gh stack view --short` | Display stack branches, PR numbers, and ordering. |
| `gh stack submit` | Push all branches and create/update linked PRs on GitHub. |
| `gh stack sync` | Fetch, cascade-rebase, push, and synchronize PR states. |
| `gh stack merge` | Merge one or more approved stacked PRs sequentially. |
| `gh stack up / down / top / bottom / trunk` | Navigate between layers in the stack. |

## 3. PowerShell-Safe PR Creation & Multi-Template Usage

On Windows PowerShell 5.1, NEVER pass markdown backticks inside double-quoted `--body "..."` strings (PowerShell expands `` `a ``, `` `t ``, `` `n ``, `` `r ``, `` `v `` into ASCII control characters). Always use a single-quoted here-string or org PR template (`tupynambalucas-dev/.github/.github/PULL_REQUEST_TEMPLATE/`):

```powershell
# Literal markdown body (zero escaping issues)
@'
## Summary
...
'@ | gh pr create --base main --title "feat(scope): description" --body-file -

# Or select a specialized org template directly
gh pr create --base main --title "feat(scope): description" --template feature.md
```

Available org-wide templates (`?quick_pull=1&template=<name>.md` or `--template <name>.md`): `feature.md`, `bugfix.md`, `governance.md`, `release.md`.

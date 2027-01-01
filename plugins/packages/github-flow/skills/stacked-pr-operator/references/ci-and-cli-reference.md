# Stacked PR CLI, CI Optimization & Query Parameters Reference

Official GitHub reference for `gh stack` (`github/gh-stack`, requires `gh >= 2.90.0`, `git >= 2.36`), Actions stack metadata, and PR URL query parameters.

---

## 1. Installation & Commands

```bash
gh extension install github/gh-stack
gh extension upgrade stack
```

| Command | Purpose |
| :--- | :--- |
| `gh stack init [--base <branch>] <name>` | Initialize a stack from trunk (`main` by default). |
| `gh stack add <name>` | Create a new branch stacked on top of the current layer. |
| `gh stack view --short` | Display branches, PR numbers, and ordering. |
| `gh stack submit` | Push branches and create/update linked PRs on GitHub. |
| `gh stack rebase [--upstack\|--downstack]` | Run local SSH-signed cascading rebase (preferred over web Rebase stack). |
| `gh stack push` | Safely force-push (`--force-with-lease`) rebased stack branches. |
| `gh stack sync --prune` | Sync trunk, rebase remaining layers, and prune merged local branches. |
| `gh stack link <pr1> <pr2> [...]` | Link existing PRs/branches into a native GitHub stack without local tracking (or `<stack-number> <new-pr>` to append). |
| `gh stack modify` | Interactive TUI to reorder, fold, drop, insert, or rename layers. |
| `gh stack unstack [<stack-number>]` | Dissolve unmerged PRs from a stack on GitHub and remove local tracking (`--local` for local-only). |
| `gh stack merge [<stack\|pr>] --yes --squash` | Merge approved bottom-up PRs atomically (all-or-nothing). |
| `gh stack checkout / up / down / top / bottom [--print-path]` | Navigate layers or print the owning Git worktree path without switching checkouts. |

---

## 2. CI Optimization (`github.event.pull_request.stack`)

GitHub Actions triggers `pull_request` workflows for **every** PR in a stack as if it targeted the trunk. Use `github.event.pull_request.stack` (present only when the PR belongs to a stack) to gate expensive jobs:

| Expression | Meaning |
| :--- | :--- |
| `github.event.pull_request.stack.number` | Repository-scoped stack number. |
| `github.event.pull_request.stack.size` | Total PRs in the stack. |
| `github.event.pull_request.stack.position` | 1-based layer position (`1` = bottom). |
| `github.event.pull_request.stack.base.ref` | Stack trunk branch (e.g., `main`). |
| `github.event.pull_request.stack.base.sha` | HEAD SHA of the stack trunk. |

```yaml
# Run expensive integration job only on the lowest unmerged PR or the top PR
- name: Run on lowest unmerged PR
  if: github.event.pull_request.stack == null || github.event.pull_request.stack.base.ref == github.event.pull_request.base.ref
  run: echo "Lowest unmerged PR (or standalone PR)"

- name: Run full E2E only on top of stack
  if: github.event.pull_request.stack == null || github.event.pull_request.stack.position == github.event.pull_request.stack.size
  run: echo "Top of stack (or standalone PR)"
```

---

## 3. Merge Behavior Summary

- **Required Reviews & CODEOWNERS**: Evaluated per PR against trunk; approving the top PR does **not** approve lower PRs.
- **Auto-Merge**: Enabling auto-merge on PR `N` auto-merges layers `1..N` once all satisfy checks and approvals.
- **Merge Queue**: Adds all PRs in order; ejecting a lower PR ejects all PRs above it.
- **Bypass Rules**: Only the bottom PR can be merged with bypass; whole-stack bypass is blocked.
- **Server-Side Rebase Warning**: Web **Rebase stack** produces unsigned commits. Always use `gh stack rebase` + `gh stack push` when SSH commit signing is enforced.

---

## 4. PR Creation URL Query Parameters

Pre-fill GitHub's web PR creation form via compare URLs:

```text
https://github.com/<owner>/<repo>/compare/main...<branch>?quick_pull=1&template=feature.md&title=feat(scope):+Summary&labels=enhancement&assignees=<user>
```

Supported parameters: `quick_pull=1`, `title`, `body`, `labels`, `milestone`, `assignees`, `projects`, `template` (resolves from `.github/PULL_REQUEST_TEMPLATE/`, including `stacked.md` for stacked PRs).

---
name: stacked-pr-operator
description: Manages native GitHub Stacked Pull Requests with gh stack, SSH-signed cascading rebases, linear history enforcement, and CI optimization via github.event.pull_request.stack.
---

# Stacked Pull Request Operator

Orchestrates multi-layer features (> ~400 lines or distinct reviewable layers such as schema -> API -> UI/tests) as ordered chains of small Pull Requests (`main <- PR1 <- PR2 <- PR3`) using GitHub's native stacked PRs and `gh stack`.

---

## 1. When to Use

Activate this skill when:
- Splitting a large feature into sequential, reviewable PR layers that depend on one another.
- Editing a lower branch in an active stack and cascading rebases upward without losing SSH signatures.
- Restructuring, syncing, or pruning a stack after bottom PRs merge into `main`.
- Optimizing GitHub Actions CI workflows for stacked PRs using `github.event.pull_request.stack`.

Do NOT use for independent parallel tasks on unrelated branches (use `git-worktree-operator` instead).

---

## 2. Core Invariants

1. **Same-Repository Only**: All branches in a stack must live in the same repository (cross-fork stacks are unsupported).
2. **Trunk-Equivalent Evaluation**: Every PR in the stack is evaluated against the stack trunk's (`main`) branch protections, required status checks, CODEOWNERS, and required reviews.
3. **Strict Bottom-Up Merge & Individual Approvals**: Merging layer `N` requires every layer `1..N-1` below it to pass all checks and hold required reviews. Approving the top PR does **not** approve lower PRs. Enabling auto-merge on layer `N` applies to the entire `1..N` group.
4. **Local SSH-Signed Rebase Mandatory**: GitHub's web **Rebase stack** button creates **unsigned** server-side commits. In `tupynambalucas-dev` repositories requiring signed commits, ALWAYS rebase locally via `gh stack rebase` + `gh stack push`.

---

## 3. Operational Workflows

### Workflow A: Building & Submitting a Stack
```bash
# 1. Initialize bottom layer from trunk (enables git rerere)
gh stack init feat/<slug>-core
git add <core-files> && git commit -S -m "feat(<scope>): add core schema"

# 2. Add dependent layer on top
gh stack add feat/<slug>-impl
git add <impl-files> && git commit -S -m "feat(<scope>): implement service logic"

# 3. Push all branches and create/link PRs on GitHub
gh stack submit
gh stack view --short
```

### Workflow B: Fixing a Lower Layer (Signed Cascading Rebase)
```bash
gh stack down                              # or: gh stack checkout <branch>
git add <files> && git commit -S -m "fix(<scope>): address review feedback"
gh stack rebase --upstack                  # local SSH-signed cascading rebase
gh stack push                              # safe --force-with-lease push
gh stack top                               # return to top of stack
```

### Workflow C: Linking Existing PRs or Branches (`gh stack link`)
Link already-open PRs or externally managed branches into a native GitHub Stack without creating local tracking state (bottom-to-top order):
```bash
# Link existing PRs by number or URL
gh stack link 151 152

# Append a new PR/branch to an existing stack by stack number
gh stack link <stack-number> <pr-or-branch>

# Push branches, open ready-for-review PRs, and link as a native stack
gh stack link --base main --open feat/layer-1 feat/layer-2
```

### Workflow D: Post-Merge Sync & Cleanup
```bash
gh stack sync --prune
```
Fetches `origin`, fast-forwards `main`, rebases remaining layers, pushes updated branches, and prunes merged local branches.

### Workflow E: Restructuring & Atomic Merging
- **Restructure**: Ensure a clean working tree and linear history, then run `gh stack modify` (`x` drop, `d`/`u` fold, `i`/`I` insert, `r` rename, `Shift+Up/Down` reorder, `Ctrl+S` save), followed by `gh stack submit`. Use `gh stack unstack` to dissolve unmerged layers.
- **Merge**: Run `gh stack merge --yes --squash` (or `gh stack merge <pr-number>`) for an atomic all-or-nothing bottom-up merge.
- **Worktree Interop**: `gh stack` natively supports stack branches distributed across Git worktrees; pass `--print-path` to `checkout`, `up`, `down`, `top`, or `bottom` to print the owning worktree path without switching checkouts.

---

## 4. Reference Links

- [Stacked PR CLI, CI Metadata & Query Parameters Reference](./references/ci-and-cli-reference.md)

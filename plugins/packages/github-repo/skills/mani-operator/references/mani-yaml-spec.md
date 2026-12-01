# `mani.yaml` Reference & Troubleshooting

## Standard Header
```yaml
sync_gitignore: false

projects:
  example-repo:
    path: example-repo
    url: git@github.com:tupynambalucas-dev/example-repo.git
    tags: [core]

tasks:
  status:
    cmd: git status -sb
  fetch:
    cmd: git fetch --all --prune
  pull:
    cmd: git pull --ff-only
```

## Troubleshooting
- **Dirty working tree on `mani run pull`**: Inspect with `mani run status`, commit or stash changes in the target child repo before pulling.
- **Missing `@` search results**: Verify `.ignore` and `.rgignore` declare `!<repo>/` and `!<repo>/**`.

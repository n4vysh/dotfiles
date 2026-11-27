---
name: ni
description: Use ni command family for package manager operations. Use when handling Node package install, run, execute, update, remove, clean install, or dedupe workflows.
---

<!-- vale Google.Headings = NO -->

# ni

<!-- vale Google.Headings = YES -->

Use `ni` command family instead of direct `npm`, `yarn`, `pnpm`, or `bun`
commands.

## Quick rules

- Use `ni` for install/add operations.
- Use `nr` for npm scripts defined in `package.json`.
- Use `nlx` for temporary package execution, like `npx` or `dlx`.
- Use `nup` for upgrade operations.
- Use `nun` for uninstall/remove operations.
- Use `nci` for clean install.
- Use `nd` for dedupe.
- Reserve `na` for actions the other commands don't support.

## Command selection

- **Install/add dependency**: `ni <pkg>`
- **Run package.json script**: `nr <script>`
- **Run direct command in repository**: `na exec <command>`
- **Temporary binary execution**: `nlx <command>`
- **Upgrade dependencies**: `nup`
- **Remove dependency**: `nun <pkg>`
- **Clean install**: `nci`
- **Dedupe**: `nd`

## Priority order

1. Match to one of: `ni`, `nr`, `nlx`, `nup`, `nun`, `nci`, `nd`.
2. If the user requests direct command execution in a repository, prefer
   `na exec <command>`.
3. If the user requests an npm script, prefer `nr <script>`.
4. If no earlier command can handle the request, fall back to `na ...`.

## Examples

```bash
# install deps
ni

# add dependency
ni vitest -D

# run npm script
nr test

# direct command execution in repository (pnpm vitest-like intent)
na exec vitest

# temporary package execution
nlx vitest

# upgrade
nup

# uninstall
nun vitest

# clean install
nci

# dedupe
nd
```

## Fallback policy

Fallback to `na` when:

- none of `ni`, `nr`, `nlx`, `nup`, `nun`, `nci`, or `nd` can perform the request
- those commands lack the required subcommand or flag
- an unclear command mapping requires `na` to preserve exact behavior

When falling back:

- prefer `na exec <command>` for repository-local direct command execution
- keep arguments unchanged to preserve user intent

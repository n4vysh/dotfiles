---
name: opencode-playground
description: Use before creating temporary data outside the workspace.
license: Unlicense
compatibility: opencode
---

# OpenCode playground

Restrict temporary files outside the workspace to:

```text
~/Workspaces/localhost/tmp/opencode-playground/
```

- Don't use `/tmp` or another external directory as a fallback.
- Keep task-specific temporary files contained under this directory.
- The OpenCode external-directory permission already allows this path.

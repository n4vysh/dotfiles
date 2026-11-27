---
name: opencode-search
description: Use when starting a file search or broad codebase exploration.
license: Unlicense
compatibility: opencode
---

<!-- vale Google.Headings = NO -->

# OpenCode Search and Exploration

<!-- vale Google.Headings = YES -->

- Prefer Task for file searches to reduce context use.
- Proactively use specialized agents when their descriptions match the task.
- Use Task for broad codebase exploration:
    - Use it when gathering context across files.
    - Use it for questions that don't target a specific file or symbol.
- Don't run direct search commands for broad exploration.
- Use Read directly when you already know the specific file to inspect.

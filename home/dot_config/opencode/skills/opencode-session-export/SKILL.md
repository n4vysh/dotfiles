---
name: opencode-session-export
description: Use when you need persisted OpenCode conversation data, with or without a session ID.
license: Unlicense
compatibility: opencode
---

<!-- vale Google.Headings = NO -->

# OpenCode Session Export

<!-- vale Google.Headings = YES -->

Use OpenCode session data for persisted conversation records. It differs from
terminal output.

## Find a session

If the user didn't supply a session ID, list sessions for the current OpenCode
directory as JSON:

```sh
opencode session list --format json
```

Use the selected session ID with the export command.

## Export a session

Print the persisted session data as JSON to standard output:

```sh
opencode session export <session-id>
```

Reserve sanitization for cases where redaction takes priority over completeness:

```sh
opencode session export --sanitize <session-id>
```

## Safety

- Treat exports as sensitive. They can contain prompts, tool inputs and outputs,
  file contents, and secrets.
- Don't save, share, or send an export outside the current session unless the
  user explicitly asks.
- State that compaction can make historical exports incomplete when that affects
  the requested result.

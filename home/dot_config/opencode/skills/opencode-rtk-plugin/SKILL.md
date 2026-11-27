---
name: opencode-rtk-plugin
description: Use before running `rtk` directly, prefixing a command with `rtk`, or running `rtk rewrite`.
license: Unlicense
compatibility: opencode
---

<!-- vale Google.Headings = NO -->

# OpenCode RTK Plugin

<!-- vale Google.Headings = YES -->

## Command output

- `rtk` may replace shell command output:
    - The OpenCode plugin automatically runs rtk for every Bash or Shell command.
        - `rtk hook opencode [--agent <name>] <command>`
    - The plugin lives at `~/.config/opencode/plugins/rtk.ts`.
    - It requires a non-empty rewrite different from the original command to
      replace the command.
    - `rtk` may summarize, compact, or truncate output.
    - This rewriting reduces token use.
- Never prefix commands with `rtk` on your own judgment.
    - Leave `rtk` command rewriting and execution to the OpenCode plugin.
- Pass the original command to the Bash tool. Don't run `rtk rewrite` by hand.
- Treat rewritten output as valid unless a specific inconsistency exists:
    - Don't bypass rewritten output without a concrete reason.
    - Treat explicit errors as errors.
    - Don't reject output based on length alone.
    - Don't reject output based on format alone.
- If you need exact raw output:
    - Rerun the command with `RTK_DISABLED=1`.
- When a command fails:
    - `rtk` saves the unfiltered output.
    - `rtk` reports the path that contains the unfiltered output.

## Implementation

- The plugin processes each Bash and Shell command before execution.
- The plugin keeps the original command when:
    - RTK can't run.
    - The rewrite returns nothing or matches the original.
    - Rewriting fails.
- Change rewrite behavior in RTK's registry, not in the delegating plugin.

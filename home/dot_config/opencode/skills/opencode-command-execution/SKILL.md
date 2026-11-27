---
name: opencode-command-execution
description: Use when running shell commands, scripts, or interpreters.
license: Unlicense
compatibility: opencode
---

<!-- vale Google.Headings = NO -->

# OpenCode Command Execution

<!-- vale Google.Headings = YES -->

## Working directory

- Don't use command options that set the execution or target directory.
- Don't pass absolute paths to those command options.
    - Examples:
        - `git -C`
        - `make -C`
        - `go -C`
        - `terraform -chdir`
- Run commands in the current working directory by default.
- Use `workdir` in the `bash` tool input for another allowed directory.
- Follow this rule for safety and readability.
    - Execution stays within the current or allowed external directories.
    - Commands stay short without long absolute paths.

## Command execution priority

- Prefer methods suitable for safe autonomous execution.
- Prefer execution methods in this order:
    1. Direct shell commands.
        - Prefer these for operations with a narrow, defined scope.
    2. Inline interpreters when shell commands would complicate the task.
        - Review the command content before execution.
        - Examples:
            - Python
            - Node.js
            - Ruby
    3. Heredoc-based interpreters for longer inline logic.
        - Review the full content before execution.
        - Example:
            - `python3 - <<'PY'`
    4. Script files when complex logic requires them.
        - Review the full script before execution.
- Prefer direct shell commands when they express the operation and meet its needs.
- Avoid temporary files when an earlier method can handle the operation.

## Execution safety

- Autonomous execution must remain within safe, intended operations.
- Don't bypass security boundaries or permission controls.
    - Examples:
        - Sandbox escapes
        - Permission or approval bypasses
- Don't access secrets or credentials unless the task explicitly requires them.
    - Examples:
        - API keys
        - Tokens
        - Private keys
- Don't operate on production systems unless the user explicitly requests it.
- Don't perform destructive operations unless the user explicitly requests them.

## Option order

- Place options after the subcommand when possible:
    - This keeps commands aligned with Bash tool permission rules.
- Apply this option-order rule to:
    - `kubectl`: `--context`, `--namespace`, and `-n`
    - `helm`: `--kube-context`, `--namespace`, and `-n`
    - `helmfile`: `--kube-context`, `--namespace`, and `-n`

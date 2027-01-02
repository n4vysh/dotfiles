---
icon: lucide/terminal
tags:
    - Keybindings
    - Zsh
---

# Zsh

| Keys                     | Description                   | Plugin                         | Inspired by |
| :----------------------- | :---------------------------- | :----------------------------- | :---------- |
| `Ctrl + p`               | Previous history match        | [zsh-history-substring-search] |             |
| `Ctrl + n`               | Next history match            | [zsh-history-substring-search] |             |
| `Ctrl + x` -> `Ctrl + e` | Edit command externally       |                                | [Bash]      |
| `Ctrl + u`               | Delete to line start          |                                |             |
| `Ctrl + d`               | Delete or list completions    |                                |             |
| `Alt + f`                | Forward one word              |                                | [Emacs]     |
| `Alt + b`                | Back one word                 |                                | [Emacs]     |
| `Alt + p`                | Pipe to `less` via `unbuffer` |                                | [fish]      |
| `Alt + s`                | Toggle `sudo`                 | [ohmyzsh/sudo]                 | [fish]      |
| `Ctrl + r`               | Search history                | [Atuin]                        |             |
| `Ctrl + x` -> `Ctrl + s` | Restart login shell           |                                |             |

## Goto

| Keys | Description                  | Plugin | Inspired by |
| :--- | :--------------------------- | :----- | :---------- |
| `gh` | Goto start of line           |        |             |
| `gl` | Goto end of line             |        |             |
| `ge` | Goto history entry by number |        |             |

## Completion

| Keys       | Description | Plugin | Inspired by |
| :--------- | :---------- | :----- | :---------- |
| `Ctrl + f` | Move right  |        |             |
| `Ctrl + b` | Move left   |        |             |
| `Ctrl + n` | Move down   |        |             |
| `Ctrl + p` | Move up     |        |             |

## Directory

| Keys                     | Description                            | Plugin | Inspired by |
| :----------------------- | :------------------------------------- | :----- | :---------- |
| `Ctrl + x` -> `Ctrl + h` | Change directory to home               |        |             |
| `Ctrl + x` -> `Ctrl + p` | Change directory to previous directory |        |             |
| `Ctrl + x` -> `Ctrl + r` | Change directory to repository root    |        |             |

## Launcher

| Keys                     | Description       | Plugin | Inspired by |
| :----------------------- | :---------------- | :----- | :---------- |
| `Ctrl + o` -> `a`        | Open `opencode`   |        |             |
| `Ctrl + o` -> `c`        | Open `lazydocker` |        |             |
| `Ctrl + o` -> `d`        | Open `dbui`       |        |             |
| `Ctrl + o` -> `e`        | Open `nvim`       |        |             |
| `Ctrl + o` -> `f`        | Open `yazi`       |        |             |
| `Ctrl + o` -> `k`        | Open `k9s`        |        |             |
| `Ctrl + o` -> `m`        | Open `btop`       |        |             |
| `Ctrl + o` -> `v`        | Open `lg`         |        |             |
| `Ctrl + o` -> `Ctrl + v` | Open `gh dash`    |        |             |
| `Ctrl + o` -> `w`        | Open `impala`     |        |             |
| `Ctrl + o` -> `Ctrl + w` | Open `bluetui`    |        |             |
| `Ctrl + o` -> `z`        | Open `zi`         |        |             |

[Atuin]: https://github.com/atuinsh/atuin
[Bash]: https://www.gnu.org/software/bash/
[Emacs]: https://www.gnu.org/software/emacs/
[fish]: https://fishshell.com/
[ohmyzsh/sudo]: https://github.com/ohmyzsh/ohmyzsh/tree/master/plugins/sudo
[zsh-history-substring-search]: https://github.com/zsh-users/zsh-history-substring-search

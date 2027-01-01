---
icon: lucide/terminal
tags:
    - Getting started
    - Installation
    - WSL2
---

# Install Arch Linux on WSL2

The author uses WSL at work and nowhere else because the company's security
and mobile device management software doesn't support desktop Linux.
The following setup may work in that environment.

<!-- vale Google.Colons = NO -->

- **Window Manager**: [GlazeWM][glazewm-link]
- **Terminal Emulator**: [WezTerm][wezterm-link]

<!-- vale Google.Colons = YES -->

[package list](https://github.com/n4vysh/dotfiles/blob/main/home/.chezmoidata/packages.yaml)

[glazewm-link]: https://github.com/glzr-io/glazewm
[wezterm-link]: https://wezterm.org/

## 🪟 Windows

Install chezmoi with [winget][winget-link] and deploy dotfiles.

```pwsh
winget install -e --id twpayne.chezmoi
chezmoi init n4vysh && chezmoi apply
```

Update the bundled `OpenConsole.exe` and `conpty.dll` as a matched pair
if WezTerm v20240203.

1. Close all WezTerm windows.
2. Download `Microsoft.Windows.Console.ConPTY.1.24.260402001.nupkg` from the
   [Microsoft Terminal `v1.24.10921.0` release][conpty-release-link].
3. Extract the downloaded NuGet package.
4. Copy the following files into `C:\Program Files\WezTerm` with Administrator
   permissions, replacing the bundled files.
   - `build/native/runtimes/x64/OpenConsole.exe` to `OpenConsole.exe`
   - `runtimes/win-x64/native/conpty.dll` to `conpty.dll`
5. Restart WezTerm.

A WezTerm upgrade can overwrite these files, so repeat the procedure when
necessary.

References:

- [WezTerm Discussion #6588][wezterm-discussion-link]
- [WezTerm Issue #7774][wezterm-issue-link]

[winget-link]: https://github.com/microsoft/winget-cli
[conpty-release-link]: https://github.com/microsoft/terminal/releases/tag/v1.24.10921.0
[wezterm-discussion-link]: https://github.com/wezterm/wezterm/discussions/6588#discussioncomment-11956378
[wezterm-issue-link]: https://github.com/wezterm/wezterm/issues/7774

### ⌨️ Custom keybinds

Deploy [remap.skl][sharpkeys-config-link] and [hotkeys.ahk][ahk-config-link]
to remap following keys and shortcuts
with [SharpKeys][sharpkeys-link] and [AutoHotKey][ahk-link].

| Physical key    | Mapped To       | Note                        |
| :-------------- | :-------------- | :-------------------------- |
| `Super (Left)`  | `F13`           |                             |
| `Menu`          | `Super (Left)`  |                             |
| `Alt (Right)`   | `Ctrl (Right)`  | `Escape` when pressed alone |
| `Alt (Left)`    | `Alt (Left)`    | `Tab` when pressed alone    |
| `Shift (Left)`  | `Shift (Left)`  | `(` when pressed alone      |
| `Shift (Right)` | `Shift (Right)` | `)` when pressed alone      |

| Keys                       | Description                |
| :------------------------- | :------------------------- |
| `Super + h`                | Focus left                 |
| `Super + j`                | Focus down                 |
| `Super + k`                | Focus up                   |
| `Super + l`                | Focus right                |
| `Super + 1`                | Focus workspace 1          |
| `Super + 2`                | Focus workspace 2          |
| `Super + 3`                | Focus workspace 3          |
| `Super + 4`                | Focus workspace 4          |
| `Super + 5`                | Focus workspace 5          |
| `Super + 6`                | Focus workspace 6          |
| `Super + 7`                | Focus workspace 7          |
| `Super + 8`                | Focus workspace 8          |
| `Super + 9`                | Focus workspace 9          |
| `Super + 10`               | Focus workspace 10         |
| `Super + p`                | Focus previous workspace   |
| `Super + n`                | Focus next workspace       |
| `Super + Shift + h`        | Move window left           |
| `Super + Shift + j`        | Move window down           |
| `Super + Shift + k`        | Move window up             |
| `Super + Shift + l`        | Move window right          |
| `Super + Shift + 1`        | Send to workspace 1        |
| `Super + Shift + 2`        | Send to workspace 2        |
| `Super + Shift + 3`        | Send to workspace 3        |
| `Super + Shift + 4`        | Send to workspace 4        |
| `Super + Shift + 5`        | Send to workspace 5        |
| `Super + Shift + 6`        | Send to workspace 6        |
| `Super + Shift + 7`        | Send to workspace 7        |
| `Super + Shift + 8`        | Send to workspace 8        |
| `Super + Shift + 9`        | Send to workspace 9        |
| `Super + Shift + 10`       | Send to workspace 10       |
| `Super + Shift + p`        | Send to previous workspace |
| `Super + Shift + n`        | Send to next workspace     |
| `Super + Enter`            | Launch terminal            |
| `Super + q`                | Close window               |
| `Super + f`                | Toggle fullscreen          |
| `Super + Shift + Space`    | Toggle floating            |
| `Super + Shift + -`        | Toggle minimized           |
| `Super + d`                | Launch dynamic menu        |
| `Super + ;`                | Launch clipboard history   |
| `Super + Ctrl + l`         | Lock screen                |
| `Super + Shift + c`        | Reload config              |
| `Super + o` -> `b`         | Open browser               |
| `Super + o` -> `f`         | Open file manager          |
| `Super + o` -> `i`         | Open instant messaging     |
| `Super + o` -> `m`         | Open resource monitor      |
| `Super + o` -> `n`         | Open notifications         |
| `Super + o` -> `q`         | Cancel launcher            |
| `Super + Ctrl + s` -> `w`  | Capture screen             |
| `Super + Ctrl + s` -> `p`  | Capture region             |
| `Super + Ctrl + r` -> `w`  | Start recording            |
| `Super + Ctrl + c`         | Stop recording             |
| `Super + Shift + e` -> `e` | Log out                    |
| `Super + Shift + e` -> `s` | Shut down                  |
| `Super + Shift + e` -> `r` | Restart                    |

[sharpkeys-config-link]: https://github.com/n4vysh/dotfiles/blob/main/extras/wsl/remap.skl
[ahk-config-link]: https://github.com/n4vysh/dotfiles/blob/main/home/dot_glzr/glazewm/hotkeys.ahk
[sharpkeys-link]: https://github.com/randyrants/sharpkeys
[ahk-link]: https://www.autohotkey.com/

### 📦 List of applications

| Category      | Name                                |
| :------------ | :---------------------------------- |
| Status bar    | [YASB][yasb-link]                   |
| Launcher      | [Flow Launcher][flow-launcher-link] |
| Screen record | [ScreenToGif][screentogif-link]     |

[yasb-link]: https://github.com/amnweb/yasb
[flow-launcher-link]: https://github.com/Flow-Launcher/Flow.Launcher
[screentogif-link]: https://www.screentogif.com/

### 🗛 Font

Download [NerdFontsSymbolsOnly][nerdfonts-link] and [Noto Sans JP][noto-sans-link]
and install its.

[nerdfonts-link]: https://github.com/ryanoasis/nerd-fonts/releases
[noto-sans-link]: https://fonts.google.com/noto/specimen/Noto+Sans+JP

## 🐧 WSL

[Install Arch Linux][install-wsl-link] and set default distribution.

```pwsh
wsl --install archlinux
```

```sh
(
    set -x

    pacman -Syu --noconfirm zsh sudo &&
        username="$(powershell.exe '$env:USERNAME.ToLower()' | tr -d '\r')" &&
        useradd -m -G wheel -s /bin/zsh "$username" &&
        passwd "$username" &&
        echo "%wheel ALL=(ALL) ALL" > /etc/sudoers.d/wheel &&
        chmod 440 /etc/sudoers.d/wheel &&
        hostnamectl set-hostname localhost
)

exit
```

```pwsh
wsl --manage archlinux --set-default-user $env:USERNAME.ToLower()
wezterm
```

[install-wsl-link]: https://wiki.archlinux.org/title/Install_Arch_Linux_on_WSL

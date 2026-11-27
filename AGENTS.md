# dotfiles

User-specific configuration files for Arch Linux

## Commands

- `chezmoi add <path>`: add an existing file to the source state.
- `chezmoi re-add <path>`: update a managed source file from deployment.
- `chezmoi diff`: show pending deployment changes.
- `chezmoi apply`: deploy managed files and run chezmoi scripts.
- `lefthook run pre-commit --all-files`: run checks on all files.

## Project structure

- `docs/`: installation guides and screenshots.
- `home/`: managed user dotfiles.
- `extras/`: manual setup files.
- `scripts/`: bootstrap and maintenance scripts.
- `system/boot/`: boot loader configuration.
- `system/etc/`: system-wide configuration.
- `test/`: system and user environment tests.

## Safety

Don't run without explicit approval:

- `chezmoi apply`
- `./scripts/bootstrap.bash`

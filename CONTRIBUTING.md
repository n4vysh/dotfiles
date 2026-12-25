# Contributing

## Requirements

- Arch Linux
- mise v2026.9.9 or newer

## Development environment

Install development tools:

```sh
mise bootstrap --yes
```

Select a task interactively with `mise run`, or list tasks with `mise tasks ls`.

## Check changes

Run all repository checks with [lefthook][lefthook-link]:

```sh
mise run test
```

Format supported files:

```sh
mise run fmt
```

| Target type     | Formatter / Linter / Testing framework                                                                      |
| :-------------- | :---------------------------------------------------------------------------------------------------------- |
| all files       | [editorconfig-checker][ec-link] / [typos][typos-link] / [ls-lint][ls-lint-link] / [gitleaks][gitleaks-link] |
| JSON files      | [prettier][prettier-link]                                                                                   |
| YAML files      | [yamlfmt][yamlfmt-link] / [yamllint][yamllint-link]                                                         |
| TOML files      | [tombi][tombi-link]                                                                                         |
| Markdown files  | [rumdl][rumdl-link] / [lychee][lychee-link]                                                                 |
| shell scripts   | [shfmt][shfmt-link] / [shellharden][shellharden-link] / [shellcheck][shellcheck-link]                       |
| lua files       | [selene][selene-link] / [stylua][stylua-link]                                                               |
| etc files       | [bats][bats-link]                                                                                           |
| prose           | [Vale][vale-link]                                                                                           |
| CI/CD           | [actionlint][actionlint-link] / [zizmor][zizmor-link]                                                       |
| commit messages | [commitlint][commitlint-link]                                                                               |

[lefthook-link]: https://github.com/evilmartians/lefthook
[ec-link]: https://github.com/editorconfig-checker/editorconfig-checker
[typos-link]: https://github.com/crate-ci/typos
[ls-lint-link]: https://github.com/loeffel-io/ls-lint
[gitleaks-link]: https://github.com/gitleaks/gitleaks
[prettier-link]: https://github.com/prettier/prettier
[yamlfmt-link]: https://github.com/google/yamlfmt
[yamllint-link]: https://github.com/adrienverge/yamllint
[tombi-link]: https://github.com/tombi-toml/tombi
[rumdl-link]: https://github.com/rvben/rumdl
[lychee-link]: https://github.com/lycheeverse/lychee
[shfmt-link]: https://github.com/mvdan/sh
[shellharden-link]: https://github.com/anordal/shellharden
[shellcheck-link]: https://github.com/koalaman/shellcheck
[selene-link]: https://github.com/Kampfkarren/selene
[stylua-link]: https://github.com/JohnnyMorganz/StyLua
[bats-link]: https://github.com/bats-core/bats-core
[vale-link]: https://github.com/vale-cli/vale
[actionlint-link]: https://github.com/rhysd/actionlint
[zizmor-link]: https://github.com/zizmorcore/zizmor
[commitlint-link]: https://github.com/conventional-changelog/commitlint

## Documentation

Preview the documentation locally:

```sh
mise run docs
```

## Screenshots

Save screenshots to `docs/assets/screenshots/` with the following tasks.

Capture the login screen with `fbgrab`. This task requires `sudo`:

```sh
mise run screenshot:login-screen
```

Generate the bootsplash image with ImageMagick:

```sh
mise run screenshot:bootsplash
```

<!-- rumdl-configure-file
{
    "MD013": { "tables": false }
}
-->

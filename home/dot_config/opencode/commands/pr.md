---
description: Create a GitHub pull request
agent: build
---

# Pull request

Create a GitHub pull request for the current branch.

## Step 1: inspect repository context

Inspect the current repository state:

```sh
git status --short
git branch --show-current
git remote -v
git log --oneline --decorate -10
git diff --stat
```

Stop if you find uncommitted changes. Ask whether to continue.

## Step 2: find a repository template

Look for a pull request template in common GitHub locations:

- `.github/pull_request_template.md`
- `.github/PULL_REQUEST_TEMPLATE.md`
- `.github/pull_request_template/*.md`
- `.github/PULL_REQUEST_TEMPLATE/*.md`
- `docs/pull_request_template.md`
- `docs/PULL_REQUEST_TEMPLATE.md`

If a template exists, use it as the body base.

If no template exists, use this body template:

```markdown
## Background

## Changes

## Review Points

<!--
- [ ] example 1
- [ ] example 2
-->

## Related Links
```

## Step 3: draft title and body

Draft a concise pull request title from the current branch, commits, and diff.

Fill the body with concrete details from the commits and diff.
Don't leave placeholders such as `TBD`, `TODO`, or empty template sections.
If a section doesn't apply, write `N/A`.

Use `$ARGUMENTS` as extra context if provided.

## Step 4: create the pull request

Show the final title and body before creating the pull request.

Then create the pull request with `gh`:

```sh
gh pr create --title "<title>" --body "<body>"
```

After creation, show the pull request URL.

<!-- rumdl-disable-file MD041 -->

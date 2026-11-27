---
description: Create a GitLab merge request
agent: build
---

# Merge request

Create a GitLab merge request for the current branch.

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

Look for a merge request template in common GitLab locations:

- `.gitlab/merge_request_templates/*.md`
- `.gitlab/merge_request_template.md`
- `.gitlab/MERGE_REQUEST_TEMPLATE.md`
- `docs/merge_request_template.md`
- `docs/MERGE_REQUEST_TEMPLATE.md`

If a template exists, use it as the description base.

If no template exists, use this description template:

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

## Step 3: draft title and description

Draft a concise merge request title from the current branch, commits, and diff.

Fill the description with concrete details from the commits and diff.
Don't leave placeholders such as `TBD`, `TODO`, or empty template sections.
If a section doesn't apply, write `N/A`.

Use `$ARGUMENTS` as extra context if provided.

## Step 4: create the merge request

Show the final title and description before creating the merge request.

Then create the merge request with `glab`:

```sh
glab mr create --title "<title>" --description "<description>"
```

After creation, show the merge request URL.

<!-- rumdl-disable-file MD041 -->

---
name: gh-pending-review
description: Create pending reviews on GitHub with gh
---

<!-- vale Google.Headings = NO -->

# GitHub Pending Review

<!-- vale Google.Headings = YES -->

Use the Pull Request Reviews API without an `event` to create a pending
review

Use `jq` to build the JSON payload with proper escaping

```sh
jq -n \
  --arg path "$PATH" \
  --arg body "$COMMENT" \
  --argjson line "$LINE" \
  '{
    comments: [{
      path: $path,
      line: $line,
      side: "RIGHT",
      body: $body
    }]
  }' |
gh api \
  --method POST \
  "repos/{owner}/{repo}/pulls/$PR/reviews" \
  --input -
```

Don't set `event` when creating the review

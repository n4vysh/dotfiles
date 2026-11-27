---
name: handling-review-feedback
description: Handle review feedback on GitHub and GitLab.
---

<!-- vale Google.Headings = NO -->

# Handling Review Feedback

<!-- vale Google.Headings = YES -->

- Use pending reviews on GitHub.
- Use draft notes on GitLab.
- Commit changes before replying to review thread.
- Reply to review thread after committing.
    - Mention reviewer in reply.
    - Include commit short hash in reply.
    - Ask reviewer to confirm changes.
    - Use `\` for line breaks in reply.
    - Keep commit IDs unquoted so the platform can link them.
- Don't resolve the conversation before the reviewer confirms.

## Examples

### Japanese

Feedback:

> `user` がnilの処理も追加お願いしたいです

Reply:

> @reviewer\
> 承知しました\
> a1b2c3d にて対応しました\
> 確認いただけると幸いです

### English

Feedback:

> Please handle a nil `user`.

Reply:

> @reviewer\
> Thanks for pointing this out.\
> Addressed in a1b2c3d.\
> Could you take another look?

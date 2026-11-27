---
name: reviewing-changes
description: Review changes in GitHub pull requests and GitLab merge requests
---

<!-- vale Google.Headings = NO -->

# Reviewing Changes

<!-- vale Google.Headings = YES -->

- Use pending reviews on GitHub.
- Use draft notes on GitLab.
- Comment on the change with respect.
    - Don't dismiss or make assumptions about the assignee's approach.
    - Don't block changes on the basis of personal preference alone.
- When you agree with part of the approach, acknowledge it first.
- When requesting a change:
    - Explain why you request the change.
    - Include a concrete direction for the requested change.
- Prefer actionable feedback over open-ended questions.
- If you can't determine the intent:
    - Explain which parts you can't interpret and why.
    - Ask for the reason behind the implementation.
    - Avoid vague questions.
- Label feedback as low priority or optional when applicable.

## Examples

### Maintainability

> @assignee\
> 保守性を上げるため、~をする必要がありそうです\
> ~のような場合に保守しづらくなる可能性があると考えています

### Readability

> @assignee\
> 可読性を上げるため、~すると良さそうです

### Possibly unnecessary change

> @assignee\
> 処理が重複しているため、おそらく不要そうです\
> もし意図的に重複させている場合、その旨を教えてほしいです

### Alternative approach

> @assignee\
> 確かにそうですね\
> 一方で~の場合は失敗してしまう可能性もありそうです\
> ~の場合も考慮して、処理を追加したいと考えてるのですが、どうでしょうか？

### Low priority

> @assignee\
> 優先度: 低\
> 余裕があれば、~を改善すると良さそうです

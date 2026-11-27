---
name: skill-creator
description: Create effective skills. Use when creating or updating skills.
---

<!-- vale Google.Headings = NO -->

# Skill Creator

<!-- vale Google.Headings = YES -->

## Principles

- **Concise**: add context the AI lacks.
- **Progressive disclosure**: metadata → `SKILL.md` → resources
- **Appropriate freedom**: high for flexible tasks and low for fragile tasks.

## Structure

```txt
skill-name/
├── SKILL.md (required)
└── Optional: scripts/, references/, assets/
```

- **`SKILL.md`**:
    - `name`: lowercase, hyphens, max 64 chars
    - `description`: max 1024 chars, third person, what + when
    - `compatibility`: opencode
    - Body: under 500 lines
- **Naming**: gerund form, such as `processing-pdfs` or `analyzing-data`
- **Description**: `Extract PDF text. Use when working with PDFs.`

## Formatting

- **80 chars guideline**: exempt URLs, code, and tables
- **Paths**: forward slashes, as in `scripts/file.py`
- **Terminology**: consistent throughout

## Patterns

**Progressive disclosure**:

```markdown
## Quick start

[Instructions]

## Advanced

See [ADVANCED.md](ADVANCED.md)
```

**Workflows with checklist**:

```markdown
- [ ] Analyze
- [ ] Validate
- [ ] Execute
```

- **Feedback loops**: test → fix → repeat
- **Templates**: `ALWAYS use: [template]` or `Adapt as needed: [...]`
- **Examples**: provide input/output pairs

## Anti-patterns

❌ Windows paths, vague descriptions, excessive options
❌ Time-sensitive info, nested references

## Development

1. Complete task, notice repeated context
2. Create skill with AI
3. Test, iterate

## Template

```markdown
---
name: skill-name
description: What it does. Use when [trigger].
license: UNLICENSE
compatibility: opencode
---

# Skill Name

[Instructions]
```

**Checklist**:

- [ ] Description under 80 chars, third person
- [ ] Body under 500 lines, 80 char guideline
- [ ] Consistent terminology
- [ ] References one level deep
- [ ] Tested with real usage

<!--
References:
- https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md
- https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
-->

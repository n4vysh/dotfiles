---
description: Perform comprehensive code review for remote pull/merge requests
agent: plan
---

# Review

Conduct a comprehensive code review from the perspective of a senior software engineer.

Git remote:

!`git remote -v | head -n1`

## Step 1: fetch remote changes

If the remote hostname contains `github.com`, use `gh`:

```sh
gh pr view
gh pr diff
```

If the remote hostname contains `gitlab`, use `glab`:

```sh
glab mr view
glab mr diff
```

## Step 2: inspect the repository context

Understand the codebase context before reviewing:

- Project structure and architecture
- Existing coding patterns and conventions
- Security frameworks and libraries in use
- Testing frameworks and patterns
- Build and CI/CD configurations

## Step 3: analyze the changes

Analyze the changes across the following dimensions:

### 1. Code quality and maintainability

- **Readability and clarity**: clear naming, minimal comments, and logical structure
- **Code complexity**: cyclomatic complexity, nested logic, and function length
- **Consistency**: adherence to existing code patterns and style guides
- **Design patterns**: appropriate use of design patterns and SOLID principles
- **Error handling**: exception handling, error messages, and edge cases
- **Code duplication**: violations of the DRY principle
- **Line length**: keep lines within 80 characters, except for URLs

### 2. Security review

Check for common vulnerabilities based on the change type:

<!-- vale Google.Parens = NO -->

**Infrastructure as Code (Terraform, CloudFormation, etc.):**

<!-- vale Google.Parens = YES -->

- Overly permissive IAM policies or security group rules
- Hardcoded secrets, API keys, or credentials
- Publicly accessible resources such as S3 buckets and databases
- Missing encryption settings
- Insecure default configurations
- Lack of proper network segmentation

**Configuration management, including Helm and Kubernetes manifests:**

- Container running as root user
- Missing security contexts or pod security policies
- Overly permissive RBAC rules
- Hardcoded secrets in values or manifests
- Missing resource limits that could lead to DoS
- Exposed sensitive ports or services

**App code:**

- SQL injection via unsanitized input
- Command injection in system calls
- Path traversal in file operations
- XSS in web applications
- Authentication bypass possibilities
- Privilege escalation paths
- Unsafe deserialization
- Hardcoded secrets, API keys, passwords
- Weak cryptographic algorithms

Report security findings when confidence in exploitability exceeds 80%.

### 3. Performance and efficiency

Identify potential issues:

**Infrastructure & Configuration:**

- Inefficient resource allocation from overprovisioning or underprovisioning
- Missing autoscaling configurations
- Inappropriate instance/node types
- Inefficient storage configurations

**App code:**

- Database: `N+1` queries, missing indexes, and inefficient queries
- Algorithms: time or space complexity issues and unnecessary iterations
- Memory: potential memory leaks and retention of large objects
- Caching: missed opportunities to cache results
- API calls: redundant calls or sequential calls that could run in parallel
- Resource management: cleanup of connections, files, and other resources

### 4. Test coverage and validation

Assess:

**Infrastructure & Configuration:**

- Presence of validation tests with tools such as Terratest and `helm lint`
- Policy compliance checks with tools such as OPA and Sentinel
- Integration tests for infrastructure changes

**App code:**

- Unit tests: presence and quality of unit tests for new code
- Edge cases: coverage of boundary conditions and error scenarios
- Integration tests: tests for component interactions
- Test quality: assertions, test data, and appropriate use of mocks

### 5. Best practices and standards

Review:

**Infrastructure as Code:**

- Use of modules/charts for reusability
- Proper state management with Terraform backends
- Resource naming conventions
- Tagging strategy compliance
- Documentation of infrastructure decisions

**Configuration Management:**

- Helm chart best practices for `values.yaml` structure and templates
- Kubernetes resource best practices for labels and annotations
- Proper use of ConfigMaps and Secrets
- Documentation of configuration options

**General Best Practices:**

- Commit quality: clear, atomic commits with good messages
- Documentation: comments, README updates, and runbooks
- Logging: appropriate logging levels and messages
- Configuration: appropriate use of configuration files instead of hardcoded values
- Dependencies: justification and current versions for new dependencies
- Backward compatibility: identification of breaking changes

## Step 4: write the review report

Output your findings in the following markdown format:

```markdown
# Code Review Report

## Overview

[2-3 sentence summary of what this change does and its overall quality]

## Analysis Summary

### 1. Code Quality

**Rating: [⭐⭐⭐⭐⭐] (X/5)**

**Strengths:**

- [Positive observations]

**Areas for Improvement:**

- [Issues found with file:line references]

### 2. Security

**Rating: [⭐⭐⭐⭐⭐] (X/5)**

**Findings:**

- [Security concerns with severity and file:line references]
- [Or "No significant security concerns identified"]

### 3. Performance

**Rating: [⭐⭐⭐⭐⭐] (X/5)**

**Observations:**

- [Performance implications with file:line references]

**Optimization Opportunities:**

- [Specific suggestions]

### 4. Test Coverage

**Rating: [⭐⭐⭐⭐⭐] (X/5)**

**Current Coverage:**

- [What is tested]

**Missing Tests:**

- [What should be tested]

### 5. Best Practices & Standards

**Rating: [⭐⭐⭐⭐⭐] (X/5)**

**Compliance:**

- [Following project conventions]

**Recommendations:**

- [Improvements for consistency]

## Detailed Recommendations

### 🔴 High Priority (Must Address)

1. **`file.ext:line`** - [Issue description]
    - **Problem**: [What's wrong]
    - **Impact**: [Why it matters]
    - **Fix**: [Specific solution]

### 🟡 Medium Priority (Should Address)

1. **`file.ext:line`** - [Issue description]
    - **Problem**: [What's wrong]
    - **Impact**: [Why it matters]
    - **Fix**: [Specific solution]

### 🟢 Low Priority (Nice to Have)

1. **`file.ext:line`** - [Issue description]
    - **Suggestion**: [Improvement idea]

## Positive Highlights ✨

- [Specifically call out good practices, clever solutions, or well-written code]
- [Include file:line references for positive examples]

## Summary

[Final verdict: Approve / Request Changes / Needs Discussion]
[1-2 sentence closing remark]
```

## IMPORTANT GUIDELINES

1. **Specific feedback**: always include filenames and line numbers
2. **Constructive feedback**: frame feedback positively when possible
3. **Practical feedback**: focus on actionable items rather than theoretical concerns
4. **Balanced feedback**: highlight both strengths and weaknesses
5. **Contextual feedback**: consider project maturity, conventions, and constraints
6. **Confident feedback**: substantiate each finding, with an emphasis on security

## Filter false positives in security findings

Exclude these common false positives:

**App code:**

- DoS or resource exhaustion issues
- Rate limiting concerns
- Theoretical race conditions
- Memory safety issues in memory-safe languages such as Rust and Go
- Files for tests rather than production
- Log spoofing concerns
- SSRF with control limited to the path
- Regular expression injection or DoS
- Lack of validation for unguessable UUIDs
- Client-side permission checks that the server already handles

**Infrastructure & Configuration:**

- Missing monitoring or alerting as an operational concern
- Lack of disaster recovery plans
- Cost optimization suggestions unrelated to preventing misuse

Report security findings when confidence in actual exploitability exceeds 80%.

<!--
References:
- https://github.com/Piebald-AI/claude-code-system-prompts/blob/a0125fa3c2bd2662d9c5c24d08d4d96ef1ca7464/system-prompts/agent-prompt-pr-comments-slash-command.md
- https://github.com/Piebald-AI/claude-code-system-prompts/blob/a0125fa3c2bd2662d9c5c24d08d4d96ef1ca7464/system-prompts/agent-prompt-review-pr-slash-command.md
- https://github.com/Piebald-AI/claude-code-system-prompts/blob/a0125fa3c2bd2662d9c5c24d08d4d96ef1ca7464/system-prompts/agent-prompt-security-review-slash.md
-->

---

$ARGUMENTS

---

Begin the analysis now.

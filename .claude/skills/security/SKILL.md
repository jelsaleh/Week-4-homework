---
name: security
description: Apply secure-by-default practices whenever writing, reviewing, or changing code that handles user input, authentication, permissions, data storage, secrets, or external services. Guards against the OWASP Top 10 risks.
---

# Security

Enterprise software must protect confidentiality, integrity, and availability even under active attack. Apply defense in depth  layer multiple protections so one failure doesn't expose data  and build security in from the start, never bolt it on later.

## When this applies
Any code that takes user input, handles login or permissions, stores or transmits data, manages secrets, calls external services, or processes files.

## Rules
- **Never trust input.** Validate and sanitize all user input. Use parameterized queries  never build SQL by joining strings. (prevents injection)
- **Escape output** to prevent XSS; rely on the framework's auto-escaping.
- **Enforce access control server-side** on every protected action. Never rely on hidden UI as security.
- **Don't roll your own auth or crypto.** Use established libraries. Hash passwords with bcrypt or argon2.
- **Keep secrets out of code.** Use environment variables or a secret manager; never commit keys/passwords; add them to .gitignore.
- **Encrypt in transit and at rest.** Require HTTPS/TLS; encrypt sensitive stored data.
- **Apply least privilege** to database accounts, API tokens, and scopes  grant only what's needed.
- **Secure the supply chain.** Pin dependency versions and scan for known vulnerabilities (e.g. npm audit); keep them updated.
- **Fail safely.** Handle errors without leaking stack traces or internal details to users.
- **Log security events** (logins, failures, access changes) so incidents can be detected  without logging secrets.

## Checklist before shipping
- [ ] All inputs validated; queries parameterized
- [ ] Access checked server-side on every protected route
- [ ] No secrets in the code or git history
- [ ] Sensitive data encrypted in transit and at rest
- [ ] Dependencies scanned and up to date

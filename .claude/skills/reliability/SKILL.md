---
name: reliability
description: Apply reliability and resilience practices whenever writing, reviewing, or changing code that calls networks or external services, handles errors, processes data, or runs background jobs. Ensures the system stays available and never loses data when parts fail.
---

# Reliability

Enterprise software must keep working correctly and protect data even when parts fail  networks drop, servers crash, APIs time out. Design for failure: availability, fault tolerance, recoverability. At scale, failures are constant, and downtime or data loss costs money, breaks SLAs, and destroys trust.

## When this applies
Any code that calls a network or external service, handles errors, reads/writes data, runs background jobs, or must stay available under load.

## Rules
- **Handle every error path.** Never let bad input or a failed call crash the app; catch, handle, and recover or fail cleanly.
- **Set timeouts** on every network/external call so a slow dependency can't hang the whole system.
- **Retry transient failures with exponential backoff** (and a limit); don't retry forever or hammer a struggling service.
- **Degrade gracefully.** If one feature or dependency is down, keep the rest working instead of failing entirely.
- **Make operations idempotent** where possible, so a retry can't double-charge or duplicate data.
- **Protect data integrity.** Use transactions so writes are all-or-nothing; validate before persisting; never leave data half-written.
- **Back up critical data** and confirm it can actually be restored.
- **Avoid single points of failure** so one crashed instance doesn't take everything down.
- **Add health checks, logging, and alerting** so problems are caught before users report them.
- **Test failure, not just success.** Cover error paths, timeouts, and edge cases in tests.

## Checklist before shipping
- [ ] Every external call has a timeout and error handling
- [ ] Transient failures retry with backoff and a limit
- [ ] App degrades gracefully when a dependency is down
- [ ] Data writes are transactional / can't be left half-done
- [ ] Logging and alerting cover the key failure paths

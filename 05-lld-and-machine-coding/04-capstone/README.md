# Capstone: wallet and ledger service

> About 2 weeks

This is the project that goes on your CV. It reuses everything from the data layer and backend engineering phases, designed from a blank page. Every line typed by you: this is the project you will be asked to defend. Give it its own repository, so your CV can link to it directly.

## Build

- [ ] **Double-entry payment wallet and ledger service:** Node.js with TypeScript, PostgreSQL, Redis, a queue (BullMQ or RabbitMQ), Docker
  - [ ] Transfers that can never produce a negative balance under concurrency: serializable or pessimistic transactions, with a test that fires 100 transfers at once
  - [ ] Idempotency keys on the deposit and transfer endpoints
  - [ ] Redis cache with invalidation, and a distributed lock only where you can justify one
  - [ ] Notification or webhook worker with retries and a dead-letter queue
  - [ ] Tests, Docker Compose, structured logs
  - [ ] Load test with `autocannon` or k6; find and explain the p95 and p99 bottleneck
  - [ ] README: the design, the trade-offs, what you'd change at a hundred times the load

## Resources

- Modern Treasury, [Accounting for Developers](https://www.moderntreasury.com/journal/accounting-for-developers-part-i) (parts I–III): double-entry from first principles
- Square engineering, [Books: an immutable double-entry accounting database service](https://developer.squareup.com/blog/books-an-immutable-double-entry-accounting-database-service/)

## Done when

- [ ] Someone else can clone it, run one command, and watch the concurrency test pass

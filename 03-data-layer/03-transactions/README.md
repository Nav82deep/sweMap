# Transactions and concurrency

> About 2 weeks

## Study

- [ ] ACID, each letter precisely; commit, rollback, savepoints
- [ ] Anomalies: dirty read, non-repeatable read, phantom read, lost update, write skew
- [ ] Isolation levels: read uncommitted, read committed, repeatable read, snapshot, serializable; the defaults in PostgreSQL (read committed) and MySQL (repeatable read)
- [ ] Locking: shared vs exclusive, row vs table, two-phase locking, deadlocks
- [ ] MVCC and snapshot isolation
- [ ] Application patterns: atomic update operators, conditional update (compare-and-set), `SELECT … FOR UPDATE`, version column (optimistic locking), unique index as a guard, leases
- [ ] Durability: write-ahead log, checkpoints, crash recovery
- [ ] MongoDB: single-document atomicity, multi-document transactions, read and write concerns, `WriteConflict` and `TransientTransactionError`
- [ ] Why `withTransaction` retries and a manual `startTransaction` doesn't; passing `session` to every operation
- [ ] What must never sit inside a transaction: HTTP calls, emails, queue publishes

## Resources

- DDIA, "Transactions" chapter
- PostgreSQL docs, [Concurrency Control](https://www.postgresql.org/docs/current/mvcc.html), with two `psql` terminals open
- MongoDB docs, [Transactions](https://www.mongodb.com/docs/manual/core/transactions/) (including [Production Considerations](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)); Mongoose docs, [Transactions](https://mongoosejs.com/docs/transactions.html)

## Hands-on

- [ ] In two `psql` terminals, reproduce a lost update at read committed. Fix it three ways: an atomic `UPDATE`, `SELECT … FOR UPDATE`, a version column
- [ ] Reproduce a non-repeatable read and a phantom. Raise the isolation level and watch each disappear
- [ ] Reproduce write skew at repeatable read (the on-call doctors example in DDIA). Fix it with serializable plus a retry
- [ ] Cause a deadlock and read the error PostgreSQL gives you
- [ ] In MongoDB, run two transactions that write the same document and catch the `WriteConflict`. Do it once with `withTransaction` and once with a manual `startTransaction`, and note which one retries
- [ ] Write a Node test that fires 100 concurrent "deduct 1" requests at a balance of 50. It must end at exactly zero with 50 rejections. Make it fail first, then pass, in both databases

## Done when

- [ ] You can answer "two requests read a balance of 100 and each deducts 30" for every isolation level, and the 100-request test passes on every run

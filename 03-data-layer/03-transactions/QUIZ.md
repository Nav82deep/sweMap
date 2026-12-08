# Quiz: Transactions and concurrency

### 1. Two transactions both read `stock = 5`, and each writes `stock = 4` after selling one item. Which anomaly is this?

- A) Lost update
- B) Dirty read
- C) Phantom read
- D) Write skew

<details><summary>Answer</summary>

**A.** Two items were sold but the stock dropped by one: one update overwrote the other. Write skew is different: two transactions update *different* rows based on a premise that both of them break together.

</details>

### 2. Which of these does NOT prevent that lost update at read committed?

- A) `UPDATE products SET stock = stock - 1 WHERE id = $1`
- B) `SELECT ... FOR UPDATE` before computing the new value
- C) Putting the read and the write in a transaction at read committed
- D) A version column checked in the `UPDATE`'s `WHERE` clause

<details><summary>Answer</summary>

**C.** At read committed, both transactions still read 5 and write 4: a transaction alone doesn't lock what you read. The atomic `UPDATE` does the arithmetic inside the database, `FOR UPDATE` locks the row, and the version column makes the second write fail so it can retry.

</details>

### 3. In MongoDB, what does `session.withTransaction(fn)` do that manual `startTransaction()` and `commitTransaction()` calls don't?

- A) It runs faster
- B) It can span several clusters
- C) Nothing; they are the same
- D) It retries the whole function on `TransientTransactionError`, and retries the commit on `UnknownTransactionCommitResult`

<details><summary>Answer</summary>

**D.** With manual calls, a write conflict simply fails unless you write the retry loop yourself. Because the function may run more than once, it must not contain side effects such as sending an email.

</details>

### 4. What is PostgreSQL's default isolation level?

- A) Read committed
- B) Read uncommitted
- C) Repeatable read
- D) Serializable

<details><summary>Answer</summary>

**A.** MySQL's InnoDB defaults to repeatable read.

</details>

### 5. Explain it: why should you never call an external API (send an email, charge a card) inside a database transaction?

<details><summary>Model answer</summary>

1. The transaction holds its locks while waiting on the network, so other requests queue behind a slow third party.
2. If the transaction rolls back, or is retried (`withTransaction` reruns your function), the email has already gone out, possibly twice.
3. If the call succeeds but the commit fails, the two systems now disagree.

Instead: commit first, then perform the side effect from a queue or an outbox table, and make it idempotent.

</details>

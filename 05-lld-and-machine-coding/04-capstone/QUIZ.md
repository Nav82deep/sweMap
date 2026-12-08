# Quiz: Capstone: wallet and ledger service

### 1. In double-entry bookkeeping, what does every transfer create?

- A) One entry on the sender's account
- B) At least two entries, whose debits and credits sum to zero
- C) A new account
- D) Only a balance update

<details><summary>Answer</summary>

**B.** Money moves; it's never created or destroyed. If the entries don't sum to zero, a bug has created or lost money, which makes the ledger check itself.

</details>

### 2. Why store money as integer minor units (paise) and not as floating-point rupees?

- A) Integers are faster to print
- B) Floating point can't represent most decimal fractions exactly (`0.1 + 0.2 !== 0.3`), so totals drift
- C) Databases can't store decimals
- D) To save disk space

<details><summary>Answer</summary>

**B.** Store `1999` paise, not `19.99`, or use an exact `DECIMAL`/`NUMERIC` column. Round only once, at a defined step.

</details>

### 3. A wallet holds ₹500 and 100 transfers of ₹10 arrive at the same moment, with no locking. What can happen?

- A) Exactly 50 succeed
- B) All of them fail
- C) More than 50 succeed, and the balance goes negative
- D) The database refuses concurrent transfers

<details><summary>Answer</summary>

**C.** Each transfer reads a balance that still looks large enough, checks it, and writes. Prevent it with `SELECT ... FOR UPDATE` on the wallet row, a conditional update (`UPDATE ... SET balance = balance - 10 WHERE id = $1 AND balance >= 10`), or serializable isolation with retries.

</details>

### 4. Which design makes balances auditable and hard to tamper with?

- A) An append-only ledger of entries, with the balance derived from them (or cached and reconciled against them)
- B) A mutable `balance` column updated in place
- C) Keeping balances only in Redis
- D) Recomputing balances from logs once a month

<details><summary>Answer</summary>

**A.** Entries are never edited, only added, and a mistake is corrected with a reversing entry. Any balance can be rebuilt and explained line by line.

</details>

### 5. Explain it: how do you make the transfer endpoint idempotent?

<details><summary>Model answer</summary>

1. The client sends an `Idempotency-Key` header, the same on every retry.
2. In one transaction, insert the key into an `idempotency_keys` table (unique on the key), together with a hash of the request.
3. If the insert conflicts, return the stored response. Return `409` if the first request is still running, and reject the request if the same key arrives with a different body.
4. Otherwise, write the ledger entries and save the response under the key, in the same transaction.
5. Expire keys after, say, 24 hours.

</details>

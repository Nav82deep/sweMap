# Quiz: Indexes and query plans

### 1. A table has an index on `(last_name, first_name)`. Which query can use it efficiently?

- A) `WHERE first_name = 'Asha'`
- B) `WHERE last_name = 'Rao'`
- C) `WHERE lower(last_name) = 'rao'`
- D) `WHERE last_name LIKE '%ao'`

<details><summary>Answer</summary>

**B.** A compound index is sorted by its first column, then the second, so it helps queries that start from the left. Filtering on `first_name` alone skips the first column, `lower(last_name)` wraps it in a function (you'd need an expression index), and `LIKE '%ao'` starts with a wildcard, so there's no prefix to look up.

</details>

### 2. Which index fits this MongoDB query, following the ESR guideline?

```js
db.orders.find({ status: 'paid', createdAt: { $gte: since } }).sort({ amount: -1 })
```

- A) `{ createdAt: 1, status: 1, amount: -1 }`
- B) `{ amount: -1, createdAt: 1, status: 1 }`
- C) `{ status: 1, amount: -1, createdAt: 1 }`
- D) `{ status: 1, createdAt: 1, amount: -1 }`

<details><summary>Answer</summary>

**C.** Equality (`status`), then sort (`amount`), then range (`createdAt`). The index already returns documents in `amount` order, so there's no sort in memory. Putting `createdAt` before `amount` would return results in `createdAt` order, and they'd have to be sorted again.

</details>

### 3. `explain` shows `totalDocsExamined: 480000` and `nReturned: 20`. What does it tell you?

- A) The query is efficient
- B) No index narrows this query well: it reads 24,000 documents for every one it returns
- C) The collection needs sharding
- D) The result came from a cache

<details><summary>Answer</summary>

**B.** The goal is documents examined close to documents returned. Look at the winning plan's stage: a `COLLSCAN`, or an `IXSCAN` on a field that barely filters.

</details>

### 4. Why can adding indexes slow down an insert-heavy table?

- A) Indexes lock the table against reads
- B) Each index copies the whole table
- C) It can't; indexes only affect reads
- D) Every insert must also update every index

<details><summary>Answer</summary>

**D.** Each index is one more structure to update on every insert, and on updates and deletes that touch indexed fields. Indexes also take memory, so keep only the ones your queries use.

</details>

### 5. Explain it: why is `OFFSET 100000` slow, and how does keyset pagination fix it?

<details><summary>Model answer</summary>

The database still reads and throws away the first 100,000 rows, so each page costs more than the last.

Keyset pagination remembers where the previous page ended and asks for what comes after it:

```sql
SELECT * FROM orders
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

With an index on `(created_at, id)`, the database jumps straight to that point, so every page costs the same. The trade-offs: you can't jump to page 50, and you need a unique tie-breaker such as `id`.

</details>

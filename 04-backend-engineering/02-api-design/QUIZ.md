# Quiz: API design

### 1. Which HTTP methods are idempotent by definition?

- A) `GET` and `POST`
- B) `GET`, `PUT` and `DELETE`
- C) `POST` and `PATCH`
- D) Only `GET`

<details><summary>Answer</summary>

**B.** Sending them once or many times leaves the server in the same state; `HEAD` and `OPTIONS` are idempotent too. `POST` isn't, and `PATCH` isn't guaranteed to be.

</details>

### 2. A client POSTs a payment, the request times out, and it retries. What makes the retry safe?

- A) Using `PUT` instead of `POST`
- B) A longer timeout
- C) An idempotency key: the server stores the first result under the key and returns it for the retry
- D) Rate limiting

<details><summary>Answer</summary>

**C.** The client sends the same key with every retry. The server records the key and the result in the same transaction as the payment, so a retry gets the original answer instead of a second charge.

</details>

### 3. When does cursor pagination clearly beat offset pagination?

- A) When the table is large and rows are inserted while people page through it
- B) When users need to jump to page 50
- C) When the table has under 100 rows
- D) When you need the total count

<details><summary>Answer</summary>

**A.** Offsets skip or repeat rows when data shifts between pages, and they get slower the deeper you go. A cursor carries on from the last row seen.

</details>

### 4. Which status code means "you are not authenticated: no credentials, or bad ones"?

- A) `401`
- B) `400`
- C) `403`
- D) `404`

<details><summary>Answer</summary>

**A.** Despite its name, "Unauthorized", `401` means unauthenticated. `403` means "I know who you are, and you can't do this".

</details>

### 5. Explain it: how does a token-bucket rate limiter work, and why is it often preferred over a fixed window?

<details><summary>Model answer</summary>

Each client has a bucket that holds up to B tokens and refills at R tokens per second. A request takes a token; an empty bucket means `429 Too Many Requests`. It allows short bursts of up to B while holding the average rate to R.

A fixed window ("100 per minute") lets a client send 100 requests at 0:59 and 100 more at 1:00: double the limit in two seconds. In Redis, keep the token count and the last refill time per key, and update both atomically, for example with a Lua script.

</details>

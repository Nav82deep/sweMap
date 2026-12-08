# Quiz: Twelve case studies

### 1. For a URL shortener running on many servers, what's the simplest way to generate short codes without collisions?

- A) Random 3-character codes
- B) The first 4 characters of the URL's MD5 hash
- C) The user's ID
- D) A unique numeric ID (a counter range per server, or a Snowflake ID) encoded in base62

<details><summary>Answer</summary>

**D.** Unique IDs give unique codes, with no collision checks. Seven base62 characters give about 3.5 trillion codes. Truncated hashes and short random codes collide, so every write would need a check.

</details>

### 2. How do news feeds usually handle users with millions of followers?

- A) Fan-out on write for everyone
- B) Fan-out on read for everyone, without caching
- C) Fan-out on write for most users, fan-out on read for celebrities
- D) One global feed table

<details><summary>Answer</summary>

**C.** Pushing a celebrity's post into 50 million feeds is too much work per post, so their posts are merged in when each follower reads their feed. Everyone else's posts are pushed ahead of time.

</details>

### 3. How is "drivers within 2 km" usually found quickly?

- A) A B-tree on latitude alone
- B) A full scan of all drivers
- C) Geohash or quadtree cells: search the user's cell and the cells around it
- D) A hash map of exact coordinates

<details><summary>Answer</summary>

**C.** Nearby points share a cell or a cell prefix. Searching the neighbouring cells as well catches points just across a border, and an exact distance check filters the result.

</details>

### 4. How does search autocomplete return the top 5 suggestions for a prefix quickly?

- A) A trie that stores the top suggestions at each node, held in memory
- B) Run `LIKE 'prefix%'` on every keystroke
- C) A full-text search on every request
- D) A bloom filter

<details><summary>Answer</summary>

**A.** A lookup is then one walk down the trie. The top suggestions are rebuilt offline from query logs, and the browser debounces keystrokes and caches results.

</details>

### 5. Explain it: design a notification system that sends email, SMS and push without losing messages or spamming users.

<details><summary>Model answer</summary>

1. An API takes requests, validates them, drops duplicates by idempotency key, stores them, and queues them by channel and priority.
2. A worker pool per channel checks the user's preferences and opt-outs, renders the template, and calls the provider with timeouts, retries with backoff, and a dead-letter queue.
3. Rate limits per user (no spam) and per provider (their quotas).
4. Delivery status comes back through provider webhooks and is stored for auditing and retries.
5. At-least-once delivery plus deduplication keeps users from getting the same message twice.

</details>

# Quiz: Caching and Redis

### 1. With cache-aside, what is the safer default when you write to the database?

- A) Delete the cached key
- B) Update the cached value with the new value
- C) Leave the cache alone; the TTL will fix it
- D) Flush the whole cache

<details><summary>Answer</summary>

**A.** The next read refills the key from the database. Updating the cache races: two writers can finish in the opposite order and leave the older value cached. Relying on the TTL serves stale data until it expires.

</details>

### 2. A popular key expires and 5,000 requests hit the database at the same moment. What is this called?

- A) Cache penetration
- B) Cache avalanche
- C) Cache stampede
- D) Eviction

<details><summary>Answer</summary>

**C.** Fixes: let one request rebuild the value while the others wait or get the stale copy (a lock, or "single flight"), or refresh popular keys before they expire. Penetration is repeated requests for keys that exist nowhere; an avalanche is many keys expiring at once, or the whole cache going down.

</details>

### 3. Three app processes each hold an in-process cache with a 60-second TTL. An admin changes a value. For how long can users see the old one?

- A) Never; the processes share memory
- B) Until the processes restart
- C) Up to 3 minutes
- D) Up to 60 seconds, and the answer can differ depending on which process serves them

<details><summary>Answer</summary>

**D.** Each process has its own copy and its own expiry. Deleting the key on write only clears the copy in the process that handled the write. For data that must agree everywhere, use a shared cache or broadcast the invalidation.

</details>

### 4. A worker holds a Redis lock taken with `SET lock token NX PX 30000`. How can two workers still act at once?

- A) Redis commands aren't atomic
- B) The holder pauses for longer than 30 seconds (garbage collection, network), the lock expires, another worker takes it, and the first carries on believing it still holds it
- C) `NX` doesn't work together with `PX`
- D) They can't

<details><summary>Answer</summary>

**B.** A lock with a timeout is a lease, and the holder can't know it has expired. The fix is a fencing token: a number that grows with each grant, checked by the resource being protected, which rejects writes carrying an older token.

</details>

### 5. Explain it: which Redis data structure would you use for a leaderboard, and why?

<details><summary>Model answer</summary>

A sorted set. `ZADD` or `ZINCRBY` sets or bumps a player's score, `ZRANGE board 0 9 REV WITHSCORES` returns the top 10, and `ZREVRANK` gives one player's position. Each takes O(log N), plus the number of items returned, and Redis runs every command atomically, so concurrent score updates don't race.

</details>

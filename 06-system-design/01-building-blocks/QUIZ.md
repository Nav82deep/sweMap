# Quiz: Building blocks

### 1. With plain `hash(key) % N`, roughly what share of keys move when you go from 4 servers to 5?

- A) 20%
- B) 80%
- C) 50%
- D) None

<details><summary>Answer</summary>

**B.** A key stays put only if `hash % 4 === hash % 5`, which is true for about one key in five. With consistent hashing it's the other way round: only about one key in five moves, the share the new server takes over.

</details>

### 2. What can a bloom filter tell you about whether X is in the set?

- A) Yes or no, always correctly
- B) "Definitely not" or "probably yes"
- C) "Definitely yes" or "probably not"
- D) Where X is stored

<details><summary>Answer</summary>

**B.** It can give false positives but never false negatives. That makes it a cheap way to skip work, such as disk reads for keys that don't exist.

</details>

### 3. What does a Snowflake-style ID contain?

- A) A timestamp, a machine ID and a per-millisecond sequence number, so IDs are unique and roughly time-ordered
- B) A random 128-bit number
- C) The user's ID and a hash
- D) A UUID with a prefix

<details><summary>Answer</summary>

**A.** It fits in 64 bits, needs no coordination between machines, and sorts by creation time, which suits database indexes.

</details>

### 4. Why make web servers stateless?

- A) Any instance can serve any request, so you can add, remove or replace instances freely
- B) They use less memory
- C) Stateless servers need no database
- D) To avoid HTTPS

<details><summary>Answer</summary>

**A.** Sessions and uploads live in shared stores (a database, Redis, object storage), not on one machine, so the load balancer can send any request anywhere.

</details>

### 5. Explain it: how does consistent hashing with virtual nodes work?

<details><summary>Model answer</summary>

Hash both servers and keys onto a ring. A key belongs to the first server clockwise from it. Adding a server takes over only the keys between it and the server before it on the ring; removing one hands its keys to the next.

With one point per server, the arcs are uneven, and a single neighbour inherits everything when a server leaves. Virtual nodes place each server at many points around the ring, so load evens out and a departing server's keys spread across many others.

</details>

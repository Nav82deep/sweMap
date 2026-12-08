# Quiz: Distributed systems theory

### 1. During a network partition, CAP says a system must choose between:

- A) Latency and throughput
- B) Consistency and durability
- C) Availability and durability
- D) Consistency and availability

<details><summary>Answer</summary>

**D.** Partitions happen whether you like it or not, so the real choice is to refuse requests (stay consistent) or answer with possibly stale data (stay available). PACELC adds the everyday case: even without a partition, you trade latency against consistency.

</details>

### 2. What does linearizability guarantee?

- A) Operations happen in the order clients sent them
- B) All replicas eventually converge
- C) Writes survive crashes
- D) Once a write completes, every later read sees it or something newer, as if there were a single copy of the data

<details><summary>Answer</summary>

**D.** It's the strongest consistency model for a single object. Replicas converging over time is eventual consistency, and writes surviving crashes is durability.

</details>

### 3. When does a Raft node become leader?

- A) When it gets votes from a majority of nodes for its term
- B) When it has the lowest ID
- C) When it has been running the longest
- D) When a client picks it

<details><summary>Answer</summary>

**A.** A node whose election timeout fires becomes a candidate, increments the term and asks for votes. Each node votes once per term, and only for a candidate whose log is at least as up to date as its own, so there's at most one leader per term.

</details>

### 4. Why is two-phase commit avoided across services?

- A) It's too fast
- B) It doesn't give atomicity
- C) If the coordinator fails after participants vote "prepared", they're stuck holding locks until it comes back
- D) It only works with NoSQL databases

<details><summary>Answer</summary>

**C.** Prepared participants can't decide on their own, so one failed coordinator blocks everyone. Across services, sagas use local transactions plus compensating actions instead.

</details>

### 5. Explain it: why doesn't exactly-once delivery exist, and what do systems do instead?

<details><summary>Model answer</summary>

A sender can't tell "the message was lost" from "the acknowledgement was lost". It has to either retry, and risk a duplicate (at-least-once), or not retry, and risk a loss (at-most-once).

What systems offer instead is an exactly-once *effect*: at-least-once delivery plus idempotent processing (deduplicating by message ID, idempotency keys, upserts), or a transaction that commits the output together with the consumer's position, as Kafka transactions do.

</details>

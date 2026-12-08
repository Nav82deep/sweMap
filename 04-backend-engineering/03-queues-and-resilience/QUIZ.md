# Quiz: Queues and resilience

### 1. With at-least-once delivery, what must a consumer be?

- A) Fast
- B) Idempotent: processing the same message twice has the same effect as processing it once
- C) Stateless
- D) Single-threaded

<details><summary>Answer</summary>

**B.** Redelivery will happen: after a crash, a timeout or a lost acknowledgement. Deduplicate by message ID, or make the operation naturally repeatable: an upsert, or "set status to paid" instead of "add 100".

</details>

### 2. When should a RabbitMQ consumer acknowledge a message, so that a worker crash doesn't lose it?

- A) As soon as it receives the message
- B) Before starting the work
- C) After the work is finished and committed
- D) Never; RabbitMQ acknowledges automatically

<details><summary>Answer</summary>

**C.** With manual acknowledgements, a message that was never acknowledged goes back to the queue when the consumer's connection closes. Acknowledging on receipt (auto-ack) loses whatever the worker was holding when it died.

</details>

### 3. Why add jitter to exponential backoff?

- A) So clients that failed at the same moment don't all retry in synchronised waves
- B) To make retries faster
- C) To get around the circuit breaker
- D) To guarantee the retry succeeds

<details><summary>Answer</summary>

**A.** Without jitter, a thousand clients retry at 1 s, 2 s and 4 s in lockstep and knock the recovering service over again. Random spread turns the spikes into a steady trickle.

</details>

### 4. What problem does the transactional outbox solve?

- A) Slow queries
- B) Message ordering in Kafka
- C) Retry storms
- D) Saving to the database and publishing an event together, so both happen or neither does

<details><summary>Answer</summary>

**D.** The event is written as a row in the same database transaction as the business change. A separate relay reads the outbox and publishes it, at least once, so consumers must still be idempotent.

</details>

### 5. Explain it: what does a circuit breaker do, and what are its three states?

<details><summary>Model answer</summary>

It wraps calls to a dependency and stops calling it while it's failing.

- **Closed:** calls go through and failures are counted. Past a threshold, it opens.
- **Open:** calls fail immediately, often with a fallback, without touching the dependency. After a cool-down, it goes half-open.
- **Half-open:** a few trial calls go through. If they succeed it closes; if not, it opens again.

It stops your own threads and connections piling up behind a dead service, and gives that service room to recover.

</details>

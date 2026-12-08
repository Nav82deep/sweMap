# Quiz: Testing and architecture styles

### 1. A unit test mocks the database, and the code fails in production on a unique-index violation. What would have caught it?

- A) More unit tests with mocks
- B) A load test
- C) 100% code coverage
- D) An integration test against a real database

<details><summary>Answer</summary>

**D.** A mock only does what you told it to. Constraints, indexes, transactions and real query behaviour exist only in the real database, which you can run in a container or in memory for tests.

</details>

### 2. A test passes when run alone and fails when the whole suite runs. What is the most likely cause?

- A) A slow machine
- B) A syntax error
- C) A broken test runner
- D) State shared between tests, such as leftover database rows or a module-level variable

<details><summary>Answer</summary>

**D.** Each test should set up and clean up its own data. Order-dependent tests turn flaky as soon as the runner shuffles or parallelises them.

</details>

### 3. What does a modular monolith take from microservices, without the network in between?

- A) Clear module boundaries, with explicit interfaces and each module owning its data
- B) Independent deployments
- C) A separate database server per team
- D) A different language per service

<details><summary>Answer</summary>

**A.** Modules call each other through defined interfaces instead of reaching into each other's tables. You keep one deploy and in-process calls, and a module can be extracted later if it truly needs to scale or ship on its own.

</details>

### 4. What does an architecture decision record capture?

- A) A decision, its context, the options considered and the consequences
- B) Meeting minutes
- C) The API reference
- D) Every code change

<details><summary>Answer</summary>

**A.** It's short and kept with the code, so a newcomer can see why things are the way they are, and when a decision's reasons no longer hold.

</details>

### 5. Explain it: when would you split a monolith into microservices, and what does it cost?

<details><summary>Model answer</summary>

**When:** teams keep blocking each other's releases, parts need very different scaling or reliability, and there's a clear boundary with its own data.

**Costs:** calls that can fail and add latency, no transactions across services (sagas instead), eventual consistency, tracing across services, more deployment and infrastructure work, and duplicated data.

Start with a modular monolith, and extract a service once its boundary has proven itself.

</details>

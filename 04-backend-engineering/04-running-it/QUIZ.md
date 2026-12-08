# Quiz: Running it: Docker, delivery, observability

### 1. Why use a multi-stage Docker build?

- A) To run several containers at once
- B) To share npm caches between machines
- C) To build with compilers and dev dependencies in one stage, and ship only what runs in a small final image
- D) To build for several CPU types

<details><summary>Answer</summary>

**C.** The final image leaves out build tools and dev dependencies, so it's smaller, starts faster and gives attackers less to work with.

</details>

### 2. What are the four golden signals?

- A) CPU, memory, disk, network
- B) p50, p90, p95, p99
- C) Logs, metrics, traces, alerts
- D) Latency, traffic, errors, saturation

<details><summary>Answer</summary>

**D.** From Google's SRE book: how long requests take, how many there are, how many fail, and how full the system is.

</details>

### 3. Your SLO is 99.9% of requests succeeding over 30 days, and you serve 10 million requests a month. What is the error budget?

- A) 10,000 failed requests
- B) 1,000 failed requests
- C) 100,000 failed requests
- D) 99,900 failed requests

<details><summary>Answer</summary>

**A.** 0.1% of 10,000,000 is 10,000. While budget remains you can ship faster; once it's spent, reliability work comes first.

</details>

### 4. What is the difference between a liveness check and a readiness check?

- A) They are the same
- B) A failing liveness check takes it out of traffic; a failing readiness check restarts it
- C) Readiness checks CPU and liveness checks memory
- D) A failing readiness check takes the instance out of traffic; a failing liveness check gets it restarted

<details><summary>Answer</summary>

**D.** Readiness answers "should I get traffic right now?" (still starting, or draining for shutdown). Liveness answers "am I stuck for good?". Don't make liveness depend on the database, or one database blip restarts every instance at once.

</details>

### 5. Explain it: production is slow. How do you tell within five minutes whether it's the app, the database, a dependency or the machine?

<details><summary>Model answer</summary>

1. Scope it: is latency up on every route or one? Did errors rise too? Did anything deploy or change config just before?
2. Machine: CPU, memory and disk on the hosts. In Node, event-loop delay shows a blocked process.
3. Database: slow-query log or profiler, active connections, database CPU, time spent waiting for a pooled connection.
4. Dependencies: latency of outbound calls. A trace of one slow request shows where its time goes.

Whichever part grew when the slowdown began is your suspect, which is why these signals need to be on a dashboard before the incident, not during it.

</details>

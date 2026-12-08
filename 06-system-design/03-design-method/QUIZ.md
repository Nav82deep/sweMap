# Quiz: The design method

### 1. 10 million daily active users each make 20 requests a day. What's the average load?

- A) About 230 requests per second
- B) About 2,300 requests per second
- C) About 23,000 requests per second
- D) About 230,000 requests per second

<details><summary>Answer</summary>

**B.** 10M × 20 = 200M requests a day; divided by about 86,400 seconds, that's roughly 2,300 per second. Plan for a peak two to three times that.

</details>

### 2. Which of these is a non-functional requirement?

- A) Users can upload a profile photo
- B) Admins can ban users
- C) Users can follow each other
- D) The feed loads in under 200 ms at p99

<details><summary>Answer</summary>

**D.** Functional requirements say what the system does; non-functional ones say how well: latency, availability, durability, consistency, cost.

</details>

### 3. Users upload 1 million photos a day, 500 KB each on average. Roughly how much storage is that per year, before replication?

- A) 180 TB
- B) 18 GB
- C) 180 GB
- D) 1.8 PB

<details><summary>Answer</summary>

**A.** 1M × 500 KB = 500 GB a day; × 365 ≈ 180 TB a year. With three replicas, about 550 TB.

</details>

### 4. In a 45-minute design interview, what comes first?

- A) The database schema
- B) Choosing between Kafka and RabbitMQ
- C) Drawing the microservices
- D) Clarifying the requirements and the scale

<details><summary>Answer</summary>

**D.** Five minutes of questions decide every later choice: who uses it, which features are in scope, how many users there are, and which matters more, consistency or availability.

</details>

### 5. Explain it: how do you find and remove single points of failure in a design?

<details><summary>Model answer</summary>

Walk the path of one request and ask of every box: "what happens if this dies?" Typical answers: one load balancer, one database primary, one cache node, one queue broker, one region, one third-party API.

Remove them with redundancy (several instances behind a balancer, replicas with automatic failover, more than one zone), timeouts and fallbacks for dependencies, and queues that absorb outages. Then say what you're choosing not to fix and why: every extra nine costs money.

</details>

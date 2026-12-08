# Quiz: I/O, Linux and networking basics

### 1. What does `epoll` let a single thread do?

- A) Run several threads' work in parallel
- B) Read files without going through the kernel
- C) Wait on thousands of sockets at once and be told which ones are ready
- D) Turn blocking calls into non-blocking ones by retrying them

<details><summary>Answer</summary>

**C.** The thread registers its sockets once, then sleeps in `epoll_wait` until the kernel reports which are readable or writable. This is how Node and Nginx serve many connections from one thread.

</details>

### 2. In the TCP three-way handshake, what does the server send back after the client's `SYN`?

- A) `ACK`
- B) `FIN`
- C) `SYN-ACK`
- D) `RST`

<details><summary>Answer</summary>

**C.** Client `SYN`, server `SYN-ACK`, client `ACK`. Each side picks a starting sequence number and acknowledges the other's. An `RST` would mean nothing is listening on that port.

</details>

### 3. What does a DNS record's TTL control?

- A) How long resolvers may cache the answer
- B) How long the domain registration lasts
- C) How many hops a DNS packet can take
- D) How long a DNS query waits before timing out

<details><summary>Answer</summary>

**A.** It's why you lower the TTL a day before moving a service to a new IP: otherwise resolvers keep sending users to the old address until their cached answers expire.

</details>

### 4. What is the difference between TCP flow control and congestion control?

- A) They are the same thing
- B) Flow control protects the receiver (its advertised window); congestion control protects the network (the sender's congestion window)
- C) Flow control is for UDP and congestion control is for TCP
- D) Routers do flow control and hosts do congestion control

<details><summary>Answer</summary>

**B.** The sender keeps in flight at most the smaller of the two windows. Slow start and AIMD grow and shrink the congestion window based on packet loss.

</details>

### 5. Explain it: what does `fsync` do, and why do databases call it on every commit?

<details><summary>Model answer</summary>

`write()` copies data into the operating system's page cache in memory and returns. If the machine loses power before the kernel flushes it, the data is gone. `fsync` forces the file's dirty pages to stable storage and returns only when the device confirms.

A database calls it on its write-ahead log at commit, so "committed" survives a crash. Because it's slow, databases batch many commits into one `fsync` (group commit).

</details>

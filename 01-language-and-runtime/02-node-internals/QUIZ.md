# Quiz: Node internals, and how to measure

### 1. A route handler runs a CPU-heavy loop for 2 seconds. What happens to other requests on that Node process meanwhile?

- A) They run on threads from the libuv thread pool
- B) They are rejected with `503`
- C) They wait until the loop finishes
- D) Only requests to the same route wait

<details><summary>Answer</summary>

**C.** Your JavaScript runs on one thread, so the loop blocks the event loop and every other request waits. The thread pool only runs certain libuv tasks (file system, some crypto, zlib, `dns.lookup`), never your JavaScript. Fixes: a worker thread, a child process, or splitting the work into chunks.

</details>

### 2. Which of these does NOT use libuv's thread pool?

- A) `fs.readFile`
- B) `crypto.pbkdf2`
- C) `zlib.gzip`
- D) Reading from and writing to a TCP socket

<details><summary>Answer</summary>

**D.** Sockets use the operating system's own non-blocking I/O (epoll on Linux, kqueue on macOS, IOCP on Windows). File system calls, `crypto.pbkdf2`, zlib and `dns.lookup` go to the thread pool, which has 4 threads by default.

</details>

### 3. Of 100 requests, 90 take 10 ms and 10 take 2,000 ms. Which statement is true?

- A) The average, about 209 ms, describes a typical request
- B) p99 is 209 ms
- C) p50 is 10 ms and p99 is 2,000 ms
- D) Percentiles hide slow requests, so report the average

<details><summary>Answer</summary>

**C.** The average describes no request that actually happened. The p99 is what one request in a hundred experiences, and a page that makes 30 requests hits it about one time in four.

</details>

### 4. Explain it: what happens when a Node server with no shutdown handler gets `SIGTERM` during a deploy, and what should a graceful shutdown do instead?

<details><summary>Model answer</summary>

With no handler, the process exits at once. In-flight requests are cut off mid-response, the database rolls back their open transactions, and unacknowledged queue messages are redelivered to another worker.

A graceful shutdown: on `SIGTERM`, fail the readiness check so the load balancer stops sending traffic; stop accepting connections (`server.close()`); let in-flight requests finish within a deadline; close database, cache and queue connections; then exit. A hard timeout makes sure the process exits even if something hangs.

</details>

### 5. Explain it: how do you find a memory leak in a Node service?

<details><summary>Model answer</summary>

1. Confirm it: heap used keeps climbing under steady load and never drops back after garbage collection.
2. Take two heap snapshots a few minutes apart (`node --inspect` with Chrome DevTools, or `v8.writeHeapSnapshot()`).
3. Compare them: which object types grew?
4. Follow the retainers of a grown object to whatever keeps it alive: a module-level `Map` used as a cache with no eviction, listeners added on every request, timers never cleared, a closure holding a large object.
5. Fix it, then confirm the heap levels off under the same load.

</details>

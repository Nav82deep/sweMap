# Node internals, and how to measure

> About 1 week

## Study

- [ ] Node architecture: V8 plus libuv, one JavaScript thread plus a thread pool
- [ ] What blocks the loop (CPU-heavy work, sync APIs, huge JSON) and what uses the thread pool (fs, crypto, zlib, `dns.lookup`)
- [ ] Event loop vs thread-per-request runtimes: what each is good and bad at
- [ ] Streams, buffers and backpressure
- [ ] Cluster, worker threads, child processes: which one for which job
- [ ] Process lifecycle: signals, graceful shutdown, uncaught exceptions
- [ ] Memory: heap vs stack, garbage collection in outline, heap limits, the usual leak shapes (a map that only grows, forgotten listeners and timers)
- [ ] Measuring: percentiles (p50, p95, p99) and why averages mislead; load testing with `autocannon` or k6; event-loop delay with `perf_hooks.monitorEventLoopDelay`; CPU profiles with `--cpu-prof`; heap snapshots
- [ ] Test basics: a runner (Vitest or Jest), arrange–act–assert, what makes a test worth keeping

## Resources

- Node.js docs guides: [Don't Block the Event Loop (or the Worker Pool)](https://nodejs.org/learn/asynchronous-work/dont-block-the-event-loop) and [Backpressuring in Streams](https://nodejs.org/learn/modules/backpressuring-in-streams)
- [goldbergyoni/nodebestpractices](https://github.com/goldbergyoni/nodebestpractices): the error-handling and production sections
- Gil Tene's talk "How NOT to Measure Latency", for percentiles

## Hands-on

- [ ] Build an HTTP server with one endpoint that burns CPU for 200 ms and one that returns at once. Load both together with `autocannon` and record what the slow one does to the fast one's p99 and to event-loop delay
- [ ] Move the CPU work to a worker thread and measure again
- [ ] Serve a 500 MB file twice, once with `readFile` and once with a stream. Record peak memory for each
- [ ] Graceful shutdown: on `SIGTERM`, stop accepting, finish what's in flight, exit. Prove it by sending the signal in the middle of a slow request
- [ ] Leak memory on purpose, then find the leak by comparing two heap snapshots in Chrome DevTools (`node --inspect`)
- [ ] Put the first unit tests on the utilities you wrote in the JavaScript topic

## Done when

- [ ] You can show, with your own numbers, what one blocked request does to every other request on the process, and explain why

# Concurrency

> About 1 week

## Study

- [ ] Process vs thread; user vs kernel threads
- [ ] Race conditions, critical sections, atomic operations
- [ ] Mutex, spinlock, semaphore, condition variable, monitor
- [ ] Classic problems: producer–consumer, readers–writers, dining philosophers
- [ ] Deadlock: the four Coffman conditions, prevention, avoidance (Banker's algorithm), detection; livelock and starvation
- [ ] Event-based concurrency: how one thread serves many connections

## Resources

- [OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/), chapters 26–33. Chapter 33, on event-based concurrency, is the theory behind Node
- GeeksforGeeks, "Last Minute Notes: Operating Systems", as an interview question bank

## Hands-on

- [ ] Lose updates with real threads: four threads each incrementing one shared counter a million times. Use Java or C++ if that is your DSA language, otherwise Node worker threads over a `SharedArrayBuffer`. Fix it with a lock, then with an atomic operation, and time both
- [ ] Write a bounded-buffer producer–consumer from a blank file, in your DSA language or pseudocode
- [ ] Cause a deadlock with two locks taken in opposite order, then fix it with lock ordering
- [ ] Lose an update with no threads at all: two `async` functions that read a value, `await` something, then write it back. This is the version you will meet in Node services

## Done when

- [ ] You can write the bounded buffer from memory and say why the wait sits in a `while` and not an `if`

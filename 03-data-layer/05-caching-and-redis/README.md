# Caching and Redis

> About 1 week

## Study

- [ ] Patterns: cache-aside, read-through, write-through, write-behind
- [ ] Invalidation: TTL, delete on write, why delete beats update, the read/write race
- [ ] Eviction: LRU, LFU, FIFO; Redis `maxmemory` policies
- [ ] Failure modes: stampede, penetration, avalanche, and the fix for each
- [ ] In-process cache vs shared cache: what happens when several processes each hold a copy
- [ ] Redis itself: data structures (strings, hashes, lists, sets, sorted sets, HyperLogLog), single-threaded execution, RDB vs AOF persistence, replication and cluster, pub/sub, Lua scripts for atomicity
- [ ] Distributed locks: `SET NX PX`, leases, fencing tokens, and their limits
- [ ] HTTP caching: `Cache-Control`, `ETag`; CDNs, push vs pull

## Resources

- AWS, [Caching Best Practices](https://aws.amazon.com/caching/best-practices/): lazy loading, write-through, TTLs, the thundering herd
- [Scaling Memcache at Facebook](https://www.usenix.org/conference/nsdi13/technical-sessions/presentation/nishtala), especially the section on leases
- [Redis docs](https://redis.io/docs/): data types, key eviction, persistence
- Martin Kleppmann, [How to do distributed locking](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html), for fencing tokens

## Hands-on

- [ ] Put cache-aside in front of the slowest query from the indexes topic, with a TTL and a delete on every write
- [ ] Stampede: clear the key, fire 200 concurrent requests and count how many reach the database. Fix it so exactly one does
- [ ] Record the hit ratio, and p95 with the cache on and off
- [ ] Run two copies of the server, each with an in-process cache. Change a value through one and read it through the other. Then fix it
- [ ] Reproduce the race in which an old value lands in the cache after a newer write. Explain why deleting narrows it and updating doesn't

## Done when

- [ ] You can answer "the value changed in the database and the user still sees the old one: where can the stale copy be living, and for how long?" for your own setup

# Storage, replication and partitioning

> About 1 week

## Study

- [ ] Storage engines: pages and buffer pool, B-tree vs LSM-tree (memtable, SSTables, compaction), bloom filters
- [ ] Replication: single-leader, synchronous vs asynchronous, replication lag, read-your-writes, failover and split brain, multi-leader and leaderless
- [ ] Partitioning: range vs hash, choosing a shard key, hot partitions, rebalancing, cross-shard queries
- [ ] CAP stated correctly, and why its C is not ACID's C
- [ ] Database families: document, key-value, wide-column, search, time-series, graph, and the workload each suits
- [ ] Dynamo-style stores: consistent hashing, partition and sort keys, N/R/W quorums, last-write-wins vs vector clocks
- [ ] Search engines: inverted index, analyzers, relevance basics

## Resources

- DDIA, chapters "Data Models and Query Languages", "Replication" and "Partitioning"
- [The Dynamo paper](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf) (Amazon, 2007)
- MongoDB docs, [Replication](https://www.mongodb.com/docs/manual/replication/) and [Read Preference](https://www.mongodb.com/docs/manual/core/read-preference/)

## Hands-on

- [ ] Run a three-node MongoDB replica set with Docker Compose
- [ ] Start a loop that writes one document a second, then kill the primary. Record how long the election took, which writes failed and which were retried
- [ ] Lose an acknowledged write with write concern `w: 1` (pause the secondaries, write, kill the primary, unpause). Repeat with `w: "majority"` and explain why it can't happen
- [ ] Write, then read from a secondary straight away, 10,000 times. Count the stale reads, then remove them two ways and say what each costs

## Done when

- [ ] You can explain why a read straight after a write can return old data, name two fixes, and say what each costs

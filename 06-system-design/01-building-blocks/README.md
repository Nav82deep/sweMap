# Building blocks

> About 1 week

## Study

- [ ] Vertical vs horizontal scaling; stateless services; load balancing (layer 4 vs layer 7); API gateways; CDNs (push vs pull)
- [ ] Replication (single-leader, multi-leader, leaderless, lag) and sharding (range vs hash, hot keys and the celebrity problem, cross-shard queries), now at scale
- [ ] Consistent hashing; bloom filters; quorum reads and writes (R + W > N)
- [ ] Queues and streams for decoupling; object storage; search indexes
- [ ] Unique IDs (UUID, Snowflake); distributed rate limiting; geohash and quadtrees

## Resources

- Alex Xu, *System Design Interview*, Volume 1, chapters 1 and 4–7
- DDIA, "Replication" and "Partitioning" again, this time with design problems in mind

## Hands-on

- [ ] Consistent hashing with virtual nodes, in about 60 lines. Add a node and count the keys that move; compare with `hash mod N`
- [ ] A bloom filter. Measure its false-positive rate and compare it with the formula
- [ ] A Snowflake-style ID generator, with a test for uniqueness and ordering

## Done when

- [ ] You can explain consistent hashing, bloom filters, quorums and Snowflake IDs with your own code open, and name a real system that uses each

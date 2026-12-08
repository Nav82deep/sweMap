# Distributed systems theory

> About 1 week

## Study

- [ ] CAP and PACELC
- [ ] Consistency models: linearizable (strong), causal, eventual, read-your-writes
- [ ] Failure: partial failure, timeouts, unreliable clocks, logical clocks
- [ ] Coordination: leader election, consensus and Raft, what ZooKeeper and etcd are for
- [ ] Distributed transactions: two-phase commit, sagas (choreography vs orchestration), transactional outbox
- [ ] Delivery: idempotency, and why exactly-once delivery doesn't exist
- [ ] Read and write paths: fan-out on write vs fan-out on read

## Resources

- DDIA, "The Trouble with Distributed Systems" and "Consistency and Consensus" chapters
- The Raft paper, [In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), and the visualisation at [raft.github.io](https://raft.github.io)

## Hands-on

- [ ] Write half a page each, from memory, on CAP, PACELC, linearizability, quorums, two-phase commit vs sagas, and Raft leader election. Then check each against DDIA

## Done when

- [ ] You can explain each term to someone else, with an example of a real system that chose it and what that system gave up

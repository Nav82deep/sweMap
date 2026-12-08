# Queues and resilience

> About 1 week, closer to 20 hours

## Study

- [ ] Queue vs log: RabbitMQ (exchanges, queues, acknowledgements, prefetch) vs Kafka (topics, partitions, offsets, consumer groups, retention); BullMQ as a Redis-backed job queue
- [ ] Delivery semantics: at-most-once, at-least-once, and why "exactly-once" really means idempotent processing
- [ ] Consumers: idempotency and deduplication, ordering, poison messages, dead-letter queues, backpressure
- [ ] Scheduled work: what happens when a run fails, overlaps the next one, or runs in two processes at once
- [ ] Outbound calls: timeouts, retries with exponential backoff and jitter, circuit breaker, bulkhead, fallbacks
- [ ] Connection pooling and resource limits
- [ ] Consistency across systems: transactional outbox, sagas (choreography vs orchestration), why two-phase commit is avoided

## Resources

- DDIA, "Stream Processing" chapter
- AWS Builders' Library, [Timeouts, retries, and backoff with jitter](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
- [RabbitMQ tutorials](https://www.rabbitmq.com/tutorials); [Kafka docs](https://kafka.apache.org/documentation/), "Introduction" and "Design"
- Michael Nygard, *Release It!*: the stability patterns

## Hands-on

- [ ] RabbitMQ tutorials 1–5, in Docker
- [ ] Move one slow step (a fake "send order email") behind a queue, with acknowledgements, retry with backoff, and a dead-letter queue
- [ ] Kill the worker halfway through a message and watch the message come back. Make the consumer idempotent so the redelivery does no harm
- [ ] Transactional outbox: write the order and an outbox row in one transaction and let a relay publish it. First build the naive version and kill the process between its two steps, to see what the outbox prevents
- [ ] Call a fake slow dependency over HTTP. Add a timeout, retries with backoff and jitter, and a circuit breaker you write yourself in about 40 lines
- [ ] If time allows: one Kafka broker in Docker, a topic with three partitions, two consumers in one group. Watch a rebalance, and find where ordering holds and where it doesn't

## Done when

- [ ] For each dependency of your API you can say what happens when it is slow, down, or answers twice, and show the test
